export default function QuestionCard() {
  return (
    <section className="mb-10">
      <div className="bg-[#f1f4ff] border border-[#dde4ff] rounded-[22px] shadow-sm max-w-[720px]">
        <div className="px-8 pt-6 pb-5">

          {/* Question Heading */}
          <div className="flex items-center gap-2 mb-4">
            <div className="h-7 w-7 rounded-full bg-[#e0e7ff] text-[#4f46e5] flex items-center justify-center text-sm font-semibold">
              ?
            </div>
            <p className="text-sm font-semibold text-slate-800">
              Which of the following terms are 'Like Terms'?
            </p>
          </div>

          {/* Option 1 — Incorrect */}
          <div className="mb-3">
            <div className="flex items-center justify-between rounded-lg bg-[#ffe4e4] border border-[#fecaca] px-4 py-3 text-[13px] text-[#b91c1c]">
              <span>3x and 4y</span>
              <span className="text-base leading-none">✕</span>
            </div>
          </div>

          {/* Option 2 */}
          <div className="mb-3">
            <div className="rounded-lg bg-white border border-gemBorder px-4 py-3 text-[13px] text-slate-700">
              5x and 5
            </div>
          </div>

          {/* Option 3 */}
          <div className="mb-3">
            <div className="rounded-lg bg-white border border-gemBorder px-4 py-3 text-[13px] text-slate-700">
              2x and 7x
            </div>
          </div>

          {/* Option 4 */}
          <div>
            <div className="rounded-lg bg-white border border-gemBorder px-4 py-3 text-[13px] text-slate-700">
              x and x<sup>2</sup>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
