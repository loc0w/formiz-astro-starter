// Edit this file to make the starter yours. Everything on the pages reads from here.

export const site = {
  name: 'Northbeam Studio',
  tagline: 'Websites that bring in customers.',
  description:
    'A small design and development studio building fast, conversion-focused websites for growing businesses.',
  email: 'hello@example.com',
  phone: '+1 (555) 010-0199',
  location: 'Remote · Worldwide',
  // Promise shown next to the contact form. Keep it honest.
  responseTime: 'We reply within one business day.',
};

export const formiz = {
  // Set PUBLIC_FORMIZ_ACCESS_KEY in .env (see .env.example) or in your host's dashboard.
  accessKey: import.meta.env.PUBLIC_FORMIZ_ACCESS_KEY as string | undefined,
  endpoint: 'https://api.formiz.app/submit',
  // Subject line of the notification email you receive.
  subject: 'New project inquiry',
  // Used when JavaScript is off: the visitor lands here after submitting.
  thankYouPath: '/thanks',
};

export const services = [
  {
    title: 'Website design',
    text: 'Clear, modern sites built around one goal: turning visitors into conversations.',
  },
  {
    title: 'Development',
    text: 'Fast static sites with Astro. No plugins to update, nothing to hack, great Core Web Vitals.',
  },
  {
    title: 'Conversion & SEO',
    text: 'Copy, structure and technical SEO that help the right people find you and get in touch.',
  },
];

// Options for the "What do you need?" field. Each answer arrives with the lead.
export const projectTypes = ['New website', 'Redesign', 'Landing page', 'SEO', 'Something else'];

export const budgets = ['Under $3k', '$3k–10k', '$10k–25k', '$25k+', 'Not sure yet'];

export const testimonials = [
  {
    quote: 'Our new site paid for itself in the first month. Inquiries doubled and they are better qualified.',
    name: 'Maya Lin',
    role: 'Founder, Lin & Co. Interiors',
  },
  {
    quote: 'Fast, clear communication and a website our team can actually edit. Highly recommended.',
    name: 'Daniel Ortega',
    role: 'Marketing lead, Fieldwork Coffee',
  },
];

export const faqs = [
  {
    q: 'How long does a project take?',
    a: 'Most websites launch in 3 to 6 weeks, depending on content and scope.',
  },
  {
    q: 'Can I edit the site myself?',
    a: 'Yes. Content lives in simple files, or we connect a CMS if you prefer.',
  },
  {
    q: 'What happens after I send the form?',
    a: 'We read every message ourselves and reply with next steps, usually within one business day.',
  },
];
