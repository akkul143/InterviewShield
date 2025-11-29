<script lang="ts">
  import { neurolinkService } from '$lib/services/client/neurolinkClient';
  import PromptInput from '$lib/components/PromptInput.svelte';
  import OutputDisplay from '$lib/components/OutputDisplay.svelte';
  import type { GenerateResult } from '@juspay/neurolink';

  let loading = $state(false);
  let error = $state<string | null>(null);
  let result = $state<GenerateResult | null>(null);
  
  const servers = neurolinkService.getAvailableServers();

  async function handleSubmit(prompt: string, files?: File[]) {
    loading = true;
    error = null;
    result = null;

    try {
      let fullPrompt = prompt;
      
      if (files && files.length > 0) {
        const fileInfo = files.map(f => `${f.name} (${f.type || 'unknown type'})`).join(', ');
        fullPrompt = `${prompt}\n\nAttached files: ${fileInfo}\n\n[Note: File content parsing not yet implemented - currently demo mode]`;
      }
      
      result = await neurolinkService.generate(fullPrompt);
    } catch (err) {
      error = err instanceof Error ? err.message : 'Failed to generate response';
      console.error('Generation error:', err);
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>InterviewShield - Interview Evaluation Platform</title>
</svelte:head>

<div class="container">
  <header>
    <h1>InterviewShield</h1>
    <p>AI-powered interview integrity and plagiarism detection</p>
  </header>

  <section class="main">
    <PromptInput onsubmit={handleSubmit} disabled={loading} />
    <OutputDisplay {result} {loading} {error} />
  </section>
</div>

<style>
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 2rem 1rem;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif;
  }

  header {
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid #d0d7de;
  }

  h1 {
    font-size: 2rem;
    font-weight: 600;
    margin: 0 0 0.5rem 0;
    color: #24292f;
  }

  header p {
    color: #57606a;
    margin: 0;
    font-size: 0.875rem;
  }

  .main {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2rem;
  }
</style>
