import { getSiteAppearance } from "@/lib/site-appearance";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const { logoUrl } = await getSiteAppearance();
  return <LoginForm logoUrl={logoUrl} />;
}
