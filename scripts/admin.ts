import "./env";
import { randomUUID } from "node:crypto";
import { read, put, close } from "../lib/db";
async function grant() {
  const numeric = process.argv[2];
  if (!/^\d{1,18}$/.test(numeric))
    throw Error(
      "Pass your own numeric GitHub account ID after signing in once.",
    );
  const id = "gh-" + numeric,
    user = await read("Users", id);
  if (!user?.active)
    throw Error("No active account for that ID. Sign in first.");
  await put("Users", { ...user, admin: true, version: user.version + 1 });
  await put("ModerationLogs", {
    id: randomUUID(),
    userId: "local-cli",
    target: id,
    operation: "grant-admin",
  });
  console.log("Granted admin to " + id + ". Sign in again.");
}
grant()
  .catch((e) => {
    console.error(
      e.name === "Error" ? e.message : "Admin configuration failed",
    );
    process.exitCode = 1;
  })
  .finally(close);
