export interface Web3FormsPayload {
  name: string;
  email: string;
  mobileNumber: string;
  message: string;
  subject?: string;
}

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Submits a contact form inquiry directly to Web3Forms from the browser.
 * Requires NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY to be embedded at build time.
 */
export async function submitToWeb3Forms({
  name,
  email,
  mobileNumber,
  message,
  subject,
}: Web3FormsPayload): Promise<void> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    throw new Error(
      "Contact form is not configured (missing NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY)."
    );
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPhone = mobileNumber.trim();
  const trimmedMessage = message.trim();
  const trimmedSubject = subject?.trim();

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: trimmedSubject || `New Contact Form Message from ${trimmedName}`,
      from_name: trimmedName,
      name: trimmedName,
      email: trimmedEmail,
      replyto: trimmedEmail,
      phone: trimmedPhone,
      message: trimmedMessage,
    }),
  });

  let data: { success?: boolean; message?: string } = {};
  try {
    data = await res.json();
  } catch {
    // Non-JSON response will fall back to generic HTTP error handling below.
  }

  if (!res.ok || !data.success) {
    throw new Error(
      data.message || "Failed to send message. Please try again."
    );
  }
}
