// app/handbook/[id]/page.tsx
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  AlertTriangle,
  Quote,
  Code2,
  Lightbulb,
  XCircle,
  TargetIcon,
} from "lucide-react";
import Image from "next/image";
import { getPages } from "../lib/data";
export async function generateStaticParams() {
  const pages = getPages();

  return pages.map((page) => ({
    slug: page.id,
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pages = getPages();

  const page = pages.find((p) => p.id === slug);

  if (!page) notFound();

  return (
    <main className="min-h-screen bg-white max-w-7xl py-12 rounded-3xl mx-auto text-slate-700">
      {/* ======================================================== */}
      {/* HEADER */}
      {/* ======================================================== */}

      <header className="space-y-6">
        {/* Breadcrumb */}

        <div className="flex items-center gap-3 text-sm">
          {/* ID Badge */}

          <span className="inline-flex items-center rounded-full bg-blue-500 text-white px-4 py-1.5 text-sm font-semibold shadow-sm">
            {page.id}
          </span>

          <span className="text-slate-700">{">"}</span>

          <span className="text-xs tracking-widest font-semibold uppercase text-slate-700">
            {page.category}
          </span>

          <span className="text-slate-700">{">"}</span>

          <span className="text-xs font-semibold tracking-widest uppercase text-slate-700">
            {page.subcategory}
          </span>

          {page.isRepeated && (
            <>
              <span className="text-slate-700">•</span>
              <a
                href={`/${page.isRepeated}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full transition-colors"
                title={`Related / counterpart principle of ${page.isRepeated}`}
              >
                <span>Repeats / Counterpart to</span>
                <span className="font-bold underline">{page.isRepeated}</span>
              </a>
            </>
          )}
        </div>

        {/* Main Title */}

        <h1 className="text-4xl tracking-tight text-slate-900 font-bold leading-none">
          {page.problem}
        </h1>
      </header>

      {/* ======================================================== */}
      {/* PRINCIPLES */}
      {/* ======================================================== */}

      <section className="flex flex-wrap gap-3 mt-4">
        {page.principles.map((item) => (
          <span
            key={item}
            className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-slate-700 text-sm font-medium"
          >
            {item}
          </span>
        ))}
      </section>

      {/* ======================================================== */}
      {/* GOOD / BAD */}
      {/* ======================================================== */}

      <div className="flex gap-8 mt-8">
        <div className="mb-5 bg-red-50/50 flex flex-col border-2 gap-3 p-8 rounded w-1/2">
          <div className="flex gap-3 p-2">
            <XCircle className="text-red-500 size-8" />

            <h2 className="text-2xl font-bold text-red-500">Bad Design</h2>
          </div>

          <p className="leading-snug font-semibold text-md p-4">
            {page.badDesign}
          </p>
        </div>

        <div className="mb-5 bg-green-50/50 flex flex-col border-2 gap-3 p-8 rounded w-1/2">
          <div className="font-semibold flex gap-3 p-2">
            <CheckCircle2 className="text-green-500" />

            <h2 className="text-2xl text-green-500 font-bold">Good Design</h2>
          </div>

          <p className="leading-snug font-semibold  text-md p-4">
            {page.goodDesign}
          </p>
        </div>
      </div>

      {/* ======================================================== */}
      {/* BEFORE / AFTER IMAGE */}
      {/* ======================================================== */}

      <Image
        src={page.image}
        alt=""
        width={1400}
        height={700}
        loading="eager"
        className="w-full object-cover rounded mt-8"
      />

      {/* ======================================================== */}
      {/* QUOTE */}
      {/* ======================================================== */}

      <section className="flex rounded bg-blue-50 mt-8">
        <Quote
          className="h-8 w-8 opacity-50"
          style={{ transform: "rotate(180deg)" }}
        />

        <p className="max-w-5xl leading-relaxed font-semibold text-sm p-4 italic">
          {page.explanation}
        </p>
        <Quote className="mt-8 h-8 w-8 opacity-50" />
      </section>

      {/* ======================================================== */}
      {/* INFO GRID */}
      {/* ======================================================== */}

      <section className="mt-8 grid gap-6 lg:grid-cols-3 rounded">
        {/* WHY */}

        <div className="rounded border bg-yellow-50/50 p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-3 p-4">
            <Lightbulb className="text-yellow-500" />

            <h3 className="text-xl font-bold">Why it Works</h3>
          </div>

          <ul className="space-y-4 pl-4">
            {page.why.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckCircle2 size={18} className="mt-1 text-yellow-500" />

                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RULE */}

        <div className="rounded bg-blue-50 p-8">
          <div className="p-4">
            <div className="flex gap-2">
              <TargetIcon className="text-blue-500" />
              <p className="text-xs mt-1 uppercase tracking-widest opacity-80">
                Rule of Thumb
              </p>
            </div>

            <h3 className="mt-1 text-3xl font-bold">{page.rule}</h3>
          </div>

          <p className="text-lg leading-8 opacity-90 p-4">{page.ruleDesc}</p>
        </div>

        {/* MISTAKES */}

        <div className="rounded border bg-red-50/50 p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-3 p-4">
            <AlertTriangle className="text-red-500" />

            <h3 className="text-xl font-bold">Common Mistakes</h3>
          </div>

          <ul className="ml-8 list-disc text-red-500 space-y-4 pl-5">
            {page.mistakes.map((item) => (
              <li key={item} className="gap-3 ">
                <span className="text-black">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ======================================================== */}
      {/* CHECKLIST + CODE */}
      {/* ======================================================== */}

      <section className="mt-8 flex gap-4">
        {/* CHECKLIST */}

        <div className="rounded-3xl border bg-white p-8 shadow-sm w-1/3 p-4">
          <h3 className="mb-6 text-xl font-bold">✅ Design Checklist</h3>

          <div className="space-y-4">
            {page.checklist.map((item) => (
              <label key={item} className="flex items-center gap-4">
                <input type="checkbox" className="h-5 w-5 rounded" />

                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* CODE */}

        <div className="overflow-hidden rounded-3xl bg-[#0F172A] shadow-xl w-2/3 p-4">
          <div className="flex items-center gap-2 border-b border-slate-700 px-6 py-4">
            <Code2 className="text-cyan-400" />

            <h3 className="font-semibold">Tailwind Implementation</h3>
          </div>

          <pre className="overflow-auto p-8 text-sm leading-7 text-slate-300">
            <code>{page.tailwind}</code>
          </pre>
        </div>
      </section>
    </main>
  );
}
