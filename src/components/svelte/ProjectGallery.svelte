<script lang="ts">
  export interface GalleryItem {
    thumbSrc: string;
    thumbSrcSet?: string;
    fullSrc: string;
    width?: number;
    height?: number;
    title: string;
    description: string;
    alt: string;
  }

  interface Props {
    items: GalleryItem[];
  }

  let { items }: Props = $props();

  const isCarousel = $derived(items.length > 2);

  let activeIndex = $state<number | null>(null);
  let dialogEl = $state<HTMLDialogElement | null>(null);

  let trackEl = $state<HTMLDivElement | null>(null);
  let currentSlide = $state(0);
  let isPaused = $state(false);
  let userPaused = $state(false);
  let isAutoplayActive = $state(false);
  let isTabHidden = $state(false);
  let progressKey = $state(0);
  let statusAnnouncement = $state('');
  let pendingUserAnnounce = false;
  let lastSettledSlide = 0;

  const showProgressTimer = $derived(isCarousel && isAutoplayActive && !userPaused);
  const isTimerPaused = $derived(isPaused || activeIndex !== null || isTabHidden);

  const activeItem = $derived(
    activeIndex !== null ? (items[activeIndex] ?? null) : null
  );

  function openItem(index: number) {
    activeIndex = index;
    if (dialogEl && !dialogEl.open) {
      dialogEl.showModal();
    }
  }

  function closeDialog() {
    dialogEl?.close();
  }

  function showPrevious() {
    if (activeIndex === null || items.length < 2) return;
    activeIndex = (activeIndex - 1 + items.length) % items.length;
  }

  function showNext() {
    if (activeIndex === null || items.length < 2) return;
    activeIndex = (activeIndex + 1) % items.length;
  }

  function handleDialogKeydown(event: KeyboardEvent) {
    if (items.length < 2) return;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPrevious();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showNext();
    }
  }

  function getStepSize(): number {
    if (!trackEl) return 0;
    const firstSlide = trackEl.firstElementChild as HTMLElement | null;
    if (!firstSlide) return 0;
    return firstSlide.offsetWidth + 12;
  }

  function getNearestSlide(): number {
    if (!trackEl) return 0;
    const step = getStepSize();
    if (step <= 0) return 0;
    const maxScroll = Math.max(0, trackEl.scrollWidth - trackEl.clientWidth);
    if (trackEl.scrollLeft >= maxScroll - 4) return items.length - 1;
    const raw = Math.round(trackEl.scrollLeft / step);
    return Math.min(Math.max(raw, 0), items.length - 1);
  }

  function stepSlide(direction: 1 | -1, userInitiated = false) {
    if (!trackEl || !isCarousel) return;
    const step = getStepSize();
    if (step <= 0) return;

    const maxScroll = Math.max(0, trackEl.scrollWidth - trackEl.clientWidth);
    pendingUserAnnounce = userInitiated;
    progressKey += 1;

    if (direction === 1) {
      if (trackEl.scrollLeft >= maxScroll - 4) {
        trackEl.scrollTo({ left: 0 });
      } else {
        trackEl.scrollBy({ left: step });
      }
    } else {
      if (trackEl.scrollLeft <= 4) {
        trackEl.scrollTo({ left: maxScroll });
      } else {
        trackEl.scrollBy({ left: -step });
      }
    }
  }

  function goToSlide(index: number) {
    if (!trackEl || !isCarousel) return;
    const step = getStepSize();
    if (step <= 0) return;
    const maxScroll = Math.max(0, trackEl.scrollWidth - trackEl.clientWidth);
    pendingUserAnnounce = true;
    currentSlide = index;
    progressKey += 1;
    trackEl.scrollTo({ left: Math.min(index * step, maxScroll) });
  }

  function handleTimerComplete() {
    if (!showProgressTimer || isTimerPaused) return;
    stepSlide(1, false);
  }

  function handleRegionFocusOut(event: FocusEvent) {
    const current = event.currentTarget as HTMLElement;
    if (!current.contains(event.relatedTarget as Node | null)) {
      isPaused = false;
    }
  }

  // Sync active indicator and settled-scroll status announcements
  $effect(() => {
    const track = trackEl;
    if (!track || !isCarousel) return;

    let rafId: number | null = null;
    let debounceTimer: ReturnType<typeof setTimeout> | undefined;

    const onSettled = () => {
      const next = getNearestSlide();
      currentSlide = next;
      if (next !== lastSettledSlide) {
        lastSettledSlide = next;
        if (pendingUserAnnounce) {
          statusAnnouncement = `Showing photo ${next + 1} of ${items.length}: ${items[next]?.title ?? ''}`;
        }
      }
      pendingUserAnnounce = false;
    };

    const hasScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          const nearest = getNearestSlide();
          if (nearest !== currentSlide) {
            currentSlide = nearest;
          }
        });
      }

      if (!hasScrollEnd) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(onSettled, 140);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (hasScrollEnd) {
      track.addEventListener('scrollend', onSettled);
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (hasScrollEnd) {
        track.removeEventListener('scrollend', onSettled);
      }
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  });

  // Track reduced-motion preference and tab visibility for the synced progress timer
  $effect(() => {
    if (!isCarousel) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      isAutoplayActive = !motionQuery.matches;
    };
    const syncVisibility = () => {
      isTabHidden = document.hidden;
    };

    syncMotion();
    syncVisibility();

    motionQuery.addEventListener('change', syncMotion);
    document.addEventListener('visibilitychange', syncVisibility);

    return () => {
      motionQuery.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  });

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> (e.g., Safari)
  $effect(() => {
    const dialog = dialogEl;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);

    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  });
