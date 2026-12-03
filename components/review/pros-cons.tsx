import { MinusCircle, PlusCircle } from "@/components/icons";
import { cn } from "@/lib/cn";

export function ProsCons({ pros, cons, compact = false, prosTitle = "What we like", consTitle = "Watch out for" }: { pros: string[]; cons: string[]; compact?: boolean; prosTitle?: string; consTitle?: string }) {
  const text = compact ? "text-[13px] leading-5" : "text-[15px] leading-6";
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div>
        <p className={cn("mb-2 font-ui font-semibold text-ink-900", compact ? "text-[14px]" : "text-[16px]")}>{prosTitle}</p>
        <ul className="space-y-2">
          {pros.map((p) => (
            <li key={p} className={cn("flex gap-2 font-ui text-ink-700", text)}>
              <PlusCircle size={compact ? 16 : 18} weight="fill" className="mt-0.5 shrink-0 text-green-700" aria-hidden />
              <span>
                <span className="sr-only">Pro: </span>
                {p}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={cn("mb-2 font-ui font-semibold text-ink-900", compact ? "text-[14px]" : "text-[16px]")}>{consTitle}</p>
        <ul className="space-y-2">
          {cons.map((c) => (
            <li key={c} className={cn("flex gap-2 font-ui text-ink-700", text)}>
              <MinusCircle size={compact ? 16 : 18} weight="fill" className="mt-0.5 shrink-0 text-danger" aria-hidden />
              <span>
                <span className="sr-only">Con: </span>
                {c}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
