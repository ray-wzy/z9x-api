import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { generateApiKey } from "@/lib/api-key";

export async function POST() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return Response.json({ error: "请先登录 GitHub" }, { status: 401 });
  }

  const subject = session.user.email ?? session.user.name ?? "unknown";
  return Response.json({ key: generateApiKey(subject) });
}
