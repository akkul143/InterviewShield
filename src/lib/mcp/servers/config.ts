// Import interview evaluation servers
import { webSearchServer } from "$lib/mcp/servers/interview/web-search-server";
import { codeSimilarityServer } from "$lib/mcp/servers/interview/code-similarity-server";
import { semanticSimilarityServer } from "$lib/mcp/servers/interview/semantic-similarity-server";
import { patternAnalyzerServer } from "$lib/mcp/servers/interview/pattern-analyzer-server";
import { knowledgeSearchServer } from "$lib/mcp/servers/interview/knowledge-search-server";
import { audioAnalyzerServer } from "$lib/mcp/servers/interview/audio-analyzer-server";

/**
 * Central registry of all MCP servers for Interview Evaluation
 *
 * Each server provides specialized tools for detecting cheating and plagiarism:
 * - Web Search: Detects online plagiarism from Stack Overflow, blogs, etc.
 * - Code Similarity: Compares code against known solutions
 * - Semantic Similarity: Vector-based paraphrase detection
 * - Pattern Analysis: Behavioral timing analysis
 * - Knowledge Search: Internal database comparison
 * - Audio Analysis: Multi-speaker and voice detection
 */
export const allServers = [
  // Interview Evaluation Servers
  webSearchServer,
  codeSimilarityServer,
  semanticSimilarityServer,
  patternAnalyzerServer,
  knowledgeSearchServer,
  audioAnalyzerServer,
];

/**
 * Get server by ID
 */
export function getServerById(id: string) {
  return allServers.find((server) => server.id === id);
}

/**
 * Get servers by label
 */
export function getServersByLabel(label: string) {
  return allServers.filter((server) => server.labels?.includes(label));
}

/**
 * Get all interview evaluation servers
 */
export function getInterviewEvaluationServers() {
  return getServersByLabel("INTERVIEW_EVALUATION");
}
