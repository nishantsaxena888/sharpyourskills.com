"use client";

import MobileTopBar from "@/components/layout/MobileTopBar";
import Sidebar from "@/components/layout/Sidebar";
import ChapterHeader from "@/components/common/ChapterHeader";
import PageTitle from "@/components/common/PageTitle";
import VisualizerCard from "@/components/widgets/VisualizerCard";
import QuestionCard from "@/components/widgets/QuestionCard";

export default function MainPage() {
  return (
    <div className="bg-[#f6f9ff] text-slate-900 min-h-screen flex">

      {/* FIXED SIDEBAR – LEFT */}
      <Sidebar />

      {/* MAIN AREA – CENTERED */}
      <div className="flex-1 flex justify-center">
        <main className="w-full max-w-[980px] px-4 sm:px-8 lg:px-16 py-6 lg:py-10">

          {/* MOBILE TOP BAR */}
          <MobileTopBar />

          {/* Gemini label */}
          <div className="hidden lg:block mb-4">
            <span className="text-[15px] font-semibold tracking-tight">Gemini</span>
          </div>

          {/* Chapter Header */}
          <ChapterHeader />

          {/* Page Title */}
          <PageTitle
            title="Algebraic Expressions"
            subtitle="Variables are just placeholders for numbers."
          />

          {/* Intro text */}
          <section className="mb-8">
            <p className="text-[13px] leading-relaxed text-slate-600 max-w-2xl mb-2">
              An algebraic expression is made up of <span className="font-semibold">terms</span>.
            </p>
            <p className="text-[13px] leading-relaxed text-slate-600 max-w-2xl">
              In math, we call this <span className="font-semibold">"Combining Like Terms".</span>
            </p>
          </section>

          {/* Visualizer Card */}
          <VisualizerCard />

          {/* Question Card */}
          <QuestionCard />

          {/* Footer */}
          <footer className="pb-6 text-center text-[11px] text-slate-400">
            © 2025 OpenTextbook. Interactive Learning Module.
          </footer>

        </main>
      </div>

    </div>
  );
}
