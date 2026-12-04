/**
 * Central business info. Update phone / WhatsApp / address here and
 * every component on the site picks it up automatically.
 */
export const SITE = {
  name: 'IronPeak Fitness',
  tagline: 'Strength. Stamina. Skill.',
  founded: 2019,
  phoneDisplay: '+91 97418 52963',
  phoneHref: 'tel:+919741852963',
  whatsappNumber: '919741852963', // country code + number, no "+" or spaces
  email: 'hello@ironpeakfit.in',
  address: {
    line1: '42 Cedar Plaza, 2nd Floor, Paud Road',
    line2: 'Kothrud, Pune, Maharashtra 411038',
  },
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Vanaz+Metro+Station,+Kothrud,+Pune&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Vanaz+Metro+Station,+Kothrud,+Pune',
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
    name: 'Rohan Kulkarni',
    designation: 'Data Protection & Grievance Officer',
    email: 'privacy@ironpeakfit.in',
    phoneDisplay: '+91 97418 52963',
    phoneHref: 'tel:+919741852963',
    responseSlaDays: 7,
    resolutionSlaDays: 30,
    address: '42 Cedar Plaza, 2nd Floor, Paud Road, Kothrud, Pune, Maharashtra 411038',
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
  message = "Hi IronPeak Fitness, I'd like to book a free trial session.",
) => `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`
