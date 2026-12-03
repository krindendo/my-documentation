"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const SITE_SECTIONS = [
  { value: "docs", label: "Docs" },
  { value: "guides", label: "Guides" },
  { value: "algorithms", label: "Algorithms" },
] as const;

export type SiteSection = (typeof SITE_SECTIONS)[number]["value"];

export function sectionFromPathname(pathname: string): SiteSection {
  const match = SITE_SECTIONS.find(
    ({ value }) =>
      pathname === `/${value}` || pathname.startsWith(`/${value}/`)
  );
  return match?.value ?? "docs";
}

interface SidebarSelectSitePathProps {
  value: SiteSection;
}

const SidebarSelectSitePath = ({ value }: SidebarSelectSitePathProps) => {
  const router = useRouter();
  const [, startTransition] = useTransition();
  // Show the picked section right away while its page loads
  const [selected, setSelected] = useOptimistic(value);

  const onValueChange = (next: string) => {
    startTransition(() => {
      setSelected(next as SiteSection);
      router.push(`/${next}`);
    });
  };

  return (
    <RadioGroup
      className="gap-2"
      onValueChange={onValueChange}
      value={selected}
    >
      {SITE_SECTIONS.map((section) => (
        <div key={section.value} className="flex items-center gap-2 py-1">
          <RadioGroupItem
            value={section.value}
            id={`site-section-${section.value}`}
            className="border-gray-400"
          />
          <Label
            className="cursor-pointer"
            htmlFor={`site-section-${section.value}`}
          >
            {section.label}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
};

export { SidebarSelectSitePath };
