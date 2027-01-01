export interface ConsumerGuide {
  slug: string;
  title: string;
  short: string;
  category: string;
  reviewed: string;
  intro: string;
  checks: { title: string; detail: string }[];
  takeaway: string;
  sources: { name: string; url: string }[];
}
export const consumerGuides: ConsumerGuide[] = [
  {
    slug: "check-a-social-media-offer",
    title: "Found a deal on social media? Check the offer before you click",
    short: "Trace the seller, check the exact product and take the urgency out of your decision.",
    category: "Retailers & advertising",
    reviewed: "2027-01-01",
    intro: "You spot an attractive offer while scrolling. The image looks familiar, the price is tempting and the countdown suggests there is no time to think. Before you buy, separate the advertisement from the business behind it.",
    checks: [
      { title: "Find the seller independently.", detail: "Open the retailer's known website yourself rather than taking the advert as proof of identity. Check whether the same offer exists there and whether the business details and destination domain agree." },
      { title: "Compare the exact item.", detail: "A familiar photo can conceal a different model, condition or bundle. Compare model numbers, shipping, accessories and the final total, not just the headline price." },
      { title: "Do not buy because a timer says so.", detail: "Artificial urgency is a reason to pause. Save the offer and return to it after you have looked at independent evidence. A sponsored placement, follower count or familiar logo is not verification." },
      { title: "Keep payment details private.", detail: "Do not enter payment details just to unlock a deal, and never provide one-time authentication codes to a seller or someone contacting you unexpectedly. If you have already handed over details and suspect fraud, contact your payment provider promptly." },
    ],
    takeaway: "A bargain is not a bargain if you cannot establish what you are buying and from whom. Uncertainty deserves investigation, not an automatic accusation.",
    sources: [
      {name:"CCPC — Scrolling Smart: Check Before You Click",url:"https://www.ccpc.ie/news-and-media/news/article/2026/03/17/scrolling-smart--check-before-you-click"},
      {name:"CCPC — Fake online shops",url:"https://www.ccpc.ie/manage-your-money/scams-and-frauds/common-scams/fake-online-shops"},
    ],
  },
  {
    slug: "connected-device-privacy",
    title: "Before buying a connected device, ask these four questions",
    short: "Consider what it collects, how it gets updates, and what works without the internet.",
    category: "Connected products",
    reviewed: "2027-01-01",
    intro: "A camera, speaker or smart appliance can be useful, but a connected product is also software. Its relationship with your household may continue for years after purchase. Look beyond its features.",
    checks: [
      {title:"What does it need to know?",detail:"Read the manufacturer's privacy information. Ask whether it requires a microphone, camera, account or location for the function you want, what is optional and whether controls are available. Do not assume a privacy feature exists just because a product is marketed as secure."},
      {title:"How long will it receive security updates?",detail:"Look for an explicit support end date and the update method. If the manufacturer cannot answer, treat the lifetime cost and risk as uncertain. Keeping connected equipment updated can help address discovered vulnerabilities."},
      {title:"What happens if the internet goes away?",detail:"Check documentation for local operation, offline behaviour and what a cloud outage means. Separate essential household functions from optional convenience features."},
      {title:"Can you hand it on safely?",detail:"Check the supported process for removing account access, clearing personal information and factory resetting before resale or disposal. Prefer clear controls and an official support channel."},
    ],
    takeaway:"A useful device should fit your needs, privacy expectations and maintenance budget. These questions help you compare, not certify, products.",
    sources:[
      {name:"UK National Cyber Security Centre — Smart devices: using them safely in your home",url:"https://www.ncsc.gov.uk/guidance/smart-devices-in-the-home"},
      {name:"UK National Cyber Security Centre — Protect your devices",url:"https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-devices"},
    ],
  },
  {
    slug: "subscription-cost",
    title: "The price tag is only the beginning: check subscription costs",
    short: "Work out the ongoing cost and what you lose if you stop paying.",
    category: "Household spending",
    reviewed: "2027-01-01",
    intro: "An inexpensive product may depend on a paid service. A free trial may turn into a recurring payment. Knowing the full cost and the terms before checkout can help you make a better decision.",
    checks:[
      {title:"Find out the renewal price and date.",detail:"Look for the amount, renewal interval and when the first payment is due. A trial or introductory period can make the headline price look lower than the amount you will actually spend."},
      {title:"Compare over the time you expect to own it.",detail:"Add likely service charges to the hardware price and unavoidable extras. As an illustrative example, €79 plus €8 a month is €367 over three years, before any other charges. Use the actual quoted terms for your own comparison."},
      {title:"Know what remains without a subscription.",detail:"Ask which functions stop if you cancel, whether existing records remain accessible and whether you can export them. Check for notice periods or minimum terms."},
      {title:"Keep a record and know how to cancel.",detail:"Save the checkout terms and confirmation. If you do not want automatic renewal, make a reminder and follow the provider's cancellation instructions. If charges continue unexpectedly, contact the provider and your bank or payment provider for advice."},
    ],
    takeaway:"A subscription is not necessarily a bad deal. An unclear recurring commitment is. Compare what you get, what you pay and what you can keep using.",
    sources:[{name:"CCPC — Other scams, including subscription traps",url:"https://www.ccpc.ie/manage-your-money/scams-and-frauds/common-scams/other-scams"}],
  },
  {
    slug:"repairability-and-support",
    title:"Will it still be useful in five years? Buy for the long term",
    short:"Explore repair options, support, running costs and product identification before purchasing.",
    category:"Product lifetime",
    reviewed: "2027-01-01",
    intro:"The cheapest appliance is not always the least expensive appliance to own. A product that is easy to maintain or repair may offer better value, but there is no single measure that proves longevity.",
    checks:[
      {title:"Ask what can be repaired.",detail:"Look for model-specific information about spare parts, availability, estimated cost and repair routes. Check whether ordinary wear items can be replaced, and whether maintenance requires specialised service."},
      {title:"Look at real running costs.",detail:"Compare energy labels where relevant, consumables, replacement filters, batteries and any required service charge. Use the same estimated ownership period for every model."},
      {title:"Separate a warranty from product life.",detail:"Read the warranty conditions, exclusions and claim process. Ask who provides repairs and what happens outside the warranty. If buying from a business in Ireland, consumer rights may apply separately from any commercial warranty; consult the CCPC for your circumstances."},
      {title:"Check the exact product identifier.",detail:"Use the model number or other identifying details to check the manufacturer's official information. The EU's Safety Gate lists reported dangerous non-food products; absence from the portal is not proof of safety."},
    ],
    takeaway:"Buy for the life you expect to get from the product, not just for the price at the till. If important support information is missing, factor that uncertainty into your decision.",
    sources:[
      {name:"CCPC — Green claims and repairability information",url:"https://www.ccpc.ie/consumer-advice/consumer-rights/buying-goods/green-claims"},
      {name:"CCPC — Guarantees and warranties",url:"https://www.ccpc.ie/consumer-advice/consumer-rights/buying-goods/guarantees-and-warranties"},
      {name:"European Commission — Product safety and Safety Gate",url:"https://commission.europa.eu/topics/business-and-industry/product-safety_en"},
    ],
  },
];
