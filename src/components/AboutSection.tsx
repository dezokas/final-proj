import React from "react";
import Image from "next/image";
import { aboutContent, HighlightItem } from "@/config/site";
import { AboutEditableContent } from "@/lib/site-content";
import { Icon } from "@/components/Icon";

const accentBadgeMap: Record<HighlightItem["accent"], string> = {
  violet: "bg-light-primary text-light-on-primary",
  lime: "bg-light-secondary-container text-light-on-secondary-container",
  magenta: "bg-light-tertiary text-light-on-tertiary",
};

interface AboutSectionProps {
  content?: AboutEditableContent;
}

export function AboutSection({ content }: AboutSectionProps) {
  const data: AboutEditableContent = content || aboutContent;

  return (
    <section
      id="tentang"
      className="scroll-mt-20 py-12 md:py-section-lg bg-light-surface-container-low relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-12 right-0 w-32 h-64 rounded-l-full bg-light-surface-container-high pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 relative order-2 lg:order-1">
          <div
            aria-hidden="true"
            className="absolute -top-4 -left-4 md:-top-5 md:-left-5 w-20 h-20 md:w-28 md:h-28 rounded-full bg-brand-amber"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -right-4 md:-bottom-5 md:-right-5 w-16 h-16 md:w-24 md:h-24 rounded-xl rotate-12 bg-brand-violet"
          />
          <div className="relative rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <Image
              src={data.imagePath || aboutContent.imagePath}
              alt={data.imageAlt || aboutContent.imageAlt}
              width={900}
              height={800}
              unoptimized={!(data.imagePath || aboutContent.imagePath).startsWith("/images/")}
              className="w-full h-64 sm:h-80 lg:h-[400px] object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-5 md:gap-6 order-1 lg:order-2">
          <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-light-primary text-light-on-primary">
            <span className="font-label text-label-md">{data.badge}</span>
          </div>

          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            {data.title}
          </h2>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            {data.description}
          </p>

          <div className="flex flex-col gap-4 pt-1 md:pt-2">
            {(data.highlights || aboutContent.highlights).map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="flex items-start gap-4 p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant"
              >
                <div
                  className={`w-11 h-11 md:w-12 md:h-12 rounded-lg flex items-center justify-center shrink-0 ${
                    accentBadgeMap[item.accent] || accentBadgeMap.violet
                  }`}
                >
                  <Icon name={item.icon || "verified"} className="w-6 h-6" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
