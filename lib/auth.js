import { cookies } from "next/headers";
import { createHmac } from "crypto";
import { read } from "./db";

const sign = (email) => createHmac("sha256", read().secret).update(email).digest("hex");

export async function setSession(email) {
  (await cookies()).set("session", `${email}|${sign(email)}`, { httpOnly: true, sameSite: "lax" });
}

export async function currentUser() {
  const [email, signature] = (await cookies()).get("session")?.value.split("|") || [];
  if (!email || signature !== sign(email)) return null;
  return read().users.find((u) => u.email === email);
}
