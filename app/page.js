import { redirect } from "next/navigation";
import { currentUser } from "../lib/auth";
import { read } from "../lib/db";
import { logout } from "./actions";

function Table({ head, rows }) {
  return (
    <table>
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell || "-"}</td>)}</tr>)}</tbody>
    </table>
  );
}

export default async function Dashboard() {
  const user = await currentUser();
  if (!user) redirect("/login");
  const { rooms, users, tasks } = read();
  const manager = user.role === "manager";
  const count = (status) => rooms.filter((r) => r.status === status).length;
  const taskOf = (email) => tasks.filter((t) => t.email === email).map((t) => t.task).join(", ");

  return (
    <main>
      <h1>{manager ? "Manager" : "Staff"} Dashboard</h1>
      <form action={logout}><button>Logout</button></form>
      <section>
        <h2>My Profile</h2>
        <p>{user.name} | {user.email} | {user.phone}</p>
        <p>{user.department} | Shift: {user.shift}</p>
        {!manager && <p>My tasks: {taskOf(user.email) || "None"}</p>}
      </section>
      <section>
        <h2>Hotel Overview</h2>
        <p>Total rooms: {rooms.length} | Available: {count("Available")} | Occupied: {count("Occupied")} | Dirty: {count("Dirty")}</p>
      </section>
      {manager && (
        <section>
          <h2>My Team</h2>
          <Table head={["Name", "Department", "Shift", "Email", "Phone", "Task"]}
            rows={users.filter((u) => u.role === "staff").map((u) => [u.name, u.department, u.shift, u.email, u.phone, taskOf(u.email)])} />
        </section>
      )}
      <section>
        <h2>Rooms</h2>
        <Table head={["Room", "Floor", "Type", "Status", "Guest"]}
          rows={rooms.map((r) => [r.number, r.floor, r.type, r.status, r.guest])} />
      </section>
    </main>
  );
}
