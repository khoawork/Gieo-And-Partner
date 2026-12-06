import { NextRequest, NextResponse } from "next/server";
import { userService } from "@/services/user.service";
import { createUserSchema, updateUserSchema } from "@/validators/user.validator";
import { requireAuth } from "@/middlewares/auth.middleware";

export const userController = {
  async list(req: NextRequest) {
    const auth = await requireAuth(req, ["ADMIN", "EDITOR"]);
    if ("response" in auth) return auth.response;

    const users = await userService.listUsers();
    return NextResponse.json({ success: true, data: users });
  },

  async create(req: NextRequest) {
    const auth = await requireAuth(req, ["ADMIN"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = createUserSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const user = await userService.createUser(parsed.data);
      return NextResponse.json({ success: true, data: user }, { status: 201 });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async update(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN"]);
    if ("response" in auth) return auth.response;

    try {
      const body = await req.json();
      const parsed = updateUserSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input" },
          { status: 400 }
        );
      }
      const user = await userService.updateUser(id, parsed.data);
      return NextResponse.json({ success: true, data: user });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },

  async remove(req: NextRequest, id: string) {
    const auth = await requireAuth(req, ["ADMIN"]);
    if ("response" in auth) return auth.response;

    try {
      await userService.deleteUser(id);
      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json(
        { success: false, error: (error as Error).message },
        { status: 400 }
      );
    }
  },
};
