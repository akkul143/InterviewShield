import type { GenerateResult } from "@juspay/neurolink";
import { allServers } from "$lib/mcp/servers/config";

/**
 * Client-side service for calling the Neurolink API
 */
export class NeurolinkService {
  /**
   * Generate AI response via server-side API
   */
  async generate(prompt: string): Promise<GenerateResult> {
    try {
      console.log("[NeurolinkService] Sending request to API:", prompt);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to generate response");
      }

      const result: GenerateResult = await response.json();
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
  getAvailableServers() {
    return allServers;
  }

  /**
   * Check if service is ready (always true for API-based service)
   */
  isReady(): boolean {
    return true;
  }
}

// Export singleton instance
export const neurolinkService = new NeurolinkService();
