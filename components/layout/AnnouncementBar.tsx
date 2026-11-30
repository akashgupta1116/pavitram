import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  return (
    <div className="bg-earth text-ivory">
      <p className="mx-auto max-w-7xl px-5 py-2.5 text-center text-xs tracking-[0.08em] sm:text-[0.8125rem]">
        {siteConfig.announcement}
      </p>
    </div>
  );
}
