/**
 * @amlplugins/openrouter-ai-sdk
 *
 * Thin namespaced re-export of the native @openrouter/ai-sdk-provider SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * OpenRouter Vercel AI SDK provider — 300+ models routed through @openrouter/ai-sdk-provider with streaming and tool use.
 */

import * as _sdk from "@openrouter/ai-sdk-provider";
export * from "@openrouter/ai-sdk-provider";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "ai";
export * as secondary from "ai";
export { _secondary };
