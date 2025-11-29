<script lang="ts">
  interface Props {
    disabled?: boolean;
    placeholder?: string;
    onsubmit: (prompt: string, files?: File[]) => void;
  }

  let { disabled = false, placeholder = 'Describe the interview content to analyze...', onsubmit }: Props = $props();

  let prompt = $state('');
  let files = $state<File[]>([]);
  let fileInputRef: HTMLInputElement;

  function handleSubmit() {
    if (prompt.trim() || files.length > 0) {
      onsubmit(prompt, files);
      prompt = '';
      files = [];
      if (fileInputRef) fileInputRef.value = '';
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      handleSubmit();
    }
  }

  function handleFileChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.files) {
      files = Array.from(target.files);
    }
  }

  function removeFile(index: number) {
    files = files.filter((_, i) => i !== index);
  }
</script>

<div class="prompt-container">
  <textarea
    bind:value={prompt}
    onkeydown={handleKeydown}
    {placeholder}
    {disabled}
    rows="4"
  ></textarea>
  
  {#if files.length > 0}
    <div class="files">
      {#each files as file, i}
        <div class="file-badge">
          <span class="file-name">{file.name}</span>
          <button type="button" class="remove-btn" onclick={() => removeFile(i)} aria-label="Remove file">×</button>
        </div>
      {/each}
    </div>
  {/if}

  <div class="actions">
    <label class="attach-btn">
      <input
        type="file"
        multiple
        accept=".txt,.pdf,.doc,.docx,.mp3,.wav,.m4a,.py,.js,.ts,.java,.cpp,.c,.go,.rs"
        onchange={handleFileChange}
        bind:this={fileInputRef}
        {disabled}
      />
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M14 8.5V11C14 12.1046 13.1046 13 12 13H4C2.89543 13 2 12.1046 2 11V5C2 3.89543 2.89543 3 4 3H9.5M14 8.5L11 5.5M14 8.5L11 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Attach
    </label>
    <button type="button" onclick={handleSubmit} {disabled} class="submit-btn">
      Analyze
    </button>
  </div>
</div>

<style>
  .prompt-container {
    border: 1px solid #d0d7de;
    border-radius: 6px;
    background: #ffffff;
  }

  textarea {
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: none;
    font-size: 0.875rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
    resize: vertical;
    min-height: 100px;
    line-height: 1.5;
  }

  textarea:focus {
    outline: none;
  }

  textarea:disabled {
    background: #f6f8fa;
    cursor: not-allowed;
  }

  .files {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding: 0 0.75rem 0.5rem;
    border-top: 1px solid #d0d7de;
  }

  .file-badge {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.125rem 0.5rem;
    background: #f6f8fa;
    border: 1px solid #d0d7de;
    border-radius: 6px;
    font-size: 0.75rem;
    color: #24292f;
  }

  .file-name {
    max-width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .remove-btn {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    color: #57606a;
    font-size: 1.25rem;
    line-height: 1;
    margin-left: 0.25rem;
  }

  .remove-btn:hover {
    color: #cf222e;
  }

  .actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 0.75rem;
    border-top: 1px solid #d0d7de;
    background: #f6f8fa;
  }

  .attach-btn {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.25rem 0.75rem;
    background: #ffffff;
    border: 1px solid #d0d7de;
    border-radius: 6px;
    font-size: 0.875rem;
    color: #24292f;
    cursor: pointer;
    transition: background-color 0.1s;
  }

  .attach-btn:hover:not(:has(input:disabled)) {
    background: #f6f8fa;
  }

  .attach-btn input {
    display: none;
  }

  .submit-btn {
    padding: 0.375rem 1rem;
    background: #2da44e;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.1s;
  }

  .submit-btn:hover:not(:disabled) {
    background: #2c974b;
  }

  .submit-btn:disabled {
    background: #94d3a2;
    cursor: not-allowed;
  }
</style>
