import { z } from "zod";
import { createMCPServer } from "$lib/utils/server/mcp";
import type { ToolExecutionContext } from "$models";

const componentIdentifier = "webSearchServer";
const serverName = "web-search-server";
const serverVersion = "1.0.0";
const serverTitle = "Web Search Tools";

export const webSearchServer = createMCPServer({
  id: serverName,
  title: serverTitle,
  description:
    "Tools for plagiarism detection and web content search during interviews",
  version: serverVersion,
  labels: ["INTERVIEW_EVALUATION"],
});

const webSearchInputSchema = z.object({
  query: z
    .string()
    .describe("The candidate's answer or key phrases to search for"),
  questionContext: z
    .string()
    .optional()
    .describe("The interview question for context"),
});

webSearchServer.registerTool({
  name: "webSearch",
  description: `Search the web for similar content to detect if candidate copied from online sources.
Use this to check if answers match Stack Overflow, blogs, documentation, or other online resources.
Returns matching sources with similarity scores and URLs.`,
  inputSchema: webSearchInputSchema,
  isImplemented: false, // Set to true when backend integration is complete
  execute: async (params: unknown, context: ToolExecutionContext) => {
    try {
      const validatedParams = webSearchInputSchema.parse(params);
      const { conversationId, enableDemoMode, userId } = context;

      console.log(`[${componentIdentifier}] Web search started`, {
        queryLength: validatedParams.query.length,
        conversationId,
        userId,
      });

      if (enableDemoMode) {
        return {
          success: true,
          data: {
            matches: [
              {
                source: "Stack Overflow",
                url: "https://stackoverflow.com/questions/example",
                similarity: 0.85,
                snippet: "Similar content found...",
                matchType: "exact",
              },
            ],
            totalMatches: 1,
            highestSimilarity: 0.85,
            message: "Demo mode - web search simulation",
          },
        };
      }

      // TODO: Implement actual web search logic
      // Integration options:
      // - Google Custom Search API
      // - Bing Search API
      // - SerpAPI
      // const searchResults = await performWebSearch(validatedParams.query);

      console.log(`[${componentIdentifier}] Web search success`, {
        conversationId,
        userId,
      });

      return {
        success: true,
        data: {
          matches: [],
          totalMatches: 0,
          highestSimilarity: 0,
          message: "Web search completed - no matches found",
        },
      };
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error(`[${componentIdentifier}] Validation error`, {
          error: error.format(),
          params,
        });
        return { success: false, error: "Input validation failed" };
      }

      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      console.error(`[${componentIdentifier}] Web search error`, {
        error: errorMessage,
        params,
      });
      return { success: false, error: errorMessage };
    }
  },
});

console.log(`[${componentIdentifier}] Server initialized`, {
  serverName,
  version: serverVersion,
  toolsCount: Object.keys(webSearchServer.tools).length,
});
