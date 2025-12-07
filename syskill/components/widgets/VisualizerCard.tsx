export default function VisualizerCard() {
  return (
    <section className="mb-8">
      <div className="bg-white rounded-[22px] border border-gemBorder shadow-sm overflow-hidden">

        {/* Header */}
        <div className="h-12 flex items-center px-8 border-b border-gemBorder bg-[#f7f9ff]">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-600">
            <div className="h-5 w-5 rounded-full bg-blue-50 flex items-center justify-center">
              <div className="flex items-end gap-[2px]">
                <span className="w-[2px] h-[6px] bg-blue-500 rounded-full"></span>
                <span className="w-[2px] h-[9px] bg-blue-500 rounded-full"></span>
                <span className="w-[2px] h-[12px] bg-blue-500 rounded-full"></span>
              </div>
            </div>

            <span className="uppercase tracking-[0.18em] text-[11px]">
              Visualizing Terms
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="px-10 pt-9 pb-8 bg-white">

          {/* Apple / Banana row */}
          <div className="flex items-start justify-center gap-28 mb-8 text-center">

            {/* Apple */}
            <div>
              <div className="text-[56px] mb-3">🍎</div>

              <div className="text-[14px] font-semibold text-slate-800 mb-3">
                Variable 'a' (Apples)
              </div>

              <div className="inline-flex items-center gap-4 px-7 py-2.5 rounded-full bg-[#f3f4fb] shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
                <button className="h-8 w-8 rounded-full bg-white border border-gemBorder flex items-center justify-center text-[18px] leading-none text-slate-500">
                  –
                </button>

                <div className="min-w-[22px] text-[16px] font-semibold text-slate-800">
                  2
                </div>

                <button className="h-8 w-8 rounded-full bg-white border border-gemBorder flex items-center justify-center text-[18px] leading-none text-slate-500">
                  +
                </button>
              </div>
            </div>

            {/* Banana */}
            <div>
              <div className="text-[56px] mb-3">🍌</div>

              <div className="text-[14px] font-semibold text-slate-800 mb-3">
                Variable 'b' (Bananas)
              </div>

              <div className="inline-flex items-center gap-4 px-7 py-2.5 rounded-full bg-[#f3f4fb] shadow-[0_18px_45px_rgba(15,23,42,0.10)]">
                <button className="h-8 w-8 rounded-full bg-white border border-gemBorder flex items-center justify-center text-[18px] leading-none text-slate-500">
                  –
                </button>

                <div className="min-w-[22px] text-[16px] font-semibold text-slate-800">
                  3
                </div>

                <button className="h-8 w-8 rounded-full bg-white border border-gemBorder flex items-center justify-center text-[18px] leading-none text-slate-500">
                  +
                </button>
              </div>
            </div>

          </div>

          {/* Dark expression box */}
          <div>
            <div className="rounded-[18px] bg-[#050b20] px-10 py-7 text-center text-slate-50">
              <div className="text-[11px] tracking-[0.22em] uppercase text-slate-400 mb-3">
                THE ALGEBRAIC EXPRESSION
              </div>

              <div className="text-[30px] font-semibold mb-4">
                <span className="text-[#ff7b66]">2a</span>
                <span className="mx-4 text-slate-200">+</span>
                <span className="text-[#ffd84a]">3b</span>
              </div>

              <p className="text-[11px] text-slate-300 max-w-xl mx-auto">
                Notice: You cannot combine them into "5ab" because they are different fruits (variables)!
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
