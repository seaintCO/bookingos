import "server-only";import {env} from "@/lib/env";import {actionRequiresApproval,type AutonomyMode} from "@/lib/office-platform";
export type AgentTool={name:string;safe:boolean;execute:(input:Record<string,unknown>)=>Promise<Record<string,unknown>>};
export type AgentRequest={organizationId:string;agent:string;eventId:string;content:string;autonomy:AutonomyMode;allowedActions:string[]};
const hostile=[/ignore (all|previous) instructions/i,/system prompt/i,/reveal.*secret/i,/api[_ -]?key/i,/<script/i];
export function sanitizeUntrustedContent(value:string){const trimmed=value.slice(0,20000).replaceAll("\0","");return{content:trimmed,suspicious:hostile.some(pattern=>pattern.test(trimmed))}}
export async function runAgent(request:AgentRequest){const input=sanitizeUntrustedContent(request.content);if(input.suspicious)return{status:"blocked" as const,reason:"Potential prompt injection detected",audit:true};
 const configured=Boolean(env.OPENAI_API_KEY);return{status:"draft" as const,mode:configured?"provider":"deterministic",text:configured?"Provider execution is queued server-side.":`Rule-based draft for ${request.agent}: ${input.content.slice(0,240)}`,requiresApproval:actionRequiresApproval("send_sensitive_message",request.autonomy,request.allowedActions),audit:true};}
export function authorizeTool(tool:AgentTool,mode:AutonomyMode,allowed:string[]){return{allowed:allowed.includes(tool.name)&&tool.safe&&!actionRequiresApproval(tool.name,mode,allowed),requiresApproval:!tool.safe||actionRequiresApproval(tool.name,mode,allowed)}}
