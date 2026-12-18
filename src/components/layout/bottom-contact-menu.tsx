"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Phone, Briefcase, X, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import { siteConfig } from "@/config/site";
import { SERVICE_CATEGORIES } from "@/config/navigation-services";
import { cn } from "@/lib/utils";

const addressLabel = `${siteConfig.address.streetAddress}, ${siteConfig.address.locality}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`;

const contactItems = [
  {
    label: "Phone",
    href: `tel:${siteConfig.phones.english}`,
    icon: Phone,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
  {
    label: "Location",
    href: `https://maps.app.goo.gl/Ft48fUmJwB71CMAk9`,
    icon: MapPin,
  },
] as const;

export function BottomContactMenu() {
const [isServicesOpen, setIsServicesOpen] = useState(false);
const [openCategory, setOpenCategory] = useState<string | null>(null);

return (
  <>
    {/* Bottom Contact Menu */}{" "}
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-blue-800 bg-blue-700 text-white backdrop-blur-xl lg:hidden">
      {" "}
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-3xl grid-cols-4">
        {/* Phone */}
        {(() => {
          const item = contactItems[0];
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.href}
              className="group flex min-h-16 flex-col items-center justify-center gap-1 border-r border-white/25 px-2 py-0 text-white transition-colors hover:bg-blue-800"
              aria-label={item.label}
              title={item.label}
            >
              <Icon className="h-5 w-5 text-white transition-transform duration-200 group-hover:-translate-y-0.5" />

              <span className="whitespace-nowrap font-sans text-[12px] font-normal leading-none tracking-normal">
                {item.label}
              </span>
            </a>
          );
        })()}

        {/* Services */}
        <button
          type="button"
          onClick={() => setIsServicesOpen(true)}
          className="group flex min-h-16 flex-col items-center justify-center gap-1 border-r border-white/25 px-2 py-0 text-white transition-colors hover:bg-blue-800"
          aria-label="View our services"
          title="Services"
        >
          <Briefcase className="h-5 w-5 text-white transition-transform duration-200 group-hover:-translate-y-0.5" />

          <span className="whitespace-nowrap font-sans text-[11px] font-normal leading-none tracking-normal">
            Services
          </span>
        </button>

        {/* Email */}
        {(() => {
          const item = contactItems[1];
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.href}
              className="group flex min-h-16 flex-col items-center justify-center gap-1 border-r border-white/25 px-2 py-0 text-white transition-colors hover:bg-blue-800"
              aria-label={item.label}
              title={item.label}
            >
              <Icon className="h-5 w-5 text-white transition-transform duration-200 group-hover:-translate-y-0.5" />

              <span className="whitespace-nowrap font-sans text-[12px] font-normal leading-none tracking-normal">
                {item.label}
              </span>
            </a>
          );
        })()}

        {/* Location */}
        {(() => {
          const item = contactItems[2];
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex min-h-16 flex-col items-center justify-center gap-1 px-2 py-0 text-white transition-colors hover:bg-blue-800"
              aria-label={`Open ${addressLabel} in maps`}
              title={item.label}
            >
              <Icon className="h-5 w-5 text-white transition-transform duration-200 group-hover:-translate-y-0.5" />

              <span className="whitespace-nowrap font-sans text-[12px] font-normal leading-none tracking-normal">
                {item.label}
              </span>
            </a>
          );
        })()}
      </div>
    </div>
    {/* Services Modal */}
    <AnimatePresence>
      {isServicesOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/70"
            onClick={() => setIsServicesOpen(false)}
          />

          {/* Modal */}
          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: "easeInOut",
            }}
            className="fixed inset-0 z-60 flex items-center justify-center px-4"
          >
            <div className="relative w-full max-w-sm rounded-lg bg-card p-6 shadow-2xl">
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close services"
                onClick={() => setIsServicesOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-muted p-2 text-foreground transition-colors hover:bg-muted/80"
              >
                <X className="h-5 w-5" />
              </button>

              <h2 className="mb-4 pr-10 text-xl font-bold text-foreground">
                Our Services
              </h2>

              <div className="flex max-h-[70vh] flex-col gap-2 overflow-y-auto pr-1">
                {SERVICE_CATEGORIES.map((category) => {
                  const isCatOpen = openCategory === category.category;
                  const isDirectLink = category.items.length === 1;

                  if (isDirectLink) {
                    const directService = category.items[0];
                    return (
                      <Link
                        key={category.category}
                        href={directService.href}
                        onClick={() => setIsServicesOpen(false)}
                        className="flex items-center justify-between rounded-lg bg-muted/40 px-2.5 py-2.5 text-xs font-bold text-secondary transition-colors hover:bg-muted"
                      >
                        <span>{directService.label}</span>
                        <span className="text-[10px] text-muted-foreground">→</span>
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={category.category}
                      className="rounded-lg bg-muted/40 transition-colors overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenCategory((prev) => (prev === category.category ? null : category.category))
                        }
                        className="flex w-full items-center justify-between p-2.5 text-left cursor-pointer"
                        aria-expanded={isCatOpen}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                          {category.category}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-3.5 w-3.5 transition-transform duration-200 text-muted-foreground",
                            isCatOpen && "rotate-180 text-secondary"
                          )}
                        />
                      </button>

                      {isCatOpen && (
                        <div className="flex flex-col gap-1 border-t border-border/40 px-2.5 pb-2 pt-1">
                          {category.items.map((service) => (
                            <a
                              key={service.href}
                              href={service.href}
                              onClick={() => setIsServicesOpen(false)}
                              className="rounded-md px-2 py-1.5 text-sm text-foreground transition-colors duration-200 hover:bg-muted"
                            >
                              {service.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  </>
);
}
