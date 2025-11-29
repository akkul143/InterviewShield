export interface ToolExecutionContext {
  conversationId: string;
  userId: string;
  merchantId?: string;
  enableDemoMode: boolean;
}

export interface MCPServer {
  id: string;
  title: string;
  description: string;
  version: string;
  labels?: string[];
  tools: Record<string, MCPTool>;
  registerTool: (tool: MCPToolDefinition) => void;
}

export interface MCPTool {
  name: string;
  description: string;
  inputSchema: any;
  isImplemented: boolean;
  execute: (params: unknown, context: ToolExecutionContext) => Promise<any>;
}

export interface MCPToolDefinition {
  name: string;
  description: string;
  inputSchema: any;
  isImplemented: boolean;
  execute: (params: unknown, context: ToolExecutionContext) => Promise<any>;
}
