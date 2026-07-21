"use server";
import { revalidatePath } from "next/cache";
import { requireOrganization } from "@/lib/auth";

export async function logCall(formData:FormData){
 const {supabase,user,organization}=await requireOrganization(); const subject=String(formData.get("subject")||"").trim(); if(!subject)return;
 await supabase.from("activities").insert({organization_id:organization.id,actor_id:user.id,lead_id:String(formData.get("lead_id")||"")||null,type:"call",subject,outcome:String(formData.get("outcome")||"").trim()||null,duration_seconds:Math.round(Number(formData.get("minutes")||0)*60),occurred_at:formData.get("occurred_at")||new Date().toISOString()});
 revalidatePath("/app/calls"); revalidatePath("/app/reports"); revalidatePath("/app");
}
