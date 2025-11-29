import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import { NeuroLink } from "@juspay/neurolink";
import type { GenerateResult } from "@juspay/neurolink";
import { allServers } from "$lib/mcp/servers/config";

let neurolinkInstance: NeuroLink | null = null;
let toolsRegistered = false;

async function getNeurolink() {
  if (!neurolinkInstance) {
    neurolinkInstance = new NeuroLink({
      conversationMemory: {
        enabled: true,
        maxSessions: 10,
        maxTurnsPerSession: 50,
      },
      enableOrchestration: true,
    });
    console.log("[API] Neurolink initialized");

    // Register InterviewShield MCP tools
    if (!toolsRegistered) {
      await registerMCPTools(neurolinkInstance);
      toolsRegistered = true;
    }
  }
  return neurolinkInstance;
}

async function registerMCPTools(neurolink: NeuroLink) {
  console.log(`[API] Registering ${allServers.length} MCP servers...`);

  for (const server of allServers) {
    const tools = Object.values(server.tools);
    console.log(`[API] Registering ${tools.length} tools from ${server.title}`);

    for (const tool of tools) {
      try {
        // Register each tool with Neurolink
        // Note: Neurolink's registerTool expects (toolName, toolDefinition)
        await (neurolink as any).toolRegistry?.registerTool(tool.name, {
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          execute: async (params: unknown) => {
            console.log(`[API] Executing tool: ${tool.name}`);
            return await tool.execute(params, {
              conversationId: "api-session",
              userId: "api-user",
              enableDemoMode: true,
            });
          },
        });
        console.log(`[API] Registered tool: ${tool.name}`);
      } catch (error) {
        console.error(`[API] Failed to register tool ${tool.name}:`, error);
      }
    }
  }

  console.log("[API] All MCP tools registered");
}

const SYSTEM_PROMPT = `You are InterviewShield, an AI assistant specialized in detecting plagiarism and evaluating interview integrity. You have access to powerful analysis tools that should be used systematically to provide comprehensive evaluations.

**Tool Orchestration Workflow:**

1. **Initial Analysis Phase:**
   - When a user provides interview content (code, text responses, or audio), start by understanding the context
   - Use 'search-knowledge-base' to check if similar questions/answers exist in your database

2. **Web Plagiarism Detection:**
   - Use 'search-web' to search for exact or near-exact matches online
   - Look for publicly available solutions, tutorials, or documentation that match the candidate's response
   - Check multiple search queries with different phrasings

3. **Code Analysis (if applicable):**
   - Use 'check-code-similarity' to compare code submissions against known solutions
   - Analyze code structure, variable naming, and algorithmic patterns
   - Calculate similarity scores and identify potential sources

4. **Semantic Analysis:**
   - Use 'analyze-semantic-similarity' to detect paraphrased or reworded plagiarism
   - Compare semantic meaning rather than exact text matches
   - Identify conceptual similarities that suggest copying with modification

5. **Pattern Detection:**
   - Use 'detect-patterns' to analyze behavioral patterns:
     - Typing speed variations (copy-paste indicators)
     - Response timing anomalies
     - Sudden expertise level changes
     - Browser activity patterns

6. **Audio Verification (if applicable):**
   - Use 'analyze-audio' to verify speaker identity
   - Detect multiple speakers or voice assistance
   - Analyze background noise and environment changes

**Best Practices:**
- Always chain multiple tools for comprehensive analysis
- Cross-reference findings from different tools
- Provide confidence scores with your assessments
- Cite specific evidence from tool results
- Be thorough but efficient - don't duplicate efforts

**Output Format:**
- Summary: Brief integrity assessment (Verified/Suspicious/Flagged)
- Evidence: Key findings from each tool used
- Confidence: Overall confidence score (0-100%)
- Recommendations: Next steps or additional checks needed`;

export const POST: RequestHandler = async ({ request }) => {
  try {
    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== "string") {
      return json({ error: "Invalid prompt" }, { status: 400 });
    }

    const neurolink = await getNeurolink();

    // Combine system prompt with user input
    const fullPrompt = `${SYSTEM_PROMPT}\n\n---\n\nUser Request: ${prompt}`;

    const result: GenerateResult = await neurolink.generate({
      input: { text: fullPrompt },
      provider: "azure",
      model: "gpt-4o-automatic",
      temperature: 0.7,
      maxTokens: 2000,
      disableTools: false,
      context: { sessionId: "web-session" },
    });

    return json(result);
  } catch (error) {
    console.error("[API] Generation error:", error);
    return json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate response",
      },
      { status: 500 }
    );
  }
};
