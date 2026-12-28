import Link from "next/link";
import { Fault } from "@/components/blackstone/Marks";
import { Mark } from "@/components/brand/Mark";
import { Emblem } from "./Emblem";
import type { Company } from "@/content/companies";

export function CompanyLogo({ company, className }: { company: Company; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center bg-(--deep) text-white ${className ?? ""}`}>
      {company.logo === "arcyn" ? <Mark className="size-[56%]" /> : company.logo === "blackstone" ? <Fault className="size-[54%]" /> : <Emblem className="size-1/2" />}
    </span>
  );
}

/** One company in the list. Every company uses this, so the section grows without a new design. */
export function CompanyEntry({ company }: { company: Company }) {
  return (
    <li className="border-t border-(--deep)">
      <Link href={`/companies/${company.slug}`} className="group grid gap-x-10 gap-y-6 py-9 md:grid-cols-[9rem_1fr] md:py-12 lg:grid-cols-[13rem_1fr_16rem]">
        <CompanyLogo company={company} className="size-24 md:size-36 lg:size-52" />
        <span className="block">
          <span className="block text-[clamp(1.9rem,4vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.03em] decoration-2 underline-offset-[0.16em] group-hover:underline">{company.name}</span>
          <span className="mt-4 block max-w-[52ch] text-lg text-(--soft)">{company.summary}</span>
          <span className="mt-6 inline-block font-medium text-(--sign)">Read the company profile</span>
        </span>
        <span className="block text-(--soft) max-lg:md:col-start-2"><span className="block font-medium text-(--deep)">{company.relation}</span>{company.field}</span>
      </Link>
    </li>
  );
}
