"use client";

import { useMemo, useState } from "react";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Feedback";
import { VehicleCard } from "@/components/cards/Card";
import { Container, Grid, Inline, ScrollRow, Section } from "@/components/layout/Container";
import { SectionIntro } from "@/components/home/SectionIntro";
import { useCustomerFinance } from "@/features/eligibility/CustomerFinanceProvider";
import { getDepositGap, getFinanceDisplayState } from "@/lib/finance/display";
import { getIllustratedMonthly } from "@/lib/finance/illustration";
import { mockVehicles } from "@/lib/mock/data";
import { getSearchUrl, routes } from "@/config/routes";
import { cn } from "@/lib/cn";

const STOCK_FILTERS = [
  { id: "all", label: "All cars" },
  { id: "electric", label: "Electric" },
  { id: "suv", label: "SUV" },
  { id: "automatic", label: "Automatic" },
] as const;

type StockFilter = (typeof STOCK_FILTERS)[number]["id"];

function matchesFilter(
  vehicle: (typeof mockVehicles)[number],
  filter: StockFilter,
) {
  if (filter === "electric") return vehicle.fuelType === "Electric";
  if (filter === "suv") return vehicle.bodyStyle === "SUV";
  if (filter === "automatic") return vehicle.transmission === "Automatic";
  return true;
}

export function FeaturedVehicles() {
  const { mode, maxAdvance, deposit, term, setAssumptionsOpen } = useCustomerFinance();
  const [filter, setFilter] = useState<StockFilter>("all");
  const eligible = mode === "personalised";
  const ineligible = mode === "ineligible";
  const featuredVehicles = useMemo(
    () =>
      mockVehicles
        .filter(
          (vehicle) =>
            vehicle.category === "car" &&
            vehicle.availability === "available" &&
            vehicle.locationSlug !== "bolton" &&
            matchesFilter(vehicle, filter),
        )
        .slice(0, 6),
    [filter],
  );
  const viewAllHref =
    filter === "electric"
      ? getSearchUrl({ fuel: "Electric" })
      : filter === "suv"
        ? getSearchUrl({ body_style: "SUV" })
        : filter === "automatic"
          ? getSearchUrl({ transmission: "Automatic" })
          : routes.usedCars;

  return (
    <Section id="featured-stock" aria-label="Cars in stock">
      <Container>
        <SectionIntro
          heading={
            eligible ? "Cars that fit your finance profile" : "Cars in stock"
          }
          action={
            featuredVehicles.length > 0 ? (
              <div className="hidden md:block">
                <Button href={viewAllHref} variant="outline">
                  View all cars
                </Button>
              </div>
            ) : undefined
          }
        >
          {eligible
            ? "These vehicles are within the finance profile you've already checked."
            : "Filter the cars available now in Bury and Chorley."}
        </SectionIntro>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter stock">
          {STOCK_FILTERS.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold",
                  selected
                    ? "bg-[#002852] text-white"
                    : "bg-white text-[#002852] ring-1 ring-[#D7E0E8]",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {ineligible ? (
          <div className="mt-6">
            <Alert title="Some cars may be outside your current finance profile." tone="warning">
              You can still view every vehicle. A larger deposit or a lower-priced car may bring more options within reach.
            </Alert>
            <Inline className="mt-4">
              <Button href={getSearchUrl({ monthly_max: 250 })} variant="secondary">
                View cars within budget
              </Button>
              <Button variant="tertiary" onClick={() => setAssumptionsOpen(true)}>
                Change deposit
              </Button>
              <Button href={getSearchUrl({ max_price: 15000 })} variant="text">
                Explore lower-priced cars
              </Button>
              <Button href={routes.getAQuote} variant="text">
                Speak to Oakwood
              </Button>
            </Inline>
          </div>
        ) : null}

        {featuredVehicles.length === 0 ? (
          <EmptyState
            className="mt-8"
            title="No featured cars to show right now."
            actions={
              <Button href={viewAllHref} variant="outline">
                View all cars
              </Button>
            }
          >
            You can still browse the full Oakwood range.
          </EmptyState>
        ) : (
        <Grid columns="featured" className="mt-8 md:grid xl:grid-cols-3!">
          <ScrollRow className="md:contents">
            {featuredVehicles.map((vehicle) => {
              const state = getFinanceDisplayState(
                mode,
                vehicle.cashPrice,
                maxAdvance,
                deposit,
              );
              const gapAmount = getDepositGap(vehicle.cashPrice, maxAdvance, deposit);

              return (
                <div
                  key={vehicle.stockId}
                  className="w-[min(19.5rem,82vw)] shrink-0 md:w-auto"
                >
                  <VehicleCard
                    featured
                    vehicle={vehicle}
                    monthly={getIllustratedMonthly(
                      vehicle,
                      deposit,
                      term,
                    )}
                    state={state}
                    gapAmount={state === "ineligible" ? gapAmount : undefined}
                    term={term}
                  />
                </div>
              );
            })}
          </ScrollRow>
        </Grid>
        )}
        {featuredVehicles.length > 0 ? (
        <div className="mt-8 md:hidden">
          <Button href={viewAllHref} variant="outline">
            View all cars
          </Button>
        </div>
        ) : null}
      </Container>
    </Section>
  );
}
