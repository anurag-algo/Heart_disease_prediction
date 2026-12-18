import { ArrowRight, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "../common/Button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-[linear-gradient(135deg,#f8fbfd_0%,#edf7fb_100%)]"
    >
      <div className="mx-auto grid min-h-150 max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white px-3 py-2 text-xs font-bold text-sky-800 shadow-sm">
            <Sparkles size={14} aria-hidden="true" />
            Educational machine learning tool
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Understand Your Heart Health with{" "}
            <span className="text-sky-700">Machine Learning</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Explore an educational machine learning demonstration that analyzes
            selected health-related measurements and returns a model prediction.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#prediction">
              <Button className="w-full sm:w-auto">
                Start Prediction <ArrowRight size={17} aria-hidden="true" />
              </Button>
            </a>
            <a href="#about">
              <Button variant="secondary" className="w-full sm:w-auto">
                Learn More
              </Button>
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
            <ShieldCheck
              size={18}
              className="text-teal-700"
              aria-hidden="true"
            />
            Educational output only. Not a clinical diagnosis.
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -left-5 top-16 size-24 rounded-full bg-teal-100/70 blur-2xl" />
          <div className="absolute -right-4 bottom-10 size-32 rounded-full bg-sky-200/60 blur-3xl" />
          <div className="relative rounded-4xl border border-white/80 bg-white p-5 shadow-[0_24px_70px_-30px_rgba(15,76,129,0.35)] sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                  Health overview
                </p>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  Prediction workspace
                </p>
              </div>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                <HeartPulse size={25} aria-hidden="true" />
              </span>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                ["11", "Input fields"],
                ["KNN", "Model type"],
                ["API", "FastAPI"],
                ["ML", "Scikit-learn"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4"
                >
                  <p className="text-xl font-bold text-slate-900">{value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-sky-700 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-sky-100">
                    Educational model
                  </p>
                  <p className="mt-1 text-sm font-bold">
                    Ready for sample inputs
                  </p>
                </div>
                <div
                  className="size-3 rounded-full bg-teal-300 ring-4 ring-sky-600"
                  aria-label="Ready"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
