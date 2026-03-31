// Placeholder: module was not included in the source map extraction
// This file should be generated from coreSchemas.ts

// Usage & Model Types
export type ModelUsage = {
  inputTokens: number
  outputTokens: number
  cacheReadInputTokens: number
  cacheCreationInputTokens: number
  webSearchRequests: number
  costUSD: number
  contextWindow: number
  maxOutputTokens: number
}

// Output Format Types
export type OutputFormatType = 'json_schema'
export type BaseOutputFormat = { type: OutputFormatType }
export type JsonSchemaOutputFormat = { type: 'json_schema'; schema: Record<string, unknown> }
export type OutputFormat = JsonSchemaOutputFormat

// Config Types
export type ApiKeySource = 'user' | 'project' | 'org' | 'temporary' | 'oauth'
export type ConfigScope = 'local' | 'user' | 'project'
export type SdkBeta = 'context-1m-2025-08-07'
export type ThinkingAdaptive = { type: 'adaptive' }
export type ThinkingEnabled = { type: 'enabled'; budget_tokens?: number }
export type ThinkingDisabled = { type: 'disabled' }
export type ThinkingConfig = ThinkingAdaptive | ThinkingEnabled | ThinkingDisabled

// Placeholder for remaining types
export type SDKResponse = Record<string, unknown>
export type SDKRequest = Record<string, unknown>
export type SDKMessageContent = any
export type SDKToolResult = any
export type SDKConversationTurnParams = any
export type SDKStartConversationOptions = any
export type SDKConversationTurn = any
export type SDKStreamResponse = any
