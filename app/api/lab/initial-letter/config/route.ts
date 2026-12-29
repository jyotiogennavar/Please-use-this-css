import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new Response(null, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid json" }, { status: 400 });
  }

  const seed =
    typeof body === "object" &&
    body !== null &&
    "seed" in body &&
    typeof (body as { seed: unknown }).seed === "number"
      ? (body as { seed: number }).seed
      : Date.now();

  const dir = path.join(process.cwd(), "app", "lab", "initial-letter", "saved");
  await mkdir(dir, { recursive: true });
  const fileName = `config-${seed}.json`;
  const filePath = path.join(dir, fileName);
  await writeFile(filePath, `${JSON.stringify(body, null, 2)}\n`, "utf8");

  const relative = path
    .join("app", "lab", "initial-letter", "saved", fileName)
    .replaceAll("\\", "/");

  return Response.json({ path: relative });
}