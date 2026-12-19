"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import PageIdentifier from "../../../components/PageIdentifier";
import ServiceCommitmentWheel from "../../../components/ServiceCommitmentWheel";

const concerns = [
  { label: "A leak or water damage", heading: "Water where it shouldn't be?", detail: "Note where you first noticed water, whether it is ongoing, and whether a shutoff is accessible. A technician can assess visible connections, valves and surrounding plumbing before recommending repairs.", tip: "If water is actively escaping, shut off the affected supply if it is safe to do so. For electrical hazards, stay clear and seek emergency assistance." },
  { label: "Low or changing pressure", heading: "Weak or inconsistent water flow?", detail: "Tell us whether the issue affects one fixture or the entire property, and whether it started suddenly. Valves, restrictions and pressure regulation may need investigation.", tip: "Check whether the issue is isolated to one fixture. Avoid adjusting pressure-regulating equipment without a proper assessment." },
  { label: "A toilet or fixture issue", heading: "A fixture isn't working properly?", detail: "Running toilets, dripping faucets and unreliable shutoffs can involve worn internal components or faulty connections. Describe the symptom and any previous repairs.", tip: "If a fixture is leaking, use its local shutoff only if it operates safely and without force." },
  { label: "A recurring problem", heading: "The same issue keeps returning?", detail: "A repeated repair may indicate an underlying pressure, wear, installation or system condition. Tell us what has already been repaired and when the problem returned.", tip: "Photographs and past service records can help us understand the history before a visit." },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2F7FAF]">{children}</p>;
}

export default function PlumbingPage() {
  const [selectedConcern, setSelectedConcern] = useState(0);
  const concern = concerns[selectedConcern];

  return (
    <main className="bg-[#E8EDF1] text-[#17324D]">
      <div className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-top opacity-[0.30]" style={{ backgroundImage: "url('/images/OM-technical-background.png')" }} aria-hidden="true" />

        {/* Hero */}
        <section className="relative">
          <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 lg:pb-12">
            <PageIdentifier current="Plumbing" parent={{ label: "Services", href: "/services" }} />
            <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-0">
              <div className="relative z-20 rounded-2xl border border-[#AABAC6] bg-white/95 p-7 shadow-xl sm:p-10 lg:-mr-10">
                <SectionLabel>Residential · Commercial · Strata</SectionLabel>
                <h1 className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl">Plumbing that's built to be serviced.</h1>
                <p className="mt-5 text-lg leading-8 text-[#374B5C]">Whether you're planning an installation, dealing with a repair or arranging a service call, the details matter. We look at how your plumbing works today and how it can be maintained tomorrow.</p>
                <div className="mt-7 flex flex-wrap gap-2" aria-label="Explore plumbing services">
                  {[["Installations", "installations"], ["Repairs", "repairs"], ["Service Calls", "service-calls"], ["Commercial & Strata", "commercial-strata"]].map(([label, id]) => (
                    <a key={id} href={`#${id}`} className="rounded-full border border-[#B3C6D3] bg-[#EDF4F8] px-3 py-2 text-sm font-semibold text-[#17324D] transition hover:bg-[#D8E9F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3282B8]">{label}</a>
                  ))}
                </div>
                <Link href="/contact#request-service" className="mt-7 inline-flex rounded-lg bg-[#17324D] px-6 py-3 font-semibold text-white transition hover:bg-[#245577] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3282B8]">Request Plumbing Service →</Link>
              </div>
              <div className="relative z-10 min-h-[340px] overflow-hidden rounded-2xl border border-[#AABAC6] shadow-xl lg:ml-[-20px] lg:min-h-[510px] lg:translate-y-10">
                <Image src="/images/services/plumbing-service.png" alt="Plumbing work on domestic water-supply piping beneath a sink" fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Installations */}
        <section id="installations" className="scroll-mt-28 pb-16 pt-6 sm:pb-20 sm:pt-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-3xl"><SectionLabel>01 / Installations</SectionLabel><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Built for reliability. Planned for access.</h2><p className="mt-5 text-lg leading-8 text-[#374B5C]">A well-planned installation does more than deliver water. It considers the existing system, the right materials, sensible pipe routing, accessible shutoffs and the people who will eventually need to maintain it.</p></div>
            <div className="mt-9 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
              <div className="relative min-h-[350px] overflow-hidden rounded-2xl border border-[#AABAC6] shadow-lg sm:min-h-[450px]"><Image src="/images/plumbing/water-supply-piping.png" alt="Illustration of supported copper and PEX water-supply piping in exposed framing" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" /><span className="absolute bottom-4 left-4 rounded-lg bg-[#17324D]/90 px-4 py-2 text-sm font-semibold text-white">Planning · Materials · Accessibility</span></div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  ["01", "Understand the existing system", "Review supply requirements, available isolation points and the conditions the new work must connect to."],
                  ["02", "Install with service in mind", "Consider pipe support, protection, valve access and practical routing before closing walls or ceilings."],
                  ["03", "Test before handover", "Check connections and operation, address deficiencies and explain important shutoffs and service considerations."],
                ].map(([num, title, text]) => <div key={num} className="rounded-2xl border border-[#C1CFD8] bg-white/90 p-5 shadow-sm"><span className="text-sm font-extrabold text-[#2F7FAF]">{num}</span><h3 className="mt-2 text-lg font-bold">{title}</h3><p className="mt-2 leading-7 text-[#405363]">{text}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        {/* Repairs */}
        <section id="repairs" className="scroll-mt-28 bg-white/65 py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="order-2 lg:order-1"><SectionLabel>02 / Repairs</SectionLabel><h2 className="mt-3 text-3xl font-bold sm:text-4xl">Fix the cause, not just the symptom.</h2><p className="mt-5 leading-8 text-[#374B5C]">A leaking connection, unreliable valve or recurring plumbing fault deserves more than a guess. We assess the visible problem, consider contributing conditions and explain practical repair options before proceeding.</p><div className="mt-7 space-y-4">{[["Investigate", "Identify the symptom, affected components and relevant system conditions."], ["Recommend", "Explain whether a targeted repair or replacement is the sensible option."], ["Repair & verify", "Complete the agreed work and check the affected system's operation."]].map(([title, text], i) => <div key={title} className="flex gap-4 rounded-xl border border-[#C1CFD8] bg-white p-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17324D] font-bold text-white">{i + 1}</span><div><h3 className="font-bold">{title}</h3><p className="mt-1 leading-7 text-[#405363]">{text}</p></div></div>)}</div></div>
            <div className="relative order-1 min-h-[370px] overflow-hidden rounded-2xl border border-[#AABAC6] shadow-lg sm:min-h-[520px] lg:order-2"><Image src="/images/plumbing/plumbing-repairs-troubleshooting-v2.png" alt="Technician examining a copper water-supply connection" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div>
          </div>
        </section>

        {/* Service calls */}
        <section id="service-calls" className="scroll-mt-28 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6"><div className="max-w-3xl"><SectionLabel>03 / Service Calls</SectionLabel><h2 className="mt-3 text-3xl font-bold sm:text-4xl">You describe the problem. We help find the next step.</h2><p className="mt-5 leading-8 text-[#374B5C]">You don't need to know the technical name of a failed part before requesting help. Select what you're experiencing to see what information is useful for a plumbing service call.</p></div>
            <div className="mt-9 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="grid gap-3" aria-label="Select a plumbing concern">{concerns.map((item, i) => <button type="button" key={item.label} onClick={() => setSelectedConcern(i)} aria-pressed={selectedConcern === i} className={`rounded-xl border px-5 py-4 text-left font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3282B8] ${selectedConcern === i ? "border-[#17324D] bg-[#17324D] text-white shadow-md" : "border-[#B7C8D3] bg-white/90 text-[#17324D] hover:bg-[#E2EFF6]"}`}>{item.label}<span aria-hidden="true" className="float-right">→</span></button>)}</div>
              <div className="rounded-2xl border border-[#B7C8D3] bg-white/95 p-7 shadow-lg sm:p-9" aria-live="polite"><span className="text-xs font-bold uppercase tracking-[0.15em] text-[#2F7FAF]">What to tell us</span><h3 className="mt-3 text-2xl font-bold">{concern.heading}</h3><p className="mt-4 leading-8 text-[#374B5C]">{concern.detail}</p><div className="mt-6 rounded-xl bg-[#EDF4F8] p-4 text-sm leading-7 text-[#405363]"><strong className="text-[#17324D]">Before your appointment:</strong> {concern.tip}</div><Link href="/contact#request-service" className="mt-6 inline-flex rounded-lg bg-[#17324D] px-5 py-3 font-semibold text-white hover:bg-[#245577]">Request a Service Call →</Link></div>
            </div>
          </div>
        </section>

        {/* Commercial and strata */}
        <section id="commercial-strata" className="scroll-mt-28 bg-[#142D44] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8DD0F0]">04 / Commercial & Strata</p><h2 className="mt-3 max-w-4xl text-3xl font-bold sm:text-4xl">Plumbing support for buildings, managers and strata councils.</h2><p className="mt-5 max-w-3xl text-lg leading-8 text-[#D5E4ED]">When plumbing affects tenants, shared systems or building operations, communication and documentation matter as much as the repair itself. We work with property contacts to clarify access, scope and next steps.</p>
            <div className="mt-9 grid gap-8 lg:grid-cols-2"><div className="relative min-h-[350px] overflow-hidden rounded-2xl border border-white/20 shadow-xl sm:min-h-[450px]"><Image src="/images/plumbing/commercial-strata-plumbing.png" alt="Illustrative commercial domestic water-supply piping, isolation valves and pressure gauge in a building service room" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" /></div><div className="grid gap-4">{[
              ["Commercial plumbing", "Repairs, installations and troubleshooting for occupied commercial properties, with attention to building access and service interruptions."],
              ["Strata & property management", "Shared piping concerns, unit-to-unit coordination, common-area work and clear updates for managers and councils."],
              ["Insurance-related plumbing work", "Observed-condition notes, photographs, repair quotations and completion documentation for plumbing-related damage or claim files, where included in the agreed scope."],
            ].map(([title, text]) => <div key={title} className="rounded-xl border border-white/20 bg-white/10 p-5"><h3 className="text-xl font-bold">{title}</h3><p className="mt-2 leading-7 text-[#D5E4ED]">{text}</p></div>)}</div></div>
            <div className="mt-8 flex flex-col gap-5 rounded-xl border border-[#75A8C4]/50 bg-[#204560] p-6 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="text-xl font-bold">Clear findings. Documented repairs. Better coordination.</h3><p className="mt-2 text-sm leading-6 text-[#D5E4ED]">Plumbing documentation supports communication; insurance coverage decisions remain with the insurer.</p></div><Link href="/contact#request-service" className="inline-flex shrink-0 justify-center rounded-lg bg-white px-5 py-3 font-semibold text-[#17324D] hover:bg-[#E7F1F7]">Discuss Building Plumbing →</Link></div>
          </div>
        </section>

        {/* Preserve the approved wheel */}
        <section id="beyond-installation" className="scroll-mt-28 bg-white/70"><ServiceCommitmentWheel /></section>

        {/* Final CTA */}
        <section className="bg-[#E8EDF1] px-4 py-16 sm:px-6 sm:py-20"><div className="mx-auto max-w-5xl rounded-2xl bg-[#17324D] px-6 py-12 text-center text-white shadow-xl sm:px-12"><h2 className="text-3xl font-bold sm:text-4xl">Let's get your plumbing working as it should.</h2><p className="mx-auto mt-4 max-w-2xl leading-8 text-[#D7E6EF]">Tell us whether you need an installation, repair, service call or commercial and strata support. We'll review the request and follow up about the next step.</p><Link href="/contact#request-service" className="mt-7 inline-flex rounded-lg bg-white px-6 py-3 font-bold text-[#17324D] hover:bg-[#E7F1F7]">Request Plumbing Service →</Link></div></section>
      </div>
    </main>
  );
}
