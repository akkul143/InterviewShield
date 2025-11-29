import type { MCPServer, MCPToolDefinition } from "$models";

interface ServerConfig {
  id: string;
  title: string;
  description: string;
  version: string;
  labels?: string[];
}

export function createMCPServer(config: ServerConfig): MCPServer {
  const tools: Record<string, any> = {};

  const server: MCPServer = {
    ...config,
    tools,
    registerTool(tool: MCPToolDefinition) {
      tools[tool.name] = tool;
    },
  };

  return server;
}
