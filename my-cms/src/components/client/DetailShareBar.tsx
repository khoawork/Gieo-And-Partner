"use client";

import React, { useState } from "react";
import { Share2, Printer, Check } from "lucide-react";

export function DetailShareBar({ isVi }: { isVi: boolean }) {
  const [copied, setCopied] = useState(false);

  function handleShare() {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="flex items-center gap-2 print:hidden">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#1240FF] hover:text-[#1240FF]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" />
            <span>{isVi ? "Đã sao chép" : "Copied"}</span>
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5" />
            <span>{isVi ? "Chia sẻ" : "Share"}</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-[#1240FF] hover:text-[#1240FF]"
      >
        <Printer className="h-3.5 w-3.5" />
        <span>{isVi ? "In trang" : "Print"}</span>
      </button>
    </div>
  );
}
