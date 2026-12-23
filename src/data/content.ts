/** Vehicles picked out on the home page, by slug. Change these when the stock changes. */
export const homepage = {
  lead: 'mercedes-benz-c-class-2022',
  strip: ['toyota-prius-2023', 'land-rover-defender-110-2020', 'honda-hr-v-2022', 'toyota-alphard-2024'],
};

export const faqs = [
  { q: 'How can I enquire about a vehicle?', a: 'Open the vehicle page and choose “Enquire about this vehicle”. The form already knows which vehicle you mean. You can also prepare a WhatsApp message with the vehicle details filled in.' },
  { q: 'Can I arrange a test drive?', a: 'Yes, you can request one from any vehicle page or the test drive page. Give a preferred date and time. The test drive is only booked once the team confirms it with you.' },
  { q: 'Are the listed prices negotiable?', a: 'Ask about the vehicle you are interested in. The team can tell you whether the price is fixed and what it includes, such as registration or taxes.' },
  { q: 'Can I request vehicle financing?', a: 'You can ask for help with financing and use the calculator for a rough monthly figure. Rates, terms and approval are decided by the lender you apply to.' },
  { q: 'Do you accept vehicle exchanges?', a: 'You can send the details of your current vehicle for a trade-in valuation. The final figure needs an inspection and confirmation.' },
  { q: 'How can I inspect a vehicle?', a: 'Contact the team to arrange a visit. We suggest going in daylight and bringing a mechanic you trust.' },
  { q: 'How can I confirm availability?', a: 'Each vehicle shows a status: Available, Reserved, Sold or Coming Soon. Check with the team before you travel, because a vehicle can be reserved between updates.' },
  { q: 'What should I check before purchasing?', a: 'Match the chassis and engine numbers to the registration documents, ask for service records, check for outstanding finance, and take a test drive. For hybrids and electric vehicles, ask for a battery health reading.' },
];

/** Written for this design. Replace with verified reviews, then remove the label in Testimonials.astro. */
export const testimonials = [
  { quote: 'I compared three hybrids on my phone before I rang anyone. By the time I visited, I only had two questions left.', who: 'Sample customer, hybrid hatchback' },
  { quote: 'Seeing the van drawn next to our old one settled it. We knew it would fit the gate before we went to look.', who: 'Sample customer, passenger van' },
  { quote: 'They told me what they did not know about the car as plainly as what they did.', who: 'Sample customer, used sedan' },
];

export const steps = [
  { n: '01', title: 'Discover', text: 'Explore available vehicles.' },
  { n: '02', title: 'Explore', text: 'Review specifications, photos and pricing.' },
  { n: '03', title: 'Connect', text: 'Contact the team and arrange an inspection or test drive.' },
  { n: '04', title: 'Drive away', text: 'Complete the purchase process and arrange handover.' },
];

export const reasons = [
  { title: 'Every detail, up front', text: 'Price, mileage, condition and status are on every card. If something is not known, the page says so.' },
  { title: 'Plain answers', text: 'Ask on the form, by phone or on WhatsApp. Your question arrives with the vehicle attached.' },
  { title: 'Help choosing', text: 'Tell us how you drive, who you carry and where you park. We start from that, not from what is in the front row.' },
  { title: 'Support to the handover', text: 'Inspection, test drive, financing questions, paperwork: one team follows it through with you.' },
];
