import { NextResponse } from "next/server";
import { linkedInPosts } from "@/data/linkedinPosts";

export async function GET() {
  return NextResponse.json({ posts: linkedInPosts });
}
