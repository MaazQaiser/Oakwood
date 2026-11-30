import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { Card } from "@/components/cards/Card";
import { OakwoodPhotoSlot } from "@/components/media/OakwoodPhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { homeNeedCardStats } from "@/lib/home/inventory";
import { needPhotography } from "@/lib/home/photography";
import { needCategories } from "@/lib/mock/home";

export function CategoryCard({
  id,
  title,
  href,
}: {
  id: string;
  title: string;
  href: string;
}) {
  const stats = homeNeedCardStats(id);

  return (
    <Link href={href} className="block h-full no-underline">
      <Card
        as="article"
        className="flex h-full flex-col items-center overflow-hidden border-0 bg-white px-3 py-4 text-center shadow-sm sm:px-4 sm:py-5"
        padded={false}
      >
        <div className="relative h-16 w-full sm:h-24 lg:h-28">
          <OakwoodPhotoSlot
            slot={needPhotography(id)}
            fill
            fit="contain"
            sizes="(max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <h3 className="mt-3 text-base font-bold leading-tight text-ink sm:text-lg">
          {title}
        </h3>
        {stats.seats ? (
          <p className="mt-1 text-sm text-muted">{stats.seats}</p>
        ) : null}
        <p className="mt-2 text-sm font-semibold text-[#0097DB] underline underline-offset-2">
          {stats.shopLabel}
        </p>
      </Card>
    </Link>
  );
}

export function BrowseByNeed() {
  return (
    <Section
      id="shop-by-need"
      aria-label="Shop by what you need"
      className="bg-[#ECF3F8] py-10! sm:py-12! lg:py-14!"
    >
      <Container>
        <SectionIntro align="center" heading="Shop by what you need">
          Start with the type of car that suits your everyday life.
        </SectionIntro>
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {needCategories
            .filter((category) => category.id !== "low-mileage")
            .map((category) => (
              <CategoryCard
                key={category.id}
                id={category.id}
                title={category.title}
                href={category.href}
              />
            ))}
        </div>
      </Container>
    </Section>
  );
}
