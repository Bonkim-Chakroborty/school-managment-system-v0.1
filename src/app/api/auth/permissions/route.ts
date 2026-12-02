import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { getUserPermissions } from "@/lib/auth/permissions";

export const runtime = "nodejs";

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const permissions = await getUserPermissions(session.user.id);
  return NextResponse.json({ permissions });
}
