import Link from "next/link";
import { Container, Section } from "@/components/layout/Container";
import { Card } from "@/components/cards/Card";
import { OakwoodPhotoSlot } from "@/components/media/OakwoodPhotoSlot";
import { SectionIntro } from "@/components/home/SectionIntro";
import { getSearchUrl } from "@/config/routes";
import {
  HOME_HERO_QUICK_AUTOMATIC,
  HOME_HERO_QUICK_ELECTRIC,
  HOME_HERO_QUICK_SPORTAGE,
} from "@/lib/home/copy";
import { needPhotography } from "@/lib/home/photography";
import { needCategories } from "@/lib/mock/home";

const QUICK_LINKS = [
  { label: HOME_HERO_QUICK_AUTOMATIC, href: getSearchUrl({ transmission: "Automatic" }) },
  { label: HOME_HERO_QUICK_ELECTRIC, href: getSearchUrl({ fuel: "Electric" }) },
  { label: HOME_HERO_QUICK_SPORTAGE, href: getSearchUrl({ make: "kia", model: "sportage" }) },
] as const;

export function CategoryCard({
  id,
  title,
  href,
}: {
  id: string;
  title: string;
  href: string;
}) {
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
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#D7E0E8] bg-white px-4 text-sm font-semibold text-navy no-underline hover:border-[#002852]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
