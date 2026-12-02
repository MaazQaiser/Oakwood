import { PageBanner } from "@/components/layout/PageBanner";
import { Container, Section } from "@/components/layout/Container";
import { GuaranteeRequestForm } from "@/components/guarantee/GuaranteeRequestForm";
import { routes } from "@/config/routes";
import { guaranteeCopy } from "@/lib/guarantee/copy";
import { createBreadcrumbs } from "@/lib/seo";
import { createPageMetadata } from "@/lib/seo/metadata";

export const metadata = createPageMetadata({
  title: "Change of mind exchange",
  path: routes.thirtyDayGuaranteeRequest,
  description:
    "Request a 14 Day Exchange. You get a reference number straight away.",
});

export default function Page() {
  const breadcrumbs = createBreadcrumbs([
    { label: "Home", href: routes.home },
    { label: "14 Day Exchange Promise", href: routes.thirtyDayGuarantee },
    { label: "Request", href: routes.thirtyDayGuaranteeRequest },
  ]);

  return (
    <>
      <PageBanner
        title="Change of mind exchange"
        description={`Tell us online within the guarantee period. ${guaranteeCopy.badgeDetail}`}
        breadcrumbs={breadcrumbs}
        width="narrow"
      />
      <Section>
        <Container width="narrow">
          <GuaranteeRequestForm />
        </Container>
      </Section>
    </>
  );
}
