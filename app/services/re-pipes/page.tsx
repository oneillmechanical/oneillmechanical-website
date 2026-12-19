"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageIdentifier from "../../../components/PageIdentifier";

type MaterialKey = "poly-b" | "pex" | "copper";
const materials: Record<MaterialKey, { name: string; identify: string; overview: string; pros: string[]; cons: string[]; cost: string }> = {
  "poly-b": {
    name: "Poly-B (polybutylene)",
    identify: "Look for PB or PB2110 markings on accessible piping.",
    overview: "Polybutylene was installed in many older water-distribution systems. It is often grey, but colour alone cannot confirm the material. Markings, fittings and installation history help identify it.",
    pros: ["Flexible and relatively inexpensive when originally installed", "Could be routed with fewer rigid connections"],
    cons: ["Aging pipe and fitting history deserve assessment", "Not a recommended material for new replacement systems"],
    cost: "Existing material, not a new-installation price option. Replacement cost depends on the chosen material and scope.",
  },
  pex: {
    name: "PEX (cross-linked polyethylene)",
    identify: "Look for PEX markings; colour alone is not a rating.",
    overview: "Modern flexible water-supply tubing used with approved, compatible fittings. White, red and blue are common colours. Installation requirements depend on the product and system.",
    pros: ["Flexible routing can reduce the number of fittings", "Typically less labour-intensive to route than rigid copper"],
    cons: ["Requires compatible fittings, support and protection", "Must be protected from UV exposure and physical damage"],
    cost: "Generally lower relative installation cost than copper; site access and restoration can outweigh material differences.",
  },
  copper: {
    name: "Copper tubing",
    identify: "Rigid metallic tube with a characteristic copper finish.",
    overview: "A long-established water-supply material. Performance depends on water chemistry, joining methods, installation quality and conditions of service.",
    pros: ["Rigid, familiar material with a long service history", "Well suited to many exposed, accessible applications"],
    cons: ["Generally higher material and labour cost", "Corrosion can occur under certain water and installation conditions"],
    cost: "Generally higher relative installation cost than PEX, with actual project pricing determined by scope and access.",
  },
};
const steps = [
  { icon: "⌕", title: "Assess & map", text: "Review accessible pipe materials, leak history, fixture locations, existing shutoffs and the extent of replacement." },
  { icon: "▤", title: "Plan access & shutoffs", text: "Discuss routing, openings, protection of finishes, coordination and expected water-service interruptions." },
  { icon: "↗", title: "Replace & reconnect", text: "Install the agreed piping and connections with attention to support, isolation and future accessibility." },
  { icon: "✓", title: "Test & document", text: "Verify operation, review the work completed and identify important shutoffs and remaining restoration items." },
];