</script>

<div>
  {#if isCarousel}
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Project gallery"
      onpointerenter={() => (isPaused = true)}
      onpointerleave={() => (isPaused = false)}
      onfocusin={() => (isPaused = true)}
      onfocusout={handleRegionFocusOut}
    >
      <div class="flex items-center justify-between gap-4">
        <h2 class="text-sm font-medium text-ink">Gallery</h2>

        <div class="flex items-center gap-1">
          <span class="mr-1.5 font-mono text-xs text-ink-subtle tabular-nums">
            {items.length} photos
          </span>

          <button
            type="button"
            onclick={() => (userPaused = !userPaused)}
            aria-label={userPaused ? 'Resume gallery autoplay' : 'Pause gallery autoplay'}
            aria-pressed={userPaused}
            class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-ink-subtle transition-colors duration-150 hover:bg-surface hover:text-ink"
          >
            {#if userPaused}
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            {:else}
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
              </svg>
            {/if}
          </button>

          <button
            type="button"
            onclick={() => stepSlide(-1, true)}
            aria-label="Previous photo"
            class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onclick={() => stepSlide(1, true)}
            aria-label="Next photo"
            class="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        bind:this={trackEl}
        role="group"
        aria-label="Gallery slides"
        class="gallery-track mt-4 flex gap-3 overflow-x-auto"
      >
        {#each items as item, index (item.thumbSrc + ':' + index)}
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            class="w-[88%] shrink-0 snap-start sm:w-[calc((100%-0.75rem)/2)]"
          >
            <button
              type="button"
              onclick={() => openItem(index)}
              class="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-lg border border-border bg-surface text-left transition-colors duration-150 hover:border-border-strong"
            >
              <img
                src={item.thumbSrc}
                srcset={item.thumbSrcSet}
                sizes="(max-width: 639px) 88vw, 384px"
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading={index < 2 ? 'eager' : 'lazy'}
                fetchpriority={index === 0 ? 'high' : index >= 2 ? 'low' : undefined}
                decoding="async"
                class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
              <span
                class="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pt-10 pb-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
              >
                <span class="text-sm font-medium leading-snug text-ink">{item.title}</span>
                <span class="shrink-0 text-xs text-ink-muted" aria-hidden="true">↗</span>
              </span>
            </button>
          </div>
        {/each}
      </div>

      <div class="mt-3 flex items-center justify-center gap-1" aria-label="Choose a photo">
        {#each items as _, index (index)}
          {const isActive = $derived(index === currentSlide)}
          <button
            type="button"
            onclick={() => goToSlide(index)}
            aria-label={`Go to photo ${index + 1}`}
            aria-current={isActive ? 'true' : undefined}
            class="inline-flex h-6 min-w-[24px] cursor-pointer items-center justify-center px-1"
          >
            <span
              class={isActive
                ? 'block h-1 w-8 overflow-hidden rounded-full bg-border-strong transition-[width] duration-200'
                : 'block h-1 w-1.5 rounded-full bg-border-strong transition-[width,background-color] duration-200 hover:bg-ink-subtle'}
            >
              {#if isActive}
                {#if showProgressTimer}
                  {#key `${currentSlide}:${progressKey}`}
                    <span
                      class="gallery-progress-fill block h-full w-full origin-left rounded-full bg-accent"
                      data-paused={isTimerPaused ? 'true' : undefined}
                      onanimationend={handleTimerComplete}
                    ></span>
                  {/key}
                {:else}
                  <span class="block h-full w-full rounded-full bg-accent"></span>
                {/if}
              {/if}
            </span>
          </button>
        {/each}
      </div>

      <p class="sr-only" role="status" aria-live="polite">{statusAnnouncement}</p>
    </div>
  {:else}
    <div class="flex items-baseline justify-between gap-4">
      <h2 class="text-sm font-medium text-ink">Gallery</h2>
      <span class="font-mono text-xs text-ink-subtle tabular-nums">
        {items.length} {items.length === 1 ? 'photo' : 'photos'}
      </span>
    </div>

    <div
      class={items.length === 2
        ? 'mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2'
        : 'mt-4 grid grid-cols-1 gap-3'}
    >
      {#each items as item, index (item.thumbSrc + ':' + index)}
        <button
          type="button"
          onclick={() => openItem(index)}
          class="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-lg border border-border bg-surface text-left transition-colors duration-150 hover:border-border-strong"
        >
          <img
            src={item.thumbSrc}
            srcset={item.thumbSrcSet}
            sizes={items.length === 2 ? '(max-width: 639px) 92vw, 384px' : '(max-width: 639px) 92vw, 704px'}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="eager"
            fetchpriority={index === 0 ? 'high' : undefined}
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
          <span
            class="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pt-10 pb-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
          >
            <span class="text-sm font-medium leading-snug text-ink">{item.title}</span>
            <span class="shrink-0 text-xs text-ink-muted" aria-hidden="true">↗</span>
          </span>
        </button>
      {/each}
    </div>
  {/if}

  <dialog
    bind:this={dialogEl}
    aria-labelledby="gallery-lightbox-title"
    onclose={() => {
      activeIndex = null;
    }}
    onkeydown={handleDialogKeydown}
    {...({ closedby: 'any' } as Record<string, string>)}
    class="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[66rem] overflow-hidden rounded-xl border border-border-strong bg-bg p-0 text-ink shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-xs"
  >
    {#if activeItem}
      <div class="grid max-h-[calc(100dvh-2rem)] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div class="flex items-center justify-center bg-[#09090b] p-4 sm:p-6">
          <img
            src={activeItem.fullSrc}
            alt={activeItem.alt}
            class="max-h-[52dvh] w-auto max-w-full rounded-md object-contain lg:max-h-[78dvh]"
          />
        </div>

        <div class="flex min-h-0 flex-col justify-between border-t border-border bg-bg p-5 sm:p-6 lg:border-t-0 lg:border-l">
          <div class="flex min-h-0 flex-1 flex-col">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-xs text-ink-subtle tabular-nums">
                {String((activeIndex ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onclick={closeDialog}
                aria-label="Close photo view"
                autofocus
                class="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div class="mt-5 flex-1 overflow-y-auto">
              <h2
                id="gallery-lightbox-title"
                class="text-lg font-medium tracking-[-0.015em] leading-snug text-ink"
              >
                {activeItem.title}
              </h2>
              <p class="mt-3 text-sm leading-6 text-ink-muted">
                {activeItem.description}
              </p>
            </div>
          </div>

          {#if items.length > 1}
            <div class="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4">
              <button
                type="button"
                onclick={showPrevious}
                class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
              >
                <span aria-hidden="true">←</span>
                <span>Previous</span>
              </button>
              <button
                type="button"
                onclick={showNext}
                class="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink"
              >
                <span>Next</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          {/if}
        </div>
      </div>
    {/if}
  </dialog>
</div>
