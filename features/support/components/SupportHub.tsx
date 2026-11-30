import Link from "next/link";
import { Card } from "@/components/cards/Card";
import { Container, Section } from "@/components/layout/Container";
import { cn } from "@/lib/cn";
import type { SupportPathway } from "@/types/support";

export function SupportHub({
  title,
  pathways,
  band = false,
}: {
  title: string;
  pathways: SupportPathway[];
  band?: boolean;
}) {
  return (
    <Section className={band ? "bg-[#ECF3F8]" : undefined}>
      <Container>
        <h2 className="text-h2">{title}</h2>
        <div
          className={cn(
            "mt-6 grid gap-4",
            band
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3",
          )}
        >
          {pathways.map((pathway) => (
            <Card
              as="article"
              key={pathway.href}
              className={cn(band && "border-0 bg-white shadow-sm")}
            >
              <h3 className="text-h4">
                <Link
                  href={pathway.href}
                  className="text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  {pathway.title}
                </Link>
              </h3>
              <p className="mt-2 text-body-sm text-muted">{pathway.body}</p>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
