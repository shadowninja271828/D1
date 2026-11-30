/**
 * Central business info. Update phone / WhatsApp / address here and
 * every component on the site picks it up automatically.
 */
export const SITE = {
  name: 'Trident Fitness',
  tagline: 'Strength. Stamina. Skill.',
  founded: 2019,
  phoneDisplay: '+91 98300 00000',
  phoneHref: 'tel:+919830000000',
  whatsappNumber: '919830000000', // country code + number, no "+" or spaces
  email: 'hello@tridentfitness.in',
  address: {
    line1: 'Station Road, Near Tarakeswar Railway Station',
    line2: 'Tarakeswar, Hooghly, West Bengal 712410',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Tarakeswar+Railway+Station,+West+Bengal&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Tarakeswar+Railway+Station,+West+Bengal',
  rating: { score: '4.9', count: '380+' },
  hours: [
    { day: 'Monday – Saturday', time: '5:30 AM – 10:00 PM' },
    { day: 'Sunday', time: '6:00 AM – 11:00 AM' },
    { day: 'Public holidays', time: 'Morning batch only' },
  ],
  socials: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
  grievanceOfficer: {
    name: 'Subhajit Chatterjee',
    designation: 'Data Protection & Grievance Officer',
    email: 'grievance@tridentfitness.in',
    phoneDisplay: '+91 98300 00000',
    phoneHref: 'tel:+919830000000',
    responseSlaDays: 7,
    resolutionSlaDays: 30,
    address: 'Station Road, Near Tarakeswar Railway Station, Tarakeswar, Hooghly, West Bengal 712410',
  },
  privacyNoticeVersion: '1.0 (DPDP-2023)',
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Programs', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const waLink = (
  message = `Hi Trident Fitness! I'd like to book my FREE trial session. Please share the available slots.`,
) => `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
