import Link from "next/link";
import { login } from "../actions";

export default async function Login({ searchParams }) {
  const { error } = await searchParams;
  return (
    <form action={login} className="auth">
      <h1>Hotel Login</h1>
      {error && <p>Wrong email or password</p>}
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <button>Login</button>
      <Link href="/signup">Create staff account</Link>
    </form>
  );
}
