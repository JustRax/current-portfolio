import type { ContactField } from "@/types";

/**
 * Contact form fields. The form UI and the server-side validation in lib/contact.ts both read
 * this list, so adding a field here adds it to the form, the validation, and the email.
 * Keep a field named "email" if you want replies to go to the sender.
 */
export const contactFields: ContactField[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    maxLength: 100,
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    maxLength: 254,
    autoComplete: "email",
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    required: true,
    maxLength: 150,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    required: true,
    minLength: 10,
    maxLength: 3000,
  },
];
