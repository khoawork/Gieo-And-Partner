import { join } from "node:path";
import { PrismaClient } from "@prisma/client";

function getDatabaseUrl() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) return undefined;

  const url = new URL(databaseUrl);
  const schema = process.env.SUPABASE_DB_SCHEMA?.trim();
  if (schema) url.searchParams.set("schema", schema);

  const isSharedPooler = url.hostname.endsWith(".pooler.supabase.com");
  // Application queries use transaction pooling. Prisma CLI keeps the original DATABASE_URL.
  if (isSharedPooler && (!url.port || url.port === "5432" || url.port === "6543")) {
    url.port = "6543";
    url.searchParams.set("pgbouncer", "true");
    if (!url.searchParams.has("connection_limit")) url.searchParams.set("connection_limit", "1");
  }

  const isSupabaseHost =
    isSharedPooler ||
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

globalForPrisma.cmsPrisma = { client: prisma, databaseUrl };
if (cached && cached.client !== prisma) void cached.client.$disconnect();
