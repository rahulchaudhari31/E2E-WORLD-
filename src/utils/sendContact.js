/**
 * sendContact — Central contact submission helper.
 *
 * The form posts to your backend endpoint, which is responsible for actually
 * sending the email. Each submission includes the recipient inbox for the
 * company the visitor selected (see contactRecipients in data/site.js).
 *
 * Configure the API URL with VITE_CONTACT_ENDPOINT (defaults to /api/contact).
 */
import { resolveContactRecipient } from '../data/site';

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

const sendContact = async ({ name, email, phone, subject, message }) => {
  const to = resolveContactRecipient(subject);

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      name,
      email,
      phone,
      subject,
      message,
      to,
    }),
  });

  if (!response.ok) {
    throw new Error(`Contact request failed with status ${response.status}`);
  }

  return response.json().catch(() => ({ success: true }));
};

export default sendContact;
