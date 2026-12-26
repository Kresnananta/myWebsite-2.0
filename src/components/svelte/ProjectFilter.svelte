<script lang="ts">
  import { withBase } from '../../utils/url';

  export interface ProjectSummary {
    id: string;
    title: string;
    summary: string;
    year: string;
    role: string;
    category: string;
    stack: string[];
    outcome: string;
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
        {@const active = selected === category}
        <button
          type="button"
          aria-pressed={active}
          onclick={() => (selected = category)}
          class={active
            ? 'cursor-pointer rounded-md bg-surface px-3 py-1.5 text-xs font-medium text-ink ring-1 ring-inset ring-accent/50 transition-colors duration-150'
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
    <ol class="-mx-3 mt-6 space-y-1">
      {#each filtered as project (project.id)}
        <li>
          <a
            href={withBase(`/projects/${project.id}/`)}
            class="group flex flex-col justify-between gap-1.5 rounded-lg px-3 py-3.5 transition-colors duration-150 hover:bg-surface sm:flex-row sm:items-baseline sm:gap-6"
          >
            <div class="min-w-0">
              <h2 class="text-[15px] font-medium text-ink">{project.title}</h2>
              <p class="mt-0.5 text-sm leading-6 text-ink-muted">{project.summary}</p>
            </div>
            <span class="flex shrink-0 items-center gap-2 font-mono text-xs text-ink-subtle tabular-nums">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
              <span
                aria-hidden="true"
                class="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
              >
                →
              </span>
            </span>
          </a>
        </li>
      {/each}
    </ol>
  {/if}
</div>
