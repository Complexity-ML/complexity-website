import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const metrics = [
  { value: "201.2M", label: "Parameters in TR-HASH 200M" },
  { value: "≈162B", label: "Source-token exposure" },
  { value: "32K", label: "Vocabulary" },
  { value: "Top 2", label: "Routed experts per token" },
];

export default function Hero() {
  return (
    <section aria-labelledby="home-title" className="network-hero">
      <div className="site-shell">
        <div className="network-hero-stage">
          <div className="network-hero-copy">
            <p className="mb-5 text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              Open research / TR-HASH
            </p>
            <h1 id="home-title" className="network-hero-title">
              Language models <span className="block text-primary">you can inspect</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Explore TR-HASH MoE, an open transformer architecture that uses token IDs
              to select expert networks through a fixed routing table.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" className="h-11 px-4" asChild>
                <Link href="/ai-lab?model=v1">Try the 200M model <ArrowRight aria-hidden="true" /></Link>
              </Button>
              <Button variant="outline" size="lg" className="h-11 px-4" asChild>
                <Link href="/models">Browse models</Link>
              </Button>
            </div>
          </div>
          <div className="network-hero-art" aria-hidden="true">
            <Image
              src="/network-hero.webp"
              alt=""
              fill
              preload
              unoptimized
              sizes="(max-width: 767px) 100vw, (max-width: 1200px) 77vw, 1050px"
            />
            <span className="network-hero-caption">TR-HASH / Routing network</span>
          </div>
        </div>
        <dl aria-label="TR-HASH 200M specifications" className="network-metrics">
          {metrics.map((metric) => (
            <div key={metric.label}>
              <dt className="order-2 text-xs leading-snug text-muted-foreground sm:text-sm">{metric.label}</dt>
              <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{metric.value}</dd>
            </div>
          ))}
        </dl>
        <div className="pb-6 pt-4">
          <a
            href="https://doi.org/10.21203/rs.3.rs-10788774/v1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
          >
            Read the research preprint <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
