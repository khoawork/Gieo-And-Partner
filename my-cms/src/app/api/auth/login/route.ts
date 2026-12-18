import { NextRequest, NextResponse } from "next/server";
import { InvalidCredentialsError, userService } from "@/services/user.service";
import { loginSchema } from "@/validators/user.validator";
import { AUTH_COOKIE_NAME } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body: unknown = await req.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: body === null ? "Yêu cầu đăng nhập không hợp lệ." : parsed.error.issues[0].message,
      },
      { status: 400 }
    );
  }

  try {
    const { user, token } = await userService.authenticate(
      parsed.data.email,
      parsed.data.password
    );

    const res = NextResponse.json({ success: true, data: user });
    res.cookies.set(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return NextResponse.json(
        { success: false, error: "Email hoặc mật khẩu không đúng." },
        { status: 401 }
      );
    }

    console.error("CMS login failed", error);
    return NextResponse.json(
      { success: false, error: "Hệ thống đăng nhập tạm thời không khả dụng. Vui lòng thử lại sau." },
      { status: 503 }
    );
  }
}
