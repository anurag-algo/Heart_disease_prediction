import { HeartPulse } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-slate-200 pb-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-sky-700 text-white">
                <HeartPulse size={19} aria-hidden="true" />
              </span>
              <span className="font-bold text-slate-900">HeartCare AI</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
              An educational machine learning demonstration for exploring
              heart-related health measurements.
            </p>
          </div>
          <nav
            className="flex gap-6 text-sm font-semibold text-slate-600"
            aria-label="Footer navigation"
          >
            <a href="#home" className="hover:text-sky-700">
              Home
            </a>
            <a href="#prediction" className="hover:text-sky-700">
              Prediction
            </a>
            <a href="#about" className="hover:text-sky-700">
              About
            </a>
          </nav>
        </div>
        <p className="mt-6 text-xs leading-5 text-slate-500">
          <strong className="text-slate-700">Medical disclaimer:</strong> This
          application is intended for educational and demonstration purposes
          only. Its machine learning predictions are not medical advice,
          diagnosis, or a substitute for consultation with a qualified
          healthcare professional. Do not use this application to make medical
          decisions.
        </p>
        <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 HeartCare AI. All rights reserved.</p>
          <p>
            Designed and developed by{" "}
            <a
              href="https://www.linkedin.com/in/anurag-prajapati--"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-sky-700 hover:text-sky-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              Anurag Prajapati
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
