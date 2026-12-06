import { userService } from "@/services/user.service";
import { UsersManager } from "@/components/admin/UsersManager";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const users = await userService.listUsers();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#050C19]">
          Users &amp; Roles
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage Admin, Editor, and Author accounts.
        </p>
      </div>
      <UsersManager initialUsers={users} />
    </div>
  );
}
