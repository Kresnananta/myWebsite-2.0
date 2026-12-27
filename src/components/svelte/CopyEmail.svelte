<script lang="ts">
  interface Props {
    email: string;
    label?: string;
    variant?: 'primary' | 'secondary' | 'icon';
    compact?: boolean;
  }

  let {
    email,
    label = 'Copy email',
    variant = 'secondary',
    compact = false,
  }: Props = $props();

  let status = $state<'idle' | 'copied' | 'error'>('idle');
  let timer: ReturnType<typeof setTimeout> | undefined;

  $effect(() => {
    return () => {
      if (timer) clearTimeout(timer);
    };
  });

  async function copyEmail() {
    if (timer) clearTimeout(timer);

    try {
      await navigator.clipboard.writeText(email);
      status = 'copied';
    } catch {
      status = 'error';
    }

    timer = setTimeout(() => {
      status = 'idle';
    }, 2000);
  }
</script>

{#if variant === 'icon'}
  <span class="inline-flex items-center gap-1.5">
    <button
      type="button"
      onclick={copyEmail}
      aria-label="Copy email"
      title={status === 'copied' ? 'Copied' : 'Copy email'}
      class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:bg-surface hover:text-ink active:scale-[0.96] sm:h-9 sm:w-9"
    >
      {#if status === 'copied'}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="text-accent"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      {:else if status === 'error'}
        <span class="text-xs font-medium text-accent" aria-hidden="true">!</span>
      {:else}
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
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      {/if}
    </button>
    <span aria-live="polite" class="text-xs font-medium text-accent">
      {#if status === 'copied'}Copied{:else if status === 'error'}Copy failed{/if}
    </span>
  </span>
{:else}
  <button
    type="button"
    onclick={copyEmail}
    class={compact
      ? 'inline-flex h-9 min-w-[5.75rem] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 text-xs font-medium text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] transition-colors duration-150 hover:bg-surface-hover active:scale-[0.98]'
      : variant === 'primary'
        ? 'inline-flex h-10 min-w-[8rem] cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-bg transition-colors duration-150 hover:bg-ink/90 active:scale-[0.98]'
        : 'inline-flex h-10 min-w-[8rem] cursor-pointer items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] transition-colors duration-150 hover:bg-surface-hover active:scale-[0.98]'}
  >
    {#if status === 'copied'}
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="text-accent"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <span>Copied</span>
    {:else if status === 'error'}
      <span class="text-accent" aria-hidden="true">!</span>
      <span>Use email</span>
    {:else}
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="text-ink-subtle"
        aria-hidden="true"
      >
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
      <span>{label}<span class="sr-only"> ({email})</span></span>
    {/if}
  </button>
  <span class="sr-only" aria-live="polite">
    {#if status === 'copied'}
      Email address {email} copied to clipboard.
    {:else if status === 'error'}
      Could not copy automatically. Use the email link instead.
    {/if}
  </span>
{/if}
