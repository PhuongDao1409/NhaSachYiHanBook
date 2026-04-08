import { auth } from "./auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default async function middleware(request: NextRequest) {
  const session = await auth();
  const isLoggedIn = !!session;
  const { nextUrl } = request;

  // Kiểm tra nếu người dùng cố vào trang admin
  if (nextUrl.pathname.startsWith("/admin")) {
    if (!isLoggedIn) {
      // Nếu chưa đăng nhập, chuyển hướng sang đăng nhập
      return NextResponse.redirect(new URL("/dang-nhap", nextUrl));
    }
  }

  return NextResponse.next();
}

// Giữ nguyên config để chỉ đứng gác ở trang admin
export const config = {
  matcher: ["/admin/:path*"],
};