import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 text-center">
      <div className="font-display text-7xl font-bold text-[#1240FF]">404</div>
      <h1 className="mt-4 font-display text-2xl font-bold text-[#050C19]">
        Không tìm thấy trang / Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        Trang bạn tìm kiếm có thể đã được chuyển hoặc không còn tồn tại. Hãy quay lại trang chủ để tiếp tục khám phá.
      </p>
      <div className="mt-8 flex gap-4">
        <Link
          href="/"
          className="rounded-full bg-[#1240FF] px-6 py-3 text-sm font-semibold text-white hover:bg-[#071D42]"
        >
          Trang chủ / Home
        </Link>
        <Link
          href="/search"
          className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#050C19] hover:bg-slate-50"
        >
          Tìm kiếm / Search
        </Link>
      </div>
    </div>
  );
}
