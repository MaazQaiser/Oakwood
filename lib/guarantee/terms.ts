import { routes } from "@/config/routes";
import { guaranteeCopy } from "@/lib/guarantee/copy";
import type { LegalDocument } from "@/types/legal";

export function buildGuaranteeTermsDocument(): LegalDocument {
  return {
    slug: "14-day-exchange",
    title: guaranteeCopy.programmeName,
    path: routes.thirtyDayGuaranteeTerms,
    canonicalPath: routes.thirtyDayGuaranteeTerms,
    metaTitle: guaranteeCopy.programmeName,
    metaDescription: guaranteeCopy.metaDescription,
    hubLabel: "14 Day Exchange Promise terms",
    hubDescription:
      "Voluntary 14 day exchange terms for eligible Oakwood cars. An exchange, not a refund.",
    intro:
      "Eligible cars bought from our Bury and Chorley showrooms include one change of mind exchange within 14 days of handover, with a 500 mile allowance and no exchange admin fee.",
    parent: { label: "14 Day Exchange Promise", href: routes.thirtyDayGuarantee },
    missing: [
      "Compliance provider sign off on the terms and website copy.",
      "Damage charge schedule agreed with the preparation centre.",
    ],
    sections: [
      {
        id: "what-this-is",
        title: "1. What this promise is",
        paragraphs: [
          "1.1 The 14 Day Exchange Promise is a voluntary offer from Oakwood Motor Company. It is in addition to your statutory rights and does not reduce them.",
          "1.2 It lets you exchange your car for another car from our stock once, if you change your mind. It is an exchange only. It is not a refund.",
        ],
      },
      {
        id: "who-can-use-it",
        title: "2. Who can use it",
        paragraphs: [
          "2.1 The promise applies to eligible used cars bought by private customers from our Bury or Chorley showroom. Eligible cars show the 14 Day Exchange badge, and we confirm eligibility on your order before you buy.",
          "2.2 It does not apply to trade sales, business purchases, cars sold as seen, or cars used for hire and reward (taxi, private hire, courier or delivery work).",
          "2.3 It does not apply if, since handover, the car has been in an accident, modified, written off by an insurer, or had its registration changed.",
          "2.4 You can use the promise once per purchase.",
        ],
      },
      {
        id: "how-to-request",
        title: "3. How to request an exchange",
        paragraphs: [
          "3.1 Submit the online Request an exchange form within 14 calendar days of taking your car home. If you can't use the form, your sales adviser will complete it with you by phone.",
          "3.2 We use the date and time you submit the form to check your request was made in time.",
          "3.3 We'll email you a confirmation and reference number straight away. Your sales adviser, or another member of the showroom team, will contact you within 1 working day to discuss replacement cars and arrange a time to bring the car back.",
        ],
      },
      {
        id: "mileage",
        title: "4. Mileage",
        paragraphs: [
          "4.1 The promise includes 500 miles above the mileage recorded at handover.",
          "4.2 Between 501 and 750 miles, you can still exchange, and each extra mile is charged at £1.00, taken off the value applied to your replacement car.",
          "4.3 Above 750 miles, the promise no longer applies.",
          "4.4 If the journey back to the showroom would take you over the allowance, contact us before you drive so we can agree how the car is returned.",
        ],
      },
      {
        id: "condition",
        title: "5. Condition",
        paragraphs: [
          "5.1 Bring back all keys, documents, the locking wheel nut and every accessory supplied with the car.",
          "5.2 We check the car against the handover condition report and photos you signed for, allowing for normal use within the mileage allowance.",
          "5.3 Damage not recorded at handover is charged at the rates in our published damage charge schedule. Missing keys or items are charged at replacement cost. We show you every charge, with photos, before you decide whether to go ahead.",
          "5.4 Any charge is taken off the value applied to your replacement car.",
        ],
      },
      {
        id: "replacement",
        title: "6. Choosing a replacement",
        paragraphs: [
          "6.1 Choose another eligible car from our available stock at Bury or Chorley. It must not be reserved or sold to someone else.",
          "6.2 We apply the price you paid for your original car towards the replacement, less any charges under clauses 4 and 5.",
          "6.3 If the replacement costs more, you pay the difference. If it costs less and you paid in full, we refund the difference to the payment method you used. If you bought on finance, see clause 7.",
          "6.4 The exchange must be completed within 7 days of us accepting your request. If no suitable car is available in that time, or you decide not to go ahead, you keep your original car and the promise ends.",
          "6.5 The replacement car does not come with a new exchange promise.",
          "6.6 There is no exchange admin fee.",
        ],
      },
      {
        id: "finance",
        title: "7. Finance",
        paragraphs: [
          "7.1 If your car is on finance, we settle your existing agreement with the lender as part of the exchange. You don't need to contact the lender yourself.",
          "7.2 Any finance for the replacement car is a new application and is subject to the lender's approval. If it is declined, you keep your original car and its existing agreement continues.",
          "7.3 If the replacement costs less, the difference reduces the amount borrowed on the new agreement. Any cash deposit you paid is applied to the new deal.",
          "7.4 We explain exactly how the old agreement is settled, the new figures and any difference before you commit.",
          "7.5 Separately, the law gives you the right to withdraw from a credit agreement within 14 days. That right is unaffected by this promise.",
        ],
      },
      {
        id: "part-exchange",
        title: "8. Part exchange",
        paragraphs: [
          "8.1 Your original part exchange has usually been sold, so it cannot be returned.",
          "8.2 We apply the agreed part exchange value to the replacement deal, and show how any equity or outstanding finance settlement is accounted for before you agree.",
        ],
      },
      {
        id: "products",
        title: "9. Products and charges",
        paragraphs: [
          "9.1 Warranty, GAP and paint protection bought with the car transfer to the replacement where the provider allows. Where they don't, they are cancelled under their own terms and offered again on the replacement.",
          "9.2 Delivery charges on the original car are not refunded.",
          "9.3 If we moved a private registration onto the car at your request, any DVLA fee to move it again is payable by you.",
          "9.4 You must keep the original car insured and taxed until we take it back, and you are responsible for any fines, penalty charges, tolls or congestion charges incurred before then.",
        ],
      },
      {
        id: "statutory-rights",
        title: "10. Your statutory rights",
        paragraphs: [
          "10.1 This promise is in addition to your statutory rights. The conditions above apply only to this voluntary offer.",
          "10.2 If the car is faulty or not as described, your rights under the Consumer Rights Act 2015 apply in full, with no charges or deductions for that fault. Use Report a fault instead of the exchange form.",
          "10.3 If you bought at a distance or off premises, your 14 day cancellation right under the Consumer Contracts Regulations 2013 is unaffected, and you can cancel in any clear way. See our distance selling terms.",
        ],
      },
      {
        id: "changes",
        title: "11. Changes",
        paragraphs: [
          "11.1 These terms apply to cars ordered while this version is published. The version in force on your order date applies to your purchase.",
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
