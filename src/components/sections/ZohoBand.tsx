"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Eyebrow, Reveal, Section } from "@/components/ui/Reveal";
import { CtaButton } from "@/components/ui/CtaButton";
import { zohoProjects } from "@/data/projects";

const APPS = ["Zoho CRM", "Zoho Books", "Zoho Inventory", "Zoho One", "Zoho Creator", "Deluge scripting"];
const STEPS = ["Map your process", "Configure Zoho", "Migrate your data", "Train your team"];

/** Homepage band that makes the Zoho implementation service impossible to miss. */
export function ZohoBand() {
  return (
    <Section rail="Zoho" info="zoho-implementation" className="border-y border-border/50 bg-card/40">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <Eyebrow>Zoho implementation</Eyebrow>
          <h2 className="max-w-2xl text-4xl sm:text-5xl lg:text-6xl">
            We set up Zoho so your business runs <span className="text-primary">in one place.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Sales, stock, invoicing and reporting in a single Zoho system, configured around how your team works, with your data moved across and your people trained.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {APPS.map((a) => (
              <li key={a} className="rounded-xl border border-border bg-card px-4 py-2 text-sm">{a}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton>Talk to us about Zoho</CtaButton>
            <Link href="/services/zoho-implementation" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-6 py-3 transition hover:bg-muted">
              See Zoho Implementation <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <Image src="/partners/zoho.svg" alt="Zoho" width={160} height={70} className="h-12 w-auto" />
            <ol className="mt-8 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="font-display text-3xl tabular-nums text-primary">0{i + 1}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
              {zohoProjects.length} Zoho One implementations delivered, including Zulal Properties, Azure Riverside and Azura Residences.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
