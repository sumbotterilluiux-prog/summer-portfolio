import { Metadata } from "next";
import { OfflineCards } from "@/components/about/OfflineCards";
import { Portrait } from "@/components/about/Portrait";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-content-lg">
        <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-[minmax(0,1fr)_300px] md:gap-x-14 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Bio */}
          <section>
            <h1 className="mb-6 text-4xl font-bold tracking-tight">
              A <span className="text-lg text-accent">little</span> about me
            </h1>
            <div className="space-y-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              <p>
                I&apos;m Summer, a product designer who believes great design starts with a genuine
                understanding of the people you&apos;re designing for.
              </p>
              <p>
                I got my start at early-stage startups, building features from the ground up and learning
                to move quickly, adapt to shifting priorities, and deliver measurable results. Those
                experiences shaped my approach to design and gave me a strong foundation in both craft and
                process. Today, my work extends beyond execution into leading research initiatives, shaping
                product strategy, and designing systems that scale.
              </p>
              <p>
                I&apos;m especially drawn to complex problems that bring analytical thinking and creativity
                together. I enjoy digging into user behavior, challenging assumptions, and finding
                thoughtful solutions that balance user needs, business goals, and technical constraints.
              </p>
            </div>
          </section>

          {/* Top margin leaves room for the peeking cat */}
          <Portrait className="mx-auto mt-6 w-full max-w-[340px] md:mt-24" />
        </div>

        {/* Outside of work */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight">When I&apos;m not designing</h2>
          <OfflineCards />
        </section>
      </div>
    </div>
  );
}
