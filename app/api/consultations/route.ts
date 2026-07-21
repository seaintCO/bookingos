import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdmin } from "@/lib/supabase/admin";
const schema=z.object({name:z.string().min(2).max(100),company:z.string().min(2).max(120),email:z.string().email(),phone:z.string().min(7).max(30),type:z.enum(["virtual","office","enterprise","design"]),notes:z.string().max(3000).optional(),website:z.string().max(0).optional()});
export async function POST(request:Request){try{const body=schema.parse(await request.json());if(body.website)return NextResponse.json({ok:true});const admin=createSupabaseAdmin();const {error}=await admin.from("consultations").insert({...body,status:"requested"});if(error)throw error;return NextResponse.json({ok:true});}catch(error){return NextResponse.json({error:error instanceof z.ZodError?"Please check your details.":"Consultations are not connected yet."},{status:400});}}
