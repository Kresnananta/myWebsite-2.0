<script lang="ts">
  interface Props {
    email: string;
    label?: string;
  }

  let { email, label = 'Copy email' }: Props = $props();

  let status = $state<'idle' | 'copied' | 'error'>('idle');
  let timer: ReturnType<typeof setTimeout> | undefined;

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

<button
  type="button"
  onclick={copyEmail}
  aria-label={`Copy email address ${email}`}
  class="inline-flex cursor-pointer items-center gap-2 border border-border-strong bg-surface px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-ink-subtle hover:bg-surface-hover"
>
  {#if status === 'copied'}
    <span class="text-accent" aria-hidden="true">✓</span>
    <span>Copied</span>
  {:else if status === 'error'}
    <span class="text-accent" aria-hidden="true">!</span>
    <span>Use mailto</span>
  {:else}
    <span>{label}</span>
  {/if}
</button>
<span class="sr-only" aria-live="polite">
  {#if status === 'copied'}
    Email address {email} copied to clipboard.
  {:else if status === 'error'}
    Could not copy automatically. Use the email link instead.
  {/if}
</span>
