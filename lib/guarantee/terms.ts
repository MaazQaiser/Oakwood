import { guaranteeConfig } from "@/config/guarantee";
import { routes } from "@/config/routes";
import { guaranteeCopy } from "@/lib/guarantee/copy";
import {
  collectionChargePerMileLabel,
  excessMileageChargeLabel,
  freeCollectionRadiusLabel,
  guaranteeMileageLabel,
  guaranteePeriodLabel,
  refundPaymentDaysLabel,
  returnWithinHoursLabel,
} from "@/lib/guarantee/format";
import type { LegalDocument } from "@/types/legal";

const period = guaranteePeriodLabel();
const miles = guaranteeMileageLabel();
const excess = excessMileageChargeLabel();
const freeRadius = freeCollectionRadiusLabel();
const collectionRate = collectionChargePerMileLabel();
const refundDays = refundPaymentDaysLabel();
const returnHours = returnWithinHoursLabel();

export function buildGuaranteeTermsDocument(): LegalDocument {
  return {
    slug: "14-day-exchange",
    title: guaranteeCopy.programmeName,
    path: routes.thirtyDayGuaranteeTerms,
    canonicalPath: routes.thirtyDayGuaranteeTerms,
    metaTitle: guaranteeCopy.programmeName,
    metaDescription: guaranteeCopy.metaDescription,
    hubLabel: "14 Day Exchange Promise terms",
    hubDescription: `Voluntary ${period} exchange terms for eligible Oakwood cars. An exchange, not a refund.`,
    intro:
      "14 Day Exchange Promise, offered by Oakwood Motor Company. These terms use the live promise configuration published on this website. It is an exchange, not a refund.",
    parent: { label: "14 Day Exchange Promise", href: routes.thirtyDayGuarantee },
    missing: [
      "Solicitor and compliance sign-off against Consumer Duty and the CPRs.",
      "Published damage charge schedule at SMART repair rates.",
    ],
    sections: [
      {
        id: "what-this-is",
        title: "1. What this guarantee is",
        paragraphs: [
          "This is a voluntary guarantee given in addition to your statutory rights. It does not reduce or replace your rights under the Consumer Rights Act 2015, the Consumer Contracts (Information, Cancellation and Additional Charges) Regulations 2013 or the Consumer Credit Act 1974.",
          "If you are entitled to cancel or reject under those laws, those rights apply in full and the fees and deductions in these terms do not apply to that cancellation or rejection. You can tell us about a statutory cancellation or rejection in any clear way, and you do not have to use the guarantee request form.",
        ],
      },
      {
        id: "who-covered",
        title: "2. Who and what is covered",
        paragraphs: [
          "The promise applies to vehicles marked with the 14 Day Exchange badge, bought by a consumer for private use from Oakwood Bury or Oakwood Chorley.",
          "It does not apply to trade sales, business purchases, vehicles sold as seen, or vehicles used for hire and reward (taxi, private hire, courier or delivery work) during the guarantee period.",
          "There is no limit on how many exchanges you can request under this promise.",
        ],
      },
      {
        id: "period",
        title: "3. The guarantee period",
        paragraphs: [
          "The period starts on the day you collect the vehicle or it is delivered to you, as shown on your handover document.",
          `It ends after ${period} or once the vehicle has covered ${miles} above the handover mileage, whichever comes first. From 501 miles to ${guaranteeConfig.excessMileageLimit} miles, each mile over ${miles} is charged at ${excess}. Above ${guaranteeConfig.excessMileageLimit} miles the exchange is not available.`,
          "To use the guarantee, you must submit our online guarantee request form before the period ends. The date of your request is the date the form is submitted. If you cannot use the form, your sales advisor will complete it with you by phone.",
        ],
      },
      {
        id: "options",
        title: "4. Your options",
        paragraphs: [
          "Exchange: you may exchange the vehicle for any other eligible vehicle in our stock at Bury or Chorley. Any price difference is paid by you or paid back to you. No exchange fee applies. This promise is an exchange, not a refund.",
          "The replacement vehicle does not start a new 14 Day Exchange Promise.",
        ],
      },
      {
        id: "returning",
        title: "5. Returning the vehicle",
        paragraphs: [
          `Once we accept your request, the vehicle must be returned within ${returnHours} unless we agree another time.`,
          `You may return it to the site you bought it from. We will collect it free of charge within ${freeRadius} of that site. Beyond ${freeRadius}, collection is charged at ${collectionRate} per mile for the round trip from that site.`,
          "The vehicle must be returned with all keys, the V5C if issued to you, the service book, the locking wheel nut and every item supplied with it.",
          "The vehicle must stay insured by you and taxed until we take it back. You are responsible for any fines, penalty charges, tolls or congestion charges incurred before the vehicle is returned.",
        ],
      },
      {
        id: "inspection",
        title: "6. Inspection and deductions",
        paragraphs: [
          "We inspect the vehicle on return against the handover condition report and photos you signed for, and the handover mileage.",
          "We may deduct: the cost of damage not recorded at handover, at the rates in our published damage charge schedule; excess mileage under clause 3.2; missing keys or items at replacement cost; and the cost of refuelling or recharging to the level at handover.",
          "We do not deduct for fair wear and tear consistent with the mileage covered.",
          "We will tell you every deduction, with photos, before the exchange is completed.",
          "The guarantee does not apply if the vehicle has been modified, involved in an accident, written off by an insurer, or has had its registration changed during the period. Any fault present at handover is dealt with under your statutory rights, not these terms.",
        ],
      },
      {
        id: "settlement",
        title: "7. How the exchange is settled",
        paragraphs: [
          `Once the vehicle is back and inspected, we complete the exchange, or pay any price difference back to you, within ${refundDays}.`,
          "Any price difference is the price of the replacement vehicle against the price you paid for the original, less the deductions in clause 6. There is no exchange fee.",
          "This promise does not refund the purchase. A statutory cancellation of a distance sale is handled separately, under the Consumer Contracts Regulations 2013.",
        ],
      },
      {
        id: "finance",
        title: "8. Vehicles bought on finance",
        paragraphs: [
          "We submit a finance proposal for the replacement vehicle. Approval is at the lender's discretion.",
          "Your right to withdraw from a credit agreement under section 66A of the Consumer Credit Act 1974 is separate from this promise. If you use that right, we settle the credit with the lender, including interest accrued.",
          "On an exchange we settle the original agreement with the lender and arrange the replacement. Any money you paid us directly, such as a deposit, is applied to the new deal, less the deductions in clause 6.",
        ],
      },
      {
        id: "part-exchange",
        title: "9. Part exchange",
        paragraphs: [
          "We do not return your part exchange vehicle. Its agreed value stays in the new deal.",
          "If we settled outstanding finance on your part exchange, that settlement stays in place. Any negative equity stays on the new deal.",
        ],
      },
      {
        id: "products",
        title: "10. Additional products",
        paragraphs: [
          "Products sold with the vehicle, such as warranty, GAP insurance and paint protection, move or end with the exchange according to their own terms.",
          "If we transferred a private registration to the vehicle at your request, any DVLA fee to move it back is payable by you.",
        ],
      },
      {
        id: "changes",
        title: "11. Changes and contact",
        paragraphs: [
          "These terms apply to vehicles ordered while this version is published. The version in force on your order date applies to your purchase.",
          `To use the guarantee, submit the online guarantee request form on our website at ${routes.thirtyDayGuaranteeRequest}.`,
        ],
      },
    ],
    related: [
      { href: routes.thirtyDayGuarantee, label: "14 Day Exchange Promise" },
      { href: routes.thirtyDayGuaranteeRequest, label: "Change of mind exchange" },
      { href: routes.vehiclePurchaseTerms, label: "Purchase terms" },
      { href: routes.distanceSelling, label: "Distance selling" },
      { href: routes.contact, label: "Contact Oakwood" },
    ],
  };
}
