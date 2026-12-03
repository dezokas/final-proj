import React from "react";
import { servicesContent, ServiceItem } from "@/config/site";
import { Icon } from "@/components/Icon";

const badgeBgMap: Record<ServiceItem["accent"], string> = {
  violet: "bg-light-primary text-light-on-primary",
  lime: "bg-light-secondary-container text-light-on-secondary-container",
  magenta: "bg-light-tertiary text-light-on-tertiary",
};

const shapeMap: Record<ServiceItem["iconShape"], string> = {
  circle: "rounded-full",
  "tilt-right": "rounded-xl rotate-6",
  "tilt-left": "rounded-xl -rotate-6",
};

const subtitleColorMap: Record<ServiceItem["subtitleColor"], string> = {
  primary: "text-light-primary",
  secondary: "text-light-secondary",
  tertiary: "text-light-tertiary",
};

interface ServicesSectionProps {
  items?: ServiceItem[];
  badge?: string;
  title?: string;
  description?: string;
}

export function ServicesSection({
  items = servicesContent.items,
  badge = servicesContent.badge,
  title = servicesContent.title,
  description = servicesContent.description,
}: ServicesSectionProps) {
  return (
    <section
      id="layanan"
      className="scroll-mt-20 py-12 md:py-section-lg bg-light-surface relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden md:block absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-light-secondary-container opacity-40 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-16 left-8 w-16 h-16 rotate-45 rounded-lg bg-brand-magenta opacity-20 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-page-margin sm:px-8 relative z-10 flex flex-col gap-8 md:gap-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-light-tertiary text-light-on-tertiary">
              <span className="font-label text-label-md">{badge}</span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              {title}
            </h2>
          </div>

          <p className="font-body text-body-md text-light-on-surface-variant max-w-md min-w-0 text-pretty">
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {items.map((service) => (
            <article
              key={service.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4 h-full transition-transform duration-state-change ease-state-change hover:-translate-y-1"
            >
              <header className="flex flex-col gap-3">
                <div
                  className={`w-12 h-12 flex items-center justify-center shrink-0 ${
                    shapeMap[service.iconShape]
                  } ${badgeBgMap[service.accent]}`}
                >
                  <Icon name={service.icon} className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    {service.title}
                  </h3>
                  <p
                    className={`font-body text-body-sm ${
                      subtitleColorMap[service.subtitleColor]
                    }`}
                  >
                    {service.subtitle}
                  </p>
                </div>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
