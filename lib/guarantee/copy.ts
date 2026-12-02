import { guaranteeConfig } from "@/config/guarantee";
import {
  collectionChargePerMileLabel,
  excessMileageChargeLabel,
  freeCollectionRadiusLabel,
  guaranteeMileageLabel,
  guaranteePeriodLabel,
  refundPaymentDaysLabel,
  returnWithinHoursLabel,
} from "@/lib/guarantee/format";
import { homeStockProofLead } from "@/lib/home/inventory";

const period = () => guaranteePeriodLabel();
const miles = () => guaranteeMileageLabel();
const excess = () => excessMileageChargeLabel();
const freeRadius = () => freeCollectionRadiusLabel();
const collectionRate = () => collectionChargePerMileLabel();
const refundDays = () => refundPaymentDaysLabel();
const returnHours = () => returnWithinHoursLabel();

/** Same stock figure as the homepage proof strip — never "400+". */
export function guaranteeStockLabel(): string {
  return homeStockProofLead();
}

export function guaranteeStockShortLabel(): string {
  const lead = guaranteeStockLabel();
  const match = /^(\d+\+)?/.exec(lead);
  return match?.[1] ? `${match[1]} cars` : lead;
}

export const guaranteeCopy = {
  programmeName: "14 Day Exchange Promise",
  badgeTitle: "14 Day Exchange",
  get badgeDetail() {
    return `Live with it for ${period()} or ${miles()}. Exchange it with no fee. This is an exchange, not a refund.`;
  },
  get vehiclePanel() {
    return `Not sure? Take ${guaranteeConfig.periodDays} days or ${miles()}. Exchange it for another Oakwood car with no fee. This is an exchange, not a refund.`;
  },
  get checkoutTick() {
    return `I have read the ${guaranteeCopy.programmeName} terms. I understand they are in addition to my legal rights.`;
  },
  get confirmationEmail() {
    return `Your ${guaranteeConfig.periodDays} day guarantee starts on the day you collect or receive your car and ends after ${period()} or ${miles()}. To use it, complete the online guarantee request form.`;
  },
  get metaDescription() {
    return `Every eligible Oakwood car comes with a 14 Day Exchange Promise: ${period()} or ${miles()}, no exchange fee. It is an exchange, not a refund.`;
  },
  get adLine() {
    return `${guaranteeConfig.periodDays} days to love it, or swap it. ${guaranteeStockShortLabel()} on finance.`;
  },
  get headline() {
    return `Live with it for ${period()}. Not right? Exchange it.`;
  },
  get subheadline() {
    return `Every eligible Oakwood car comes with our 14 Day Exchange Promise, with up to ${miles()}. It is an exchange, not a refund.`;
  },
  get intro() {
    return `A test drive round the block tells you very little. The school run, the commute, the weekend away tell you everything. That's why we give you ${guaranteeConfig.periodDays} days or ${miles()} to live with your car. If it isn't right, exchange it for another from our ${guaranteeStockShortLabel()}. There is no exchange fee. This is an exchange, not a refund.`;
  },
  browseCta: "Browse eligible cars",
  requestCta: "Request an exchange",
  get footerLine() {
    return `Conditions apply. ${guaranteeConfig.periodDays} days or ${miles()}, whichever comes first. See full terms.`;
  },
  get howItWorks() {
    return [
      {
        title: "Drive it home",
        body: `Your ${guaranteeConfig.periodDays} days and ${miles()} start the day you collect or we deliver.`,
      },
      {
        title: "Live with it",
        body: "Use it exactly as you normally would.",
      },
      {
        title: "Not right? Tell us online",
        body: `Complete our online guarantee request form within ${guaranteeConfig.periodDays} days. You get a reference number straight away.`,
      },
      {
        title: "Exchange it",
        body: "Pick another car from our stock. There is no exchange fee. This promise is an exchange, not a refund.",
      },
    ] as const;
  },
  promises: [
    {
      title: "Exchange first, no fee",
      body: "Swap to any car in stock. Pay or get back the difference in price.",
    },
    {
      title: "Finance handled for you",
      body: "If your car is on finance, we deal with the lender directly. You never chase the finance company.",
    },
    {
      title: "No hidden deductions",
      body: "We inspect the car against the handover photos and report you signed. Any charge is shown to you before the exchange is completed.",
    },
    {
      title: "Your legal rights stay in full",
      body: "This guarantee is extra. It does not replace your rights under the Consumer Rights Act 2015, the Consumer Contracts Regulations 2013 or the Consumer Credit Act 1974. If you are cancelling or rejecting under those laws, you can tell us in any clear way — you do not have to use the guarantee form.",
    },
  ] as const,
  get faqs() {
    return [
      {
        id: "which-cars",
        question: "Which cars are covered?",
        answer:
          "Every car showing the 14 Day Exchange badge, bought by a private customer from Bury or Chorley. Trade sales and cars sold as seen are not covered.",
      },
      {
        id: "when-starts",
        question: `When do my ${guaranteeConfig.periodDays} days start?`,
        answer: `On the day you collect the car or we deliver it. The guarantee ends after ${period()} or ${miles()}, whichever comes first.`,
      },
      {
        id: "over-miles",
        question: `What if I go over ${miles()}?`,
        answer: `The allowance is ${miles()}. From 501 to ${guaranteeConfig.excessMileageLimit} miles, each extra mile is charged at ${excess()}. Above ${guaranteeConfig.excessMileageLimit} miles the exchange is not available.`,
      },
      {
        id: "fee",
        question: "Is there a fee?",
        answer: "No exchange fee. This promise is an exchange for another Oakwood car, not a refund.",
      },
      {
        id: "finance",
        question: "My car is on finance. What happens?",
        answer:
          "We arrange finance on the replacement car, subject to the lender's approval, and settle the original agreement with the lender. Your deposit is applied to the new deal, less any deductions we have shown you.",
      },
      {
        id: "part-exchange",
        question: "What about my part exchange?",
        answer:
          "We will usually have sold it already, so we do not return it. Its agreed value stays in the new deal.",
      },
      {
        id: "return",
        question: "Do I have to bring the car back?",
        answer: `You can return it to the site you bought from. We collect free within ${freeRadius()} of that site. Further than that, collection is ${collectionRate()} per mile for the round trip.`,
      },
      {
        id: "settlement-speed",
        question: "How quickly is the exchange completed?",
        answer: `Within ${refundDays()} of the car coming back and being inspected. Any price difference is paid back to the payment method you used.`,
      },
      {
        id: "deductions",
        question: "What could be deducted?",
        answer:
          "Only damage not shown on your handover report, extra miles, missing keys or items, and a car returned with less fuel or charge than at handover. We show you every charge before the exchange is completed.",
      },
      {
        id: "legal-rights",
        question: "Does this affect my legal rights?",
        answer:
          "No. If the car has a fault, your rights under the Consumer Rights Act 2015 apply in full, with no fees or deductions for that fault. You can tell us about a statutory cancellation or rejection in any clear way.",
      },
    ] as const;
  },
  get searchIntro() {
    return `Eligible cars include our ${guaranteeCopy.programmeName}: ${period()} or ${miles()} to make sure it is right.`;
  },
  get howItWorksJourneyStep() {
    return {
      number: "8",
      title: "14 Day Exchange Promise",
      copy: `Eligible cars come with ${period()} or ${miles()} to live with the car. Exchange it with no fee. This is an exchange, not a refund.`,
      cta: "14 Day Exchange Promise",
    };
  },
  get whatToExpectSentence() {
    return ` Eligible cars include the ${guaranteeCopy.programmeName}: ${period()} or ${miles()}, whichever comes first.`;
  },
  get proofDetail() {
    return `${period()} or ${miles()}. An exchange, not a refund.`;
  },
};
