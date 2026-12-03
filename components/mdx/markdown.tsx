import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/cn";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function textOf(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(textOf).join("");
  return "";
}

const components = {
  h2: (props: React.ComponentProps<"h2">) => <h2 id={slugify(textOf(props.children))} className="scroll-mt-28" {...props} />,
  h3: (props: React.ComponentProps<"h3">) => <h3 id={slugify(textOf(props.children))} className="scroll-mt-28" {...props} />,
  // External links open in a new tab; internal links stay in the site for crawl depth
  a: ({ href = "", ...props }: React.ComponentProps<"a">) =>
    /^https?:\/\//.test(href) ? <a href={href} target="_blank" rel="noopener nofollow" {...props} /> : <a href={href} {...props} />,
  table: (props: React.ComponentProps<"table">) => (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table {...props} />
    </div>
  ),
};

/** Renders trusted editorial markdown (no JS expressions; whitelisted components only). */
export function Markdown({ source, className }: { source: string; className?: string }) {
  return (
    <div className={cn("prose-review", className)}>
      <MDXRemote source={source} components={components} options={{ blockJS: true, mdxOptions: { remarkPlugins: [remarkGfm], format: "md" } }} />
    </div>
  );
}

/** Extract H2 headings from markdown for a table of contents. */
export function headingsOf(md: string): { id: string; label: string }[] {
  return md
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => l.replace(/^##\s+/, "").trim())
    .map((label) => ({ id: slugify(label), label }));
}