export default function RePipesPage() {
  const [selected, setSelected] = useState<MaterialKey>("poly-b");
  const material = materials[selected];
  return (
    <main className="bg-[#E8EDF1] text-[#17324D]">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-cover bg-top opacity-20" style={{ backgroundImage: "url('/images/OM-technical-background.png')" }} aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:pb-16">
          <PageIdentifier current="Re-Pipes" parent={{ label: "Services", href: "/services" }} />
          <div className="mt-7 grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <div><p className="text-sm font-extrabold uppercase tracking-[0.15em] text-[#267D83]">Re-Pipes · Mission & Abbotsford</p><h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">Poly-B Replacement & Home Re-Piping</h1><p className="mt-5 text-xl font-semibold text-[#374B5C]">Know what's in your walls. Plan what comes next.</p><p className="mt-4 leading-8 text-[#405363]">Replacing aging water-supply piping requires a clear assessment, practical access planning and an understanding of the existing system. ONeill Mechanical helps homeowners and building managers evaluate replacement options and plan the work.</p><Link href="/contact#request-service" className="mt-7 inline-flex rounded-lg bg-[#146F78] px-6 py-3 font-bold text-white hover:bg-[#105760]">Request a Re-Piping Assessment →</Link></div>
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-[#B2C1CB] shadow-xl sm:min-h-[430px]"><Image src="/images/re-pipes/re-pipes-hero.png" alt="Illustrative comparison of older grey piping and modern white PEX in separate framed-wall installations" fill priority sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /></div>
          </div>
        </div>
      </section>

      <section id="identify" className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6"><p className="text-sm font-extrabold uppercase tracking-widest text-[#267D83]">Material identification</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Is it Poly-B?</h2><p className="mt-4 max-w-3xl leading-8 text-[#405363]">Compare common water-supply materials, their advantages, limitations and relative costs. This guide cannot replace an on-site inspection.</p>
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#B9C8D2] bg-[#F8FAFB] shadow-lg">
          <div className="grid grid-cols-3" role="group" aria-label="Select a pipe material">{(["poly-b", "pex", "copper"] as const).map((key) => <button type="button" key={key} aria-pressed={selected === key} onClick={() => setSelected(key)} className={`border-b border-r border-[#B9C8D2] px-3 py-4 font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#267D83] ${selected === key ? "bg-[#146F78] text-white" : "bg-white text-[#17324D] hover:bg-[#E8F3F4]"}`}>{key === "poly-b" ? "Poly-B" : key === "pex" ? "PEX" : "Copper"}</button>)}</div>
          <div className="p-5 sm:p-7" aria-live="polite"><div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="overflow-hidden rounded-xl border border-[#C6D1D9] bg-white"><div className="relative h-52 sm:h-64"><Image src="/images/re-pipes/pipe-material-comparison.png" alt="Illustrative grey Poly-B, white PEX and copper pipe samples, arranged left to right" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" /></div><p className="px-4 py-3 text-sm leading-6 text-[#405363]">Left: Poly-B · Centre: PEX · Right: Copper. Verify material from markings and inspection, not colour alone.</p></div>
            <div><h3 className="text-2xl font-bold">{material.name}</h3><p className="mt-3 font-semibold text-[#146F78]">{material.identify}</p><p className="mt-3 leading-7 text-[#405363]">{material.overview}</p><p className="mt-4 rounded-lg bg-[#DDEEF0] p-4 text-sm leading-6">Do not cut or disturb piping to identify it. A visible sample may not represent concealed piping elsewhere.</p></div>
          </div><div className="mt-6 grid gap-4 md:grid-cols-2"><div className="rounded-xl border border-[#B8D9CD] bg-white p-5"><h4 className="font-bold text-[#146F78]">Advantages</h4><ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-[#405363]">{material.pros.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="rounded-xl border border-[#D6C8BA] bg-white p-5"><h4 className="font-bold text-[#875B37]">Considerations</h4><ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-[#405363]">{material.cons.map((item) => <li key={item}>{item}</li>)}</ul></div></div><div className="mt-4 rounded-xl bg-[#E0EBF2] p-5"><h4 className="font-bold">Cost perspective</h4><p className="mt-2 leading-7 text-[#405363]">{material.cost} A quotation also depends on the number of fixtures, building layout, wall access and finishing restoration.</p></div></div>
        </div></div></section>

      <section id="options" className="py-16 sm:py-20"><div className="mx-auto max-w-6xl px-4 sm:px-6"><p className="text-sm font-extrabold uppercase tracking-widest text-[#267D83]">Making the decision</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Repair or re-pipe?</h2><p className="mt-4 max-w-3xl leading-8 text-[#405363]">The right recommendation depends on pipe material, overall condition, repair history, accessibility and how much of the system is affected.</p><div className="mt-8 grid gap-6 md:grid-cols-2"><article className="rounded-2xl border border-[#B9D8D1] bg-white/90 p-7 shadow-sm"><h3 className="text-2xl font-bold">✓ An isolated issue</h3><p className="mt-3 leading-8 text-[#405363]">A targeted repair may be appropriate when a fault is limited and the surrounding system is suitable for continued service. The remaining piping and fittings still deserve consideration.</p></article><article className="rounded-2xl border border-[#B7CAD9] bg-[#E0EBF2] p-7 shadow-sm"><h3 className="text-2xl font-bold">↗ Recurring leaks or widespread concerns</h3><p className="mt-3 leading-8 text-[#405363]">When failures recur or broader material concerns are present, planned replacement may be more practical than repeated localized repairs.</p></article></div><p className="mt-6 rounded-lg border-l-4 border-[#267D83] bg-white/80 p-5 leading-7 text-[#405363]">Poly-B does not mean every system will fail or needs immediate replacement. An on-site assessment helps establish appropriate options.</p></div></section>

      <section id="process" className="relative overflow-hidden bg-[#DCE9F0] py-16 sm:py-20"><div className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/OM-technical-background.png')" }} aria-hidden="true" /><div className="relative mx-auto max-w-6xl px-4 sm:px-6"><p className="text-sm font-extrabold uppercase tracking-widest text-[#267D83]">The re-piping process</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">What happens during a re-pipe?</h2><p className="mt-4 max-w-3xl leading-8 text-[#405363]">A clear sequence helps coordinate access, water interruptions, replacement work and testing before handover.</p><div className="relative mt-8 h-64 overflow-hidden rounded-2xl border border-[#B3C7D2] bg-white shadow-sm sm:h-[400px]"><Image src="/images/re-pipes/re-pipe-house-routing.png" alt="Conceptual two-storey home cutaway showing red hot-water and blue cold-water supply routes" fill sizes="(max-width: 1024px) 100vw, 90vw" className="object-contain" /></div><div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{steps.map((step, index) => <article key={step.title} className="rounded-2xl border border-[#B3C7D2] bg-white/95 p-6 shadow-sm"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#146F78] font-bold text-white">{index + 1}</span><span className="mt-4 block text-3xl text-[#146F78]" aria-hidden="true">{step.icon}</span><h3 className="mt-2 text-xl font-bold">{step.title}</h3><p className="mt-3 leading-7 text-[#405363]">{step.text}</p></article>)}</div><p className="mt-7 rounded-xl bg-[#C4E6E2] px-6 py-5 font-semibold">Ask where access is needed, how finishes will be protected and when the water supply will be interrupted.</p></div></section>

      <section id="handover" className="bg-white py-16 sm:py-20"><div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]"><div><p className="text-sm font-extrabold uppercase tracking-widest text-[#267D83]">Closeout & documentation</p><h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">What stays on record.</h2><p className="mt-4 leading-8 text-[#405363]">A re-pipe can leave important connections concealed behind finished surfaces. A clear handover helps owners understand the work and locate service points later.</p><div className="relative mt-6 h-56 overflow-hidden rounded-xl border border-[#C4D1D9] shadow-sm sm:h-72"><Image src="/images/re-pipes/re-pipe-closeout.png" alt="Illustrative re-piping handover folder containing a route drawing, checklist and shutoff photographs" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" /></div><Link href="/services/plumbing#beyond-installation" className="mt-6 inline-flex font-bold text-[#146F78] underline underline-offset-4 hover:text-[#17324D]">Explore Beyond Installation →</Link></div><div className="space-y-4">{[["Materials and routes", "A record of the agreed replacement scope and the new piping installed."], ["Shutoff locations", "Identification of important isolation points and how to access them."], ["Testing and handover", "Review of completed checks, operation and any remaining restoration or follow-up items."]].map(([title, detail], index) => <div key={title} className="flex gap-5 rounded-xl border border-[#C4D1D9] bg-[#F5F9FB] p-5"><span className="text-2xl font-extrabold text-[#267D83]">0{index + 1}</span><div><h3 className="text-lg font-bold">{title}</h3><p className="mt-2 leading-7 text-[#405363]">{detail}</p></div></div>)}</div></div></section>

      <section className="bg-[#17324D] px-4 py-14 text-white sm:px-6"><div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div><h2 className="text-3xl font-extrabold sm:text-4xl">Plan your re-pipe.</h2><p className="mt-3 max-w-xl leading-7 text-[#D8E8F0]">Tell us what piping you have, what concerns you've noticed and where the property is located. We'll review the request and discuss next steps.</p></div><Link href="/contact#request-service" className="inline-flex shrink-0 justify-center rounded-lg bg-[#87DED3] px-6 py-4 font-bold text-[#17324D] hover:bg-white">Request a Re-Piping Assessment →</Link></div></section>
    </main>
  );
}
