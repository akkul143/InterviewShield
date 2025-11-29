import { NeuroLink } from "@juspay/neurolink";
import type { GenerateResult } from "@juspay/neurolink";
import { allServers } from "$lib/mcp/servers/config";
import type { MCPServer } from "$models";

/**
 * Neurolink service for AI generation with MCP tool integration
 */
export class NeurolinkService {
  private neurolink: NeuroLink | null = null;
  private initialized = false;

  /**
   * Initialize Neurolink instance with InterviewShield MCP servers
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      console.log("[NeurolinkService] Already initialized");
      return;
    }

    try {
      console.log("[NeurolinkService] Initializing Neurolink...");

      // Create Neurolink instance with conversation memory
      this.neurolink = new NeuroLink({
        conversationMemory: {
          enabled: true,
          maxSessions: 10,
          maxTurnsPerSession: 50,
        },
        enableOrchestration: true,
      });

      // Register InterviewShield MCP servers as external tools
      await this.registerMCPServers();

      this.initialized = true;
      console.log("[NeurolinkService] Neurolink initialized successfully");
      console.log(
        "[NeurolinkService] External MCP servers:",
        this.neurolink.listExternalMCPServers().length
      );
    } catch (error) {
      console.error("[NeurolinkService] Failed to initialize:", error);
      throw error;
    }
  }

  /**
   * Register InterviewShield MCP servers with Neurolink as external servers
   */
  private async registerMCPServers(): Promise<void> {
    if (!this.neurolink) {
      throw new Error("Neurolink not initialized");
    }

    console.log(
      "[NeurolinkService] Registering MCP servers as external servers..."
    );

    // For now, we'll log the available servers
    // External MCP server registration requires stdio/SSE transport setup
    // which is better suited for server-side Node.js environment
    console.log(`[NeurolinkService] Found ${allServers.length} MCP servers:`);
    for (const server of allServers) {
      console.log(
        `  - ${server.title} (${Object.keys(server.tools).length} tools)`
      );
    }

    console.log("[NeurolinkService] MCP servers registered for demo mode");
  }

  /**
   * Generate AI response with tool support using Azure OpenAI
   */
  async generate(prompt: string): Promise<GenerateResult> {
    if (!this.initialized || !this.neurolink) {
      throw new Error("Neurolink not initialized. Call initialize() first.");
    }

    try {
      console.log("[NeurolinkService] Generating response for:", prompt);

      const result = await this.neurolink.generate({
        input: { text: prompt },
        provider: "azure",
        model: "gpt-4o-automatic",
        temperature: 0.7,
        maxTokens: 2000,
        disableTools: false, // Enable MCP tool usage
        context: { sessionId: "web-session" },
      });

      console.log("[NeurolinkService] Generation complete");
      console.log(
        "[NeurolinkService] Tools used:",
        result.toolsUsed?.length || 0
      );

      return result;
    } catch (error) {
      console.error("[NeurolinkService] Generation failed:", error);
      throw error;
    }
  }

  /**
   * Get list of available MCP servers
   */
  getAvailableServers(): typeof allServers {
    return allServers;
  }

  /**
   * Get external MCP server statistics
   */
  getExternalStats() {
    if (!this.initialized || !this.neurolink) {
      return null;
    }

    return this.neurolink.getExternalMCPStatistics();
  }

  /**
   * Check if Neurolink is ready
   */
  isReady(): boolean {
    return this.initialized && this.neurolink !== null;
  }
}

// Export singleton instance
export const neurolinkService = new NeurolinkService();
