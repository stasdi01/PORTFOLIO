import type { Metadata } from "next";
import Content from "@content/box-optimizer.mdx";
import { BackLink } from "@/components/site/BackLink";

export const metadata: Metadata = {
  title: "Box Optimizer: Case Study",
  description:
    "How we built Box Optimizer, which took first place at HackNorse 2026: a Rust and WebAssembly app that designs the best set of shipping box sizes from a store's own order history.",
};

export default function BoxOptimizerCaseStudy() {
  return (
    <article className="mx-auto max-w-3xl px-4 pt-28 pb-20 sm:px-6 md:pt-32">
      <BackLink href="/#projects">Back to projects</BackLink>
      <div className="mt-12">
        <Content />
      </div>
    </article>
  );
}
