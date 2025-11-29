<script lang="ts">
  import type { GenerateResult } from '@juspay/neurolink';

  interface Props {
    result: GenerateResult | null;
    loading?: boolean;
    error?: string | null;
  }

  let { result = null, loading = false, error = null }: Props = $props();

  const content = $derived(result?.content || '');
  const toolsUsed = $derived(result?.toolsUsed || []);
  const usage = $derived(result?.usage);
</script>

<div class="output-display">
  {#if loading}
    <div class="loading">
      <div class="spinner"></div>
      <p>Generating response...</p>
    </div>
  {:else if error}
    <div class="error">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" />
        <path d="M12 8V12M12 16H12.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
      <div>
        <strong>Error:</strong>
        <p>{error}</p>
      </div>
    </div>
  {:else if content}
    <div class="result">
      <div class="content">
        <h3>Response:</h3>
        <div class="response-text">{content}</div>
      </div>

      {#if toolsUsed.length > 0}
        <div class="tools-used">
          <h4>Tools Used:</h4>
          <div class="tools-list">
            {#each toolsUsed as tool}
              <div class="tool-badge">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1L10.5 6L16 7L12 11L13 16L8 13.5L3 16L4 11L0 7L5.5 6L8 1Z"
                    fill="currentColor"
                  />
                </svg>
                {typeof tool === 'string' ? tool : 'Unknown Tool'}
              </div>
            {/each}
          </div>
        </div>
      {/if}

      {#if usage}
        <div class="usage-stats">
          <h4>Usage Statistics:</h4>
          <div class="stats-grid">
            {#if 'promptTokens' in usage && usage.promptTokens}
              <div class="stat">
                <span class="stat-label">Prompt Tokens:</span>
                <span class="stat-value">{usage.promptTokens}</span>
              </div>
            {/if}
            {#if 'completionTokens' in usage && usage.completionTokens}
              <div class="stat">
                <span class="stat-label">Completion Tokens:</span>
                <span class="stat-value">{usage.completionTokens}</span>
              </div>
            {/if}
            {#if 'totalTokens' in usage && usage.totalTokens}
              <div class="stat">
                <span class="stat-label">Total Tokens:</span>
                <span class="stat-value">{usage.totalTokens}</span>
              </div>
            {/if}
          </div>
        </div>
      {/if}
    </div>
  {:else}
    <div class="empty">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <path
          d="M24 4C12.954 4 4 12.954 4 24C4 35.046 12.954 44 24 44C35.046 44 44 35.046 44 24C44 12.954 35.046 4 24 4Z"
          stroke="currentColor"
          stroke-width="2"
        />
        <path
          d="M24 14V24L30 30"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
      <p>Enter a prompt to generate AI response</p>
    </div>
  {/if}
</div>

<style>
  .output-display {
    min-height: 300px;
    background: white;
    border-radius: 12px;
    padding: 2rem;
    border: 1px solid #e5e7eb;
  }

  .loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    height: 300px;
    color: #6b7280;
  }

  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #e5e7eb;
    border-top-color: #3b82f6;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .error {
    display: flex;
    gap: 1rem;
    padding: 1.5rem;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    color: #dc2626;
  }

  .error svg {
    flex-shrink: 0;
  }

  .error strong {
    display: block;
    margin-bottom: 0.25rem;
  }

  .result {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .content h3,
  .tools-used h4,
  .usage-stats h4 {
    font-size: 0.875rem;
    font-weight: 600;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.75rem;
  }

  .response-text {
    padding: 1rem;
    background: #f9fafb;
    border-radius: 8px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-wrap: break-word;
  }

  .tools-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .tool-badge {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    background: #eff6ff;
    color: #1e40af;
    border-radius: 6px;
    font-size: 0.875rem;
    font-weight: 500;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
  }

  .stat {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.75rem;
    background: #f9fafb;
    border-radius: 6px;
  }

  .stat-label {
    font-size: 0.75rem;
    color: #6b7280;
  }

  .stat-value {
    font-size: 1.25rem;
    font-weight: 600;
    color: #111827;
  }

  .empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    height: 300px;
    color: #9ca3af;
  }

  .empty svg {
    opacity: 0.5;
  }
</style>
