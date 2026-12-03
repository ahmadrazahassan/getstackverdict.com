import { ClipboardText, UserCircle } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";

/**
 * Author byline. Real author profiles (name, title, credentials, photo) get added in
 * lib/data/authors.ts before launch; until then we credit the editorial team honestly.
 */
export function Byline({ updated, method }: { updated: string; method?: "research" | "guided_demo" | "hands_on" }) {
  const methodLabel = method === "hands_on" ? "Hands-on testing" : method === "guided_demo" ? "Guided vendor demo" : "Research-based review";
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <p className="font-ui text-[13px] text-ink-600">
        Updated <time dateTime={updated}>{formatDate(updated)}</time>
      </p>
      <div className="flex items-center gap-2.5">
        <UserCircle size={30} weight="light" className="text-ink-400" aria-hidden />
        <div className="leading-tight">
          <p className="font-ui text-[13px] text-ink-600">
            Written and reviewed by <span className="font-semibold text-blue-500">{site.editorialTeam}</span>
          </p>
          <p className="font-ui text-[12px] text-ink-500">Software research &amp; editorial</p>
        </div>
      </div>
      {method ? (
        <p className="inline-flex items-center gap-1.5 font-ui text-[13px] text-ink-600">
          <ClipboardText size={16} className="text-ink-500" aria-hidden /> {methodLabel}
        </p>
      ) : null}
    </div>
  );
}
