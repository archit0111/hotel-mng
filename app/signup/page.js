import Link from "next/link";
import { signup } from "../actions";

export default async function Signup({ searchParams }) {
  const { error } = await searchParams;
  return (
    <form action={signup} className="auth">
      <h1>Staff Sign Up</h1>
      {error && <p>This email cannot be used</p>}
      <input name="name" placeholder="Name" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="phone" placeholder="Phone" required />
      <input name="password" type="password" placeholder="Password (6+ characters)" minLength={6} required />
      <select name="department">
        <option>Front Desk</option><option>Housekeeping</option><option>Maintenance</option>
      </select>
      <button>Sign up</button>
      <Link href="/login">Back to login</Link>
    </form>
  );
}
