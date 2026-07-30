import { Check } from "lucide-react";

const steps = [
  "Data Diri",
  "Alamat",
  "Pendidikan",
  "Orang Tua",
  "Konfirmasi",
];

export function ApplicationFormStepper({
  currentStep,
}: {
  currentStep: number;
}) {
  return (
    <ol
      className="grid grid-cols-5"
      aria-label="Tahapan formulir pendaftaran"
    >
      {steps.map((label, index) => {
        const step = index + 1;
        const completed = step < currentStep;
        const active = step === currentStep;
        return (
          <li className="relative" key={label}>
            {step < steps.length && (
              <span
                aria-hidden
                className={`absolute left-[calc(50%+18px)] right-[calc(-50%+18px)] top-4 h-0.5 ${
                  completed ? "bg-blue-600" : "bg-slate-200"
                }`}
              />
            )}
            <div className="relative flex flex-col items-center text-center">
              <span
                className={`grid size-8 place-items-center rounded-full border-2 text-[10px] font-black transition-colors ${
                  completed
                    ? "border-blue-600 bg-blue-600 text-white"
                    : active
                      ? "border-blue-600 bg-white text-blue-700 shadow-[0_0_0_4px_rgba(37,99,235,0.1)]"
                      : "border-slate-200 bg-white text-slate-400"
                }`}
              >
                {completed ? <Check className="size-3.5" /> : step}
              </span>
              <span
                className={`mt-2 text-[9px] font-bold leading-3 sm:text-[11px] sm:leading-4 ${
                  active || completed ? "text-slate-900" : "text-slate-400"
                }`}
              >
                {label}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
