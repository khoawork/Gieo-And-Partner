import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

export const supabase = createClient(
  supabaseUrl || "https://supabase.invalid",
  supabaseKey || "unconfigured",
  {
    db: { schema: process.env.SUPABASE_DB_SCHEMA?.trim() || "public" },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    // Keep the existing database error handling available without making network requests.
    global: supabaseUrl && supabaseKey ? undefined : {
      fetch: async () => Response.json(
        { message: "Cơ sở dữ liệu chưa được cấu hình." },
        { status: 503 }
      ),
    },
  }
);
