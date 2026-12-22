import emailjs from '@emailjs/browser';

/**
 * Sends a client enquiry to Arpit's inbox through EmailJS.
 *
 * The IDs below are public by design (they ship in the browser bundle) and can be
 * overridden with VITE_EMAILJS_* variables (see .env.example).
 *
 * In the EmailJS template, use {{from_name}}, {{from_email}}, {{subject}} and {{message}},
 * and set the template's "Reply To" field to {{reply_to}} so hitting Reply in Gmail
 * goes straight back to the client.
 */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_1s453ob';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_eafayih';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'nEhK9DZwqWBCz0XUF';

export interface Enquiry {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
}

export async function sendEnquiry(e: Enquiry): Promise<void> {
  // Fold the extra fields into the message so they arrive even if the
  // EmailJS template only knows about {{message}}.
  const details = [
    e.projectType && `Project type: ${e.projectType}`,
    e.budget && `Budget: ${e.budget}`,
    e.company && `Company / site: ${e.company}`,
  ]
    .filter(Boolean)
    .join('\n');

  await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: e.name,
      from_email: e.email,
      reply_to: e.email,
      subject: `Portfolio enquiry from ${e.name}${e.projectType ? ` — ${e.projectType}` : ''}`,
      company: e.company,
      project_type: e.projectType,
      budget: e.budget,
      message: details ? `${details}\n\n${e.message}` : e.message,
    },
    { publicKey: PUBLIC_KEY }
  );
}
