"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/lib/types";
import { fadeUpCard } from "./motion";
import { PhoneFrame } from "./PhoneFrame";

type Props = {
  project: Project;
  className?: string;
};

type SecondaryLink = { href: string; label: string };

/**
 * A project as a cover-image card. The cover zooms and dims under a "View
 * Project" label on hover; the whole card lifts on a spring. Projects without
 * cover art fall back to the same gradient panel the image would sit on.
 */
export function ProjectCard({ project, className = "" }: Props) {
  const href = project.caseStudyUrl ?? project.repoUrl ?? project.liveUrl;
  const label = project.caseStudyUrl
    ? "Read Case Study →"
    : project.repoUrl
      ? "View Repo →"
      : "View Live →";
  // Every link the main button didn't take gets its own outline button, so
  // the live site and repo are one click away even when a case study leads.
  const secondaryLinks = [
    { href: project.liveUrl, label: "Live Site" },
    { href: project.repoUrl, label: "GitHub" },
  ].filter(
    (link): link is SecondaryLink =>
      link.href !== undefined && link.href !== href,
  );

  return (
    <motion.article
      id={project.slug}
      className={`cosmic-card card-hover flex h-full flex-col overflow-hidden rounded-xl ${className}`}
      variants={fadeUpCard}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      <CardCover project={project} href={href} />

      <div className="flex flex-grow flex-col p-4 md:p-6">
        <div className="mb-2 flex items-start justify-between">
          <h3 className="text-xl font-bold md:text-2xl">{project.name}</h3>
          {project.year ? (
            <span className="text-gradient-cosmic ml-2 text-sm font-medium whitespace-nowrap">
              {project.year}
            </span>
          ) : null}
        </div>

        {project.award ? (
          <p className="mb-4 self-start rounded-full border border-amber-500/30 bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-400">
            {project.award}
          </p>
        ) : null}

        <p className="mb-4 text-foreground/60">{project.tagline}</p>

        <div className="mb-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-foreground/5 px-3 py-1 text-sm text-foreground/70"
            >
              {tech}
            </span>
          ))}
        </div>

        {href ? (
          <div className="mt-auto">
            <CardLink href={href} internal={Boolean(project.caseStudyUrl)}>
              <span>{label}</span>
            </CardLink>
            {secondaryLinks.length > 0 ? (
              <div
                className={`mt-2 grid gap-2 ${secondaryLinks.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
              >
                {secondaryLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline block rounded-lg px-4 py-2 text-center text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}

// The cover is its own link so the image can carry a hover treatment
// independent of the card's spring lift.
function CardCover({ project, href }: { project: Project; href?: string }) {
  const className =
    "group/img relative block aspect-video w-full overflow-hidden bg-gradient-to-br from-foreground/10 to-foreground/5";

  const cover = (
    <>
      {project.phoneScreens ? (
        <div className="flex h-full items-center justify-center gap-4 px-6 py-4 transition-transform duration-300 group-hover/img:scale-105">
          {project.phoneScreens.slice(0, 3).map((screen) => (
            <PhoneFrame key={screen.src} className="h-full">
              <Image
                src={screen.src}
                alt={screen.alt}
                width={screen.width}
                height={screen.height}
                sizes="(max-width: 768px) 30vw, 12vw"
                className="h-full w-auto"
              />
            </PhoneFrame>
          ))}
        </div>
      ) : project.screenshot ? (
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover/img:scale-105"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-foreground/10 to-foreground/5 transition-transform duration-300 group-hover/img:scale-105" />
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover/img:bg-black/30">
        <span className="font-semibold text-white opacity-0 transition-opacity duration-300 group-hover/img:opacity-100">
          View Project
        </span>
      </div>
    </>
  );

  if (!href) return <div className={className}>{cover}</div>;

  return project.caseStudyUrl ? (
    <Link href={href} className={`${className} cursor-pointer`}>
      {cover}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className} cursor-pointer`}
    >
      {cover}
    </a>
  );
}

function CardLink({
  href,
  internal,
  children,
}: {
  href: string;
  internal: boolean;
  children: React.ReactNode;
}) {
  const className =
    "btn-cosmic inline-block w-full rounded-lg px-4 py-2 text-center font-semibold";

  return internal ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
