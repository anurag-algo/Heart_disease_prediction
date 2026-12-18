import { AlertTriangle, CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "../common/Button";

export function PredictionResult({ result, onReset }) {
  const positive = result.prediction === 1;

  return (
    <section
      className="mt-8"
      aria-live="polite"
      aria-labelledby="prediction-result-title"
    >
      <div
        className={`rounded-2xl border p-5 sm:p-6 ${
          positive
            ? "border-amber-200 bg-amber-50"
            : "border-teal-200 bg-teal-50"
        }`}
      >
        <div className="flex items-start gap-4">
          <span
            className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${
              positive
                ? "bg-amber-100 text-amber-700"
                : "bg-teal-100 text-teal-700"
            }`}
          >
            {positive ? (
              <AlertTriangle size={24} />
            ) : (
              <CheckCircle2 size={24} />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
              Model output
            </p>
            <h3
              id="prediction-result-title"
              className="mt-1 text-xl font-bold text-slate-900"
            >
              {positive
                ? "Positive model prediction"
                : "Negative model prediction"}
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {positive
                ? "Prediction = 1: Model predicts Heart disease (positive class)."
                : "Prediction = 0: Model predicts No heart disease (negative class)"}
            </p>
            {result.message && (
              <p className="mt-2 text-xs font-semibold text-slate-500">
                Backend message: {result.message}
              </p>
            )}
            <p className="mt-4 border-t border-slate-300/60 pt-4 text-xs leading-5 text-slate-600">
              {result.disclaimer ||
                "Educational ML output only. Not a medical diagnosis."}
            </p>
            <Button variant="secondary" className="mt-5" onClick={onReset}>
              <RotateCcw size={16} aria-hidden="true" />
              Make another prediction
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
