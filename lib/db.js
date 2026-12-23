// Simple JSON database: db.json is created on first run
import fs from "fs";
import { scryptSync, randomBytes } from "crypto";

export function hash(password, salt = randomBytes(8).toString("hex")) {
  return `${salt}:${scryptSync(password, salt, 32).toString("hex")}`;
}

function seed() {
  const user = (name, email, password, role, department, shift, phone) =>
    ({ name, email, password: hash(password), role, department, shift, phone });
  const types = ["Single", "Single", "Double", "Double", "Family"];
  const guests = { 102: "Rosa Lopez", 201: "Grace Nguyen", 303: "Arjun Rossi", 405: "Zoe Ito" };
  return {
    secret: randomBytes(32).toString("hex"),
    users: [
      user("Anita Sharma", "manager@hotel.com", "manager123", "manager", "Management", "09:00-18:00", "900000001"),
      user("Ravi Kumar", "ravi@hotel.com", "staff123", "staff", "Front Desk", "06:00-14:00", "900000002"),
      user("Meena Das", "meena@hotel.com", "staff123", "staff", "Housekeeping", "08:00-16:00", "900000003"),
      user("Imran Ali", "imran@hotel.com", "staff123", "staff", "Maintenance", "14:00-22:00", "900000004"),
    ],
    rooms: [1, 2, 3, 4].flatMap((floor) => types.map((type, i) => {
      const number = floor * 100 + i + 1;
      const status = guests[number] ? "Occupied" : [302, 402].includes(number) ? "Dirty" : "Available";
      return { number, floor, type, status, guest: guests[number] || "" };
    })),
    tasks: [
      { email: "ravi@hotel.com", task: "Check in today's arrivals" },
      { email: "meena@hotel.com", task: "Clean rooms 302 and 402" },
      { email: "imran@hotel.com", task: "Fix leaking tap in room 201" },
    ],
  };
}

export const save = (db) => fs.writeFileSync("db.json", JSON.stringify(db, null, 2));

export function read() {
  if (!fs.existsSync("db.json")) save(seed());
  return JSON.parse(fs.readFileSync("db.json", "utf8"));
}
