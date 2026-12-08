export interface InquirySubmission {
  practice: string;
  subject: string;
  name?: string;
  contact: string;
  message: string;
  source?: string;
}

const TARGET_EMAIL = "info@yeah-amsterdam.nl";
const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpvnyyb";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitInquiryOnline(payload: InquirySubmission): Promise<{ provider: string }> {
  // 1. Primary path: First-party serverless API route on yeah-amsterdam.nl (/api/contact)
  try {
    const apiRes = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...payload,
        source: payload.source || (typeof window !== "undefined" ? window.location.href : "yeah-amsterdam.nl"),
      }),
    });

    const contentType = apiRes.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const apiData = (await apiRes.json().catch(() => ({}))) as { ok?: boolean; provider?: string; error?: string };
      if (apiRes.ok && apiData.ok) {
        return { provider: apiData.provider || "api" };
      }
      // If /api/contact explicitly ran and returned 400 (validation error), surface immediately.
      if (apiRes.status === 400) {
        throw new Error(apiData.error || "Invalid submission fields.");
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message === "Invalid submission fields.") {
      throw err;
    }
    // Continue to client fallback relays when running without Vercel /api runtime (e.g. local Vite preview).
  }

  // 2. Direct Formspree fallback (public endpoint, works in both static preview & production fallback)
  try {
    const formspreeUrl =
      (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_FORMSPREE_ENDPOINT?.trim() ||
      DEFAULT_FORMSPREE_ENDPOINT;
    const trimmedContact = payload.contact.trim();
    const fsRes = await fetch(formspreeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `[YEAH Agency] ${payload.subject}`,
        ...(EMAIL_REGEX.test(trimmedContact) ? { email: trimmedContact, _replyto: trimmedContact } : {}),
        name: payload.name || "Website Visitor",
        contact: trimmedContact,
        practice: payload.practice,
        message: payload.message,
        source: payload.source || "yeah-amsterdam.nl",
      }),
    });
    const fsData = (await fsRes.json().catch(() => ({}))) as { ok?: boolean };
    if (fsRes.ok && fsData.ok !== false) {
      return { provider: "formspree-client" };
    }
  } catch {
    // Continue to optional fallback relays below
  }

  // 3. Optional client-side Web3Forms fallback if VITE_WEB3FORMS_KEY is configured
  const viteWeb3FormsKey = (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_WEB3FORMS_KEY?.trim();
  if (viteWeb3FormsKey) {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: viteWeb3FormsKey,
        subject: `[YEAH Agency] ${payload.subject}`,
        from_name: payload.name || "Website Visitor",
        practice: payload.practice,
        contact: payload.contact,
        message: `Name / Company: ${payload.name || "Website Visitor"}\nReply Contact: ${payload.contact}\nPractice: ${payload.practice}\n\n${payload.message}`,
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { success?: boolean };
    if (res.ok && data.success) {
      return { provider: "web3forms-client" };
    }
  }

  // 4. Last-resort direct FormSubmit fallback (subject to third-party uptime)
  const fallbackRes = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `[YEAH Agency] ${payload.subject}`,
      _template: "table",
      _captcha: "false",
      practice: payload.practice,
      subject: payload.subject,
      name: payload.name || "Website Visitor",
      contact: payload.contact,
      message: payload.message,
      source: payload.source || "yeah-amsterdam.nl",
    }),
  });

  const fallbackData = (await fallbackRes.json().catch(() => ({}))) as {
    success?: boolean | string;
    message?: string;
  };
  if (fallbackRes.ok && (fallbackData.success === true || fallbackData.success === "true")) {
    return { provider: "formsubmit-client" };
  }

  throw new Error(fallbackData.message || "Online email relay is temporarily unavailable.");
}
