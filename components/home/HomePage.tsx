import { HomeHero } from "@/components/home/HomeHero";
import { HomeProofStrip } from "@/components/home/HomeProofStrip";
import { HomeZeroPercent } from "@/components/home/HomeZeroPercent";
import { BrowseByNeed } from "@/components/home/BrowseByNeed";
import { FeaturedVehicles } from "@/components/home/FeaturedVehicles";
import { HomeExchangePromise } from "@/components/home/HomeExchangePromise";
import { HomePartExchange } from "@/components/home/HomePartExchange";
import { HomeFinanceOffer } from "@/components/home/HomeFinanceOffer";
import { WhyOakwood } from "@/components/home/WhyOakwood";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { LocationSection } from "@/components/home/LocationSection";
import { HomeMobileBar } from "@/components/home/HomeMobileBar";
import { Container } from "@/components/layout/Container";

export function HomePage() {
  return (
    <>
      <HomeHero />
      <Container className="pt-8 pb-2 md:pt-12">
        <HomeProofStrip />
      </Container>
      <HomeZeroPercent />
      <BrowseByNeed />
      <FeaturedVehicles />
      <HomeExchangePromise />
      <HomePartExchange />
      <HomeFinanceOffer />
      <WhyOakwood />
      <ReviewsSection />
      <LocationSection />
      <div className="h-20 md:hidden" aria-hidden />
      <HomeMobileBar />
    </>
  );
}
