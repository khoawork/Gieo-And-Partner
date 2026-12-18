import { join } from "node:path";
import { PrismaClient } from "@prisma/client";

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return undefined;

  const url = new URL(databaseUrl);
  const schema = process.env.SUPABASE_DB_SCHEMA?.trim();
  if (schema) url.searchParams.set("schema", schema);

  const isSupabaseHost =
    url.hostname.endsWith(".pooler.supabase.com") ||
    /^db\.[a-z]{20}\.supabase\.co$/.test(url.hostname);
  if (isSupabaseHost) {
    url.searchParams.set("sslmode", "require");
    url.searchParams.set("sslaccept", "strict");
    if (!url.searchParams.has("sslcert")) {
      url.searchParams.set("sslcert", join(process.cwd(), "supabase", "prod-ca-2021.crt"));
    }
  }

  return url.toString();
}

const globalForPrisma = globalThis as unknown as {
  cmsPrisma?: { client: PrismaClient; databaseUrl: string | undefined };
};

const databaseUrl = getDatabaseUrl();
const cached = globalForPrisma.cmsPrisma;
export const prisma =
  cached && cached.databaseUrl === databaseUrl
    ? cached.client
    : new PrismaClient({ datasourceUrl: databaseUrl });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.cmsPrisma = { client: prisma, databaseUrl };
  if (cached && cached.client !== prisma) void cached.client.$disconnect();
}
