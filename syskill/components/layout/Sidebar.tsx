"use client";

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-gemBg text-slate-100">

      {/* Logo Block */}
      <div className="h-24 flex items-center px-6 border-b border-slate-800/70">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-[12px] bg-[#2563eb] flex items-center justify-center">
            <div className="h-5 w-4 rounded-[3px] border border-white/80 relative overflow-hidden">
              <div className="absolute inset-y-0 left-[45%] w-px bg-white/70"></div>
            </div>
          </div>
          <div className="leading-tight">
            <div className="text-[16px] font-semibold">MathMaster</div>
            <div className="text-[11px] text-slate-400 mt-[2px]">Grade 6-8 Syllabus</div>
          </div>
        </div>
      </div>

      {/* Label */}
      <div className="px-6 pt-5 pb-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
        Test Syllabus (Nov 29)
      </div>

      {/* Navigation */}
      <nav className="px-3 flex-1 overflow-y-auto">

        {/* Active CH6 */}
        <a
          href="#"
          className="w-full flex items-center justify-between rounded-2xl bg-[#2563eb] px-4 py-3 mb-2 text-[13px] text-white shadow-[0_16px_45px_rgba(37,99,235,0.75)]"
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 h-6 w-6 rounded-lg bg-[#020617] flex items-center justify-center text-[11px] font-semibold">
              X
            </div>
            <div className="leading-snug">
              <div className="text-[11px] tracking-[0.16em] uppercase text-white/80 mb-[2px]">
                Ch-6
              </div>
              <div className="font-medium">
                Algebraic<br />Expressions
              </div>
            </div>
          </div>
          <span className="text-sm text-white/80">›</span>
        </a>

        {/* CH7 */}
        <a
          href="#"
          className="w-full flex items-center rounded-2xl px-4 py-2 text-[13px] text-slate-300 hover:bg-slate-800/70 transition"
        >
          <div className="mr-3 h-6 w-6 rounded-lg bg-[#111827] flex items-center justify-center text-[16px] pb-[3px]">
            –
          </div>
          <div className="leading-snug">
            Ch-7: Simple Linear<br />Equations
          </div>
        </a>

        {/* CH8 */}
        <a
          href="#"
          className="w-full flex items-center mt-1 rounded-2xl px-4 py-2 text-[13px] text-slate-300 hover:bg-slate-800/70 transition"
        >
          <div className="mr-3 h-6 w-6 rounded-lg bg-[#111827] flex items-center justify-center text-[18px] pb-[6px]">
            ·
          </div>
          <div className="leading-snug">
            Ch-8: Ratio
          </div>
        </a>
      </nav>

      {/* Bottom User */}
      <div className="mt-auto px-4 pb-4 pt-2">
        <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#020617]/80">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-[#f97373] flex items-center justify-center text-[11px] font-semibold">
              KV
            </div>
            <div className="text-xs">
              <div className="font-medium">Student View</div>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                Online
              </div>
            </div>
          </div>
        </div>
      </div>

    </aside>
  );
}
