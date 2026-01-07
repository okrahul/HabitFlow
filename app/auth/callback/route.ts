import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If logged in → go to /
  if (user) return NextResponse.redirect(new URL("/", request.url));

  // Else → go to login
  return NextResponse.redirect(new URL("/login", request.url));
}
