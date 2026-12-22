/// <reference types="vite/client" />

declare module 'framer-motion';
declare module 'react-router';
declare module '*.png' {
  const value: string;
  export default value;
}
declare module '*.jpg' {
  const value: string;
  export default value;
}
declare module '*.jpeg' {
  const value: string;
  export default value;
}
declare module '*.webp' {
  const value: string;
  export default value;
}
declare module '*.svg' {
  const value: string;
  export default value;
}

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
  };
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContext {
  registerTool?: (tool: WebMcpToolDefinition) => void;
  unregisterTool?: (name: string) => void;
  provideContext?: (context: { tools: WebMcpToolDefinition[] }) => void;
  clearContext?: () => void;
}

interface Navigator {
  modelContext?: ModelContext;
}

interface Window {
  __BASSEL_AGENT__?: {
    version: string;
    tools: unknown[];
    execute: (name: string, args?: Record<string, unknown>) => unknown;
    getPortfolio: () => unknown;
  };
}
