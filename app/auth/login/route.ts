import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
export async function POST(request:Request){
  const form=await request.formData();
  try{
    const client=await createSupabaseServerClient();
    const {error}=await client.auth.signInWithPassword({email:String(form.get("email")),password:String(form.get("password"))});
    if(error)throw error;
    return NextResponse.redirect(new URL("/dashboard",request.url),303);
  }catch{
    return NextResponse.redirect(new URL("/login?error=invalid",request.url),303);
  }
}
