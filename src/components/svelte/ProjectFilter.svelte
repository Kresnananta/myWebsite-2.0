<script lang="ts">
  import { withBase } from '../../utils/url';

  export interface ProjectSummary {
    id: string;
    title: string;
    summary: string;
    year: string;
    category: string;
    featured: boolean;
  }

  interface Props {
    projects: ProjectSummary[];
  }

  let { projects }: Props = $props();

  let selected = $state('All');

  const categories = $derived([
    'All',
    ...Array.from(new Set(projects.map((project) => project.category))),
  ]);

  const filtered = $derived(
    selected === 'All'
      ? projects
      : projects.filter((project) => project.category === selected)
  );
</script>

<div>
  <div class="flex flex-wrap items-center justify-between gap-4">
    <div
      class="flex flex-wrap items-center gap-1.5"
      role="group"
      aria-label="Filter projects by category"
    >
      {#each categories as category}
        {const active = $derived(selected === category)}
        <button
          type="button"
          aria-pressed={active}
          onclick={() => (selected = category)}
          class={active
            ? 'cursor-pointer rounded-md bg-accent/12 px-3 py-1.5 text-xs font-medium text-accent ring-1 ring-inset ring-accent/40 transition-colors duration-150'
            : 'cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors duration-150 hover:bg-surface/60 hover:text-ink'}
        >
          {category}
        </button>
      {/each}
    </div>

    <p class="font-mono text-xs text-ink-subtle tabular-nums" aria-live="polite">
      {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
    </p>
  </div>

  {#if filtered.length === 0}
    <p class="mt-6 border-t border-border py-8 text-sm text-ink-subtle">
      No projects found in this category.
    </p>
  {:else}
    <ol class="-mx-3 mt-5 space-y-2 sm:mt-6 sm:space-y-1">
      {#each filtered as project (project.id)}
        <li>
          <a
            href={withBase(`/projects/${project.id}/`)}
            class="group block rounded-lg px-3 py-3 transition-colors duration-150 hover:bg-surface sm:py-3.5"
          >
            <div class="flex items-baseline justify-between gap-3">
              <h2 class="text-[15px] font-medium text-ink">{project.title}</h2>
              <span class="flex shrink-0 items-center gap-2 font-mono text-xs text-ink-subtle tabular-nums">
                <span class="hidden sm:inline">{project.category}</span>
                <span class="hidden sm:inline" aria-hidden="true">·</span>
                <span>{project.year}</span>
                <span
                  aria-hidden="true"
                  class="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                >
                  →
                </span>
              </span>
            </div>
            <p class="mt-1 text-sm leading-6 text-ink-muted">{project.summary}</p>
            {#if selected === 'All'}
              <span class="mt-1.5 block font-mono text-[11px] text-ink-subtle sm:hidden">
                {project.category}
              </span>
            {/if}
          </a>
        </li>
      {/each}
    </ol>
  {/if}
</div>
