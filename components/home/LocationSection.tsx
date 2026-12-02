import { Button } from "@/components/ui/Button";
import { Container, Grid, Section } from "@/components/layout/Container";
import { SectionIntro } from "@/components/home/SectionIntro";
import { LocationCard } from "@/components/locations/LocationCard";
import { showroomProfiles } from "@/config/locations";
import { getLocationUrl, routes } from "@/config/routes";

export { LocationCard } from "@/components/locations/LocationCard";

export function LocationSection() {
  return (
    <Section id="locations" aria-label="Locations">
      <Container>
        <SectionIntro align="center" heading="Open seven days">
          Bury and Chorley are both open Monday to Saturday, 09:00 to 18:00,
          and Sunday, 10:00 to 17:00.
        </SectionIntro>
        <Grid columns="two" className="mt-8">
          {showroomProfiles.map((profile) => (
            <LocationCard
              key={profile.slug}
              profile={profile}
              href={getLocationUrl(profile.slug)}
              headingLevel="h3"
            />
          ))}
        </Grid>
        <p className="mt-6 text-left md:text-center">
          <Button href={routes.locations} variant="text">
            All locations
          </Button>
        </p>
      </Container>
    </Section>
  );
}
