<script lang="ts">
  export interface ProjectSummary {
    id: string;
    title: string;
    summary: string;
    year: string;
    role: string;
    category: string;
    stack: string[];
    outcome: string;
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
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div
      class="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Filter projects by category"
    >
      {#each categories as category}
        {@const active = selected === category}
        <button
          type="button"
          aria-pressed={active}
          onclick={() => (selected = category)}
          class={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
            active
              ? 'border-accent bg-surface text-ink'
              : 'border-border bg-transparent text-ink-muted hover:border-border-strong hover:text-ink'
          }`}
        >
          {category}
        </button>
      {/each}
    </div>

    <p
      class="font-mono text-xs text-ink-subtle tabular-nums"
      aria-live="polite"
    >
      {String(filtered.length).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
    </p>
  </div>

  {#if filtered.length === 0}
    <p class="mt-6 border-y border-border py-8 font-mono text-xs text-ink-subtle">
      No projects found in this category.
    </p>
  {:else}
    <ol class="mt-6 divide-y divide-border border-y border-border">
      {#each filtered as project, index (project.id)}
        <li>
          <a
            href={`/projects/${project.id}`}
            class="group -mx-3 block px-3 py-6 transition-colors hover:bg-surface"
          >
            <div class="flex items-center justify-between gap-4 font-mono text-xs text-ink-subtle tabular-nums">
              <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>
              <span
                class="text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              >
                →
              </span>
            </div>

            <h3 class="mt-2 text-lg font-medium tracking-[-0.01em] text-ink">
              {project.title}
            </h3>

            <p class="mt-1.5 max-w-[40rem] text-sm leading-6 text-ink-muted">
              {project.summary}
            </p>

            <p class="mt-3 font-mono text-xs leading-relaxed text-ink-subtle">
              <span class="text-ink-muted">Outcome:</span> {project.outcome}
            </p>

            <ul class="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-ink-subtle">
              {#each project.stack as item}
                <li>{item}</li>
              {/each}
            </ul>
          </a>
        </li>
      {/each}
    </ol>
  {/if}
</div>
