import bcrypt from "bcryptjs";
import { saveUser, getUserByEmail } from "@/lib/user";

export async function POST(req) {
  const { email, password } = await req.json();
  const existing = await getUserByEmail(email);

  if (existing) {
    return new Response(JSON.stringify({ error: "User already exists" }), { status: 400 });
  }

  const hashed = await bcrypt.hash(password, 10);
  await saveUser({ email, password: hashed });

  return new Response(JSON.stringify({ success: true }), { status: 201 });
}
