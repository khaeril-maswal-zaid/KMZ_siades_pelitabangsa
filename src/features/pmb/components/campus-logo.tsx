import { GraduationCap } from "lucide-react";

type CampusLogoProps = {
  compact?: boolean;
};

export function CampusLogo({ compact = false }: CampusLogoProps) {
  return (
    <div className="flex items-center gap-3" aria-label="Universitas Arunika">
      <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[14px] bg-[#1267e8] text-white shadow-[0_8px_20px_rgba(18,103,232,0.25)]">
        <span className="absolute -right-2 -top-3 size-7 rounded-full bg-cyan-300/50" />
        <GraduationCap className="relative size-5" strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#1267e8]">
            Universitas
          </span>
          <span className="mt-1 block text-[17px] font-bold tracking-[-0.03em] text-slate-950">
            Arunika
          </span>
        </span>
      )}
    </div>
  );
}
