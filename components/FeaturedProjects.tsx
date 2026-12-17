import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  name: string;
  category: string[];
  description: string;
  technologies: string[];
  status: string;
  featured?: boolean;
};

const featuredOrder = [
  "llm-cuda-config-optimizer",
  "audio-visual-video-reasoning",
  "ring-camera",
  "ai-portfolio-assistant",
];

function statusColor(status: string) {
  switch (status.toLowerCase()) {
    case "completed":
      return "text-emerald-400";
    case "paused":
      return "text-amber-400";
    case "proposal shortlisted":
      return "text-violet-400";
    default:
      return "text-cyan-400";
  }
}

export default function FeaturedProjects({
  projects,
}: {
  projects: Project[];
}) {
  const featured = featuredOrder
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project?.featured));

  return (
    <section
      id="featured"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20"
    >
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
          Featured Work
        </p>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Selected Engineering Projects
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          Selected work across software engineering, artificial intelligence,
          GPU computing, and emerging technologies.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {featured.map((project, index) => (
          <Link
            key={project.id}
            href={`/projects/${project.id}`}
            className="group flex h-full flex-col rounded-3xl border border-slate-800 bg-slate-900/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-sm text-cyan-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className={`text-xs font-medium ${statusColor(project.status)}`}>
                {project.status}
              </span>
            </div>

            <p className="mt-6 text-xs uppercase tracking-wider text-slate-500">
              {project.category[0]}
            </p>

            <h3 className="mt-2 text-2xl font-semibold leading-snug text-white group-hover:text-cyan-300">
              {project.name}
            </h3>

            <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
              {project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.slice(0, 5).map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-slate-800 pt-5 text-sm font-medium text-cyan-300">
              View Project Details
              <ArrowUpRight
                size={16}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
