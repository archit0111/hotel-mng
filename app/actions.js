"use server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { read, save, hash } from "../lib/db";
import { setSession } from "../lib/auth";

export async function login(form) {
  const user = read().users.find((u) => u.email === form.get("email").toLowerCase());
  const password = form.get("password");
  if (!user || hash(password, user.password.split(":")[0]) !== user.password) redirect("/login?error=1");
  await setSession(user.email);
  redirect("/");
}

export async function signup(form) {
  const db = read();
  const email = form.get("email").toLowerCase();
  if (db.users.some((u) => u.email === email) || email.includes("|")) redirect("/signup?error=1");
  // new accounts are always staff
  db.users.push({ name: form.get("name"), email, password: hash(form.get("password")), role: "staff",
    department: form.get("department"), shift: "Not set", phone: form.get("phone") });
  save(db);
  await setSession(email);
  redirect("/");
}

export async function logout() {
  (await cookies()).delete("session");
  redirect("/login");
}
