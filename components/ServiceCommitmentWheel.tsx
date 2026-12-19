"use client";

import { useState } from "react";

type Commitment = {
  title: string;
  label: string;
  description: string;
};

const commitments: Commitment[] = [
  {
    title: "5-Year Workmanship Guarantee",
    label: "5-Year Guarantee",
    description:
      "Our workmanship is guaranteed for five years, with clearly defined coverage and support for applicable manufacturer warranties. We stand behind the quality of our installations, giving our customers confidence and peace of mind for years to come.",
  },
  {
    title: "Scheduled After-Service Care",
    label: "Scheduled Care",
    description:
      "One month, six months, and annually for five years. Our commitment doesn't end when the installation is complete. Complimentary scheduled follow-ups help us verify our workmanship, identify developing issues, and ensure our customers continue receiving the quality of service they deserve.",
  },
  {
    title: "Smart Monitoring",
    label: "Smart Monitoring",
    description:
      "Proactive protection, around the clock. Our optional 24/7 monitoring solutions use intelligent sensors and automated alerts to identify leaks, pressure abnormalities, and equipment concerns early. Each monitoring program is customized to the customer's property and requirements, with optional monthly maintenance reporting and ongoing system oversight.",
  },
  {
    title: "Comprehensive Installation Reports",
    label: "Detailed Reports",
    description:
      "Every installation documented. Every detail accounted for. Our comprehensive reports provide clear records of completed work, installed components, system conditions, and maintenance recommendations. Ongoing reporting helps customers and technicians stay informed and prepared for future service.",
  },
  {
    title: "Commercial & Strata Solutions",
    label: "Commercial & Strata",
    description:
      "Better documentation. Better building management. We provide building superintendents, property managers, and strata councils with comprehensive service documentation and executive summaries, helping them understand completed work, communicate with stakeholders, and make informed maintenance decisions.",
  },
  {
    title: "Customer-First Service",
    label: "Customer-First",
    description:
      "Our customers remain our priority before, during, and after every installation. Through clear communication, detailed documentation, proactive follow-ups, and ongoing support, we keep customers informed and involved throughout the entire service relationship.",
  },
];

const segmentPositions = [
  { left: "50%", top: "17%" },
  { left: "78.6%", top: "33.5%" },
  { left: "78.6%", top: "66.5%" },
  { left: "50%", top: "83%" },
  { left: "21.4%", top: "66.5%" },
  { left: "21.4%", top: "33.5%" },
];

export default function ServiceCommitmentWheel() {
  const [selected, setSelected] = useState(0);

  const activeCommitment = commitments[selected];

  function selectCommitment(index: number) {
    setSelected((index + commitments.length) % commitments.length);
  }

  return (
    <section
      aria-labelledby="service-commitment-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 text-center">
        <h2
          id="service-commitment-heading"
          className="text-3xl font-bold text-[#17324D] sm:text-4xl"
        >
          Beyond the Installation
        </h2>

        <p className="mt-3 text-[#526879]">
          Six commitments. One standard of care.
        </p>

        <p className="mt-2 text-sm text-[#526879]">
          Select a segment to discover the ONeill Mechanical difference.
        </p>
      </div>

      <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.85fr]">
        {/* Commitment wheel */}
        <div
          role="group"
          aria-label="Six ONeill Mechanical service commitments"
          className="relative mx-auto aspect-square w-full max-w-[430px] rounded-full border-[6px] border-[#17324D] shadow-xl shadow-slate-900/20"
          style={{
            background:
              "conic-gradient(from -30deg, #17324D 0deg 60deg, #287EAA 60deg 120deg, #28786F 120deg 180deg, #17324D 180deg 240deg, #287EAA 240deg 300deg, #28786F 300deg 360deg)",
          }}
        >
          {/* Segment dividing lines */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                "repeating-conic-gradient(from -30deg, transparent 0deg 59.3deg, #E8EDF1 59.3deg 60deg)",
            }}
            aria-hidden="true"
          />

          {/* Clickable commitment labels */}
          {commitments.map((commitment, index) => (
            <button
              key={commitment.title}
              type="button"
              onClick={() => selectCommitment(index)}
              aria-pressed={selected === index}
              aria-label={commitment.title}
              style={segmentPositions[index]}
              className={`absolute z-10 flex min-h-[16%] w-[27%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl border-2 p-1 text-center text-[10px] font-bold leading-tight text-white shadow-sm transition-colors duration-200 sm:text-xs ${
                selected === index
                  ? "border-white/70 bg-white/20"
                  : "border-transparent bg-transparent hover:bg-white/15"
              } focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300`}
            >
              {commitment.label}
            </button>
          ))}

          {/* Center circle */}
          <div
            className="pointer-events-none absolute inset-[34%] z-20 flex flex-col items-center justify-center rounded-full border-[5px] border-[#17324D] bg-[#F4F8FB] text-center shadow-lg"
            aria-hidden="true"
          >
            <span className="text-[10px] font-extrabold leading-tight text-[#17324D] sm:text-sm">
              BEYOND
              <br />
              INSTALLATION
            </span>
          </div>
        </div>

        {/* Commitment information panel */}
        <div
          className="rounded-2xl border border-[#AABAC6] bg-white/90 p-6 shadow-xl shadow-slate-900/10 backdrop-blur-[2px] sm:p-8"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#2F7FAF]">
            {String(selected + 1).padStart(2, "0")} / 06
          </p>

          <h3 className="mt-3 text-2xl font-bold leading-tight text-[#17324D]">
            {activeCommitment.title}
          </h3>

          <p className="mt-5 leading-7 text-[#405363]">
            {activeCommitment.description}
          </p>

          <button
            type="button"
            onClick={() => selectCommitment(selected + 1)}
            className="mt-8 inline-flex items-center rounded-lg bg-[#17324D] px-5 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#245577] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3282B8] focus-visible:ring-offset-2"
          >
            Explore Next
            <span className="ml-2" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
