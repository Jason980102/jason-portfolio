import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Code2,
  Layers,
} from "lucide-react";

import resumeData from "@/backend/data/resume.json";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return resumeData.projects.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = resumeData.projects.find((p) => p.id === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.description,
  };
}

function formatDate(value: string) {
  if (value === "Present") return value;

  const date = new Date(`${value}-01T00:00:00Z`);

  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function statusClass(status: string) {
  switch (status.toLowerCase()) {
    case "completed":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
    case "proposal shortlisted":
      return "border-violet-500/30 bg-violet-500/10 text-violet-300";
    case "paused":
      return "border-amber-500/30 bg-amber-500/10 text-amber-400";
    default:
      return "border-cyan-500/30 bg-cyan-500/10 text-cyan-300";
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;

  const project = resumeData.projects.find(
    (item) => item.id === slug
  );

  if (!project) notFound();

  const title = project.name.replace(
    / \(In (Development|Progress)\)$/,
    ""
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:py-20">

        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        <header className="mt-10 border-b border-slate-800 pb-10">

          <div className="flex flex-wrap gap-2">
            {project.category
              .filter((item) => !/in progress|in development/i.test(item))
              .map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-slate-800 px-3 py-1 text-xs font-medium text-cyan-300"
                >
                  {item}
                </span>
              ))}
          </div>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-4">

            <span className={`rounded-full border px-3 py-1 text-sm ${statusClass(project.status)}`}>
              {project.status}
            </span>

            <span className="inline-flex items-center gap-2 text-sm text-slate-400">
              <CalendarDays size={16} />
              {formatDate(project.start)} - {formatDate(project.end)}
            </span>

          </div>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            {project.description}
          </p>

          {"github" in project && project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              GitHub Repository
              <ArrowUpRight size={16} />
            </a>
          )}

        </header>

        <section className="py-12">

          <div className="flex items-center gap-3">
            <Layers className="text-cyan-400" size={22} />
            <h2 className="text-2xl font-semibold text-white">
              Project Highlights
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
              >
                <span className="font-mono text-sm text-cyan-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="mt-3 leading-7 text-slate-300">
                  {highlight}
                </p>
              </div>
            ))}
          </div>

        </section>

        <section className="border-t border-slate-800 py-12">

          <div className="flex items-center gap-3">
            <Code2 className="text-cyan-400" size={22} />

            <h2 className="text-2xl font-semibold text-white">
              Technology Stack
            </h2>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300"
              >
                {technology}
              </span>
            ))}
          </div>

        </section>

        <div className="border-t border-slate-800 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200"
          >
            <ArrowLeft size={16} />
            Explore Other Projects
          </Link>
        </div>

      </div>
    </main>
  );
}
