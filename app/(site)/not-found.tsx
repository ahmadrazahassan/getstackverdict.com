import { NotFoundContent } from "@/components/site/not-found-content";

/** 404 for public pages (notFound() and unknown slugs). The (site) layout already provides the header and footer. */
export default function SiteNotFound() {
  return <NotFoundContent />;
}
