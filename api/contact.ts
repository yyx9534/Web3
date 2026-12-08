interface ApiRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: Record<string, unknown>) => void;
  end: (body?: string) => void;
}

interface InquiryPayload {
  practice?: string;
  subject?: string;
  name?: string;
  contact?: string;
  message?: string;
  source?: string;
  category?: string;
  tier?: string;
}

const TARGET_EMAIL = "info@yeah-amsterdam.nl";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const cleanText = (value: unknown, maxLen: number): string => {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, maxLen);
};

const escapeHtml = (input: string): string =>
  input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const parseBody = (raw: unknown): InquiryPayload => {
  if (!raw) return {};
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw) as InquiryPayload;
    } catch {
      return {};
    }
  }
  if (typeof raw === "object") {
    return raw as InquiryPayload;
  }
  return {};
};

async function sendViaResend(data: {
  practice: string;
  subject: string;
  name: string;
  contact: string;
  message: string;
  source: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() || "YEAH Agency Website <onboarding@resend.dev>";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || TARGET_EMAIL;
  const replyTo = EMAIL_REGEX.test(data.contact) ? data.contact : undefined;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141413; max-width: 640px;">
      <h2 style="margin: 0 0 16px; border-bottom: 1px solid #e5e2dc; padding-bottom: 10px;">
        New Inquiry · ${escapeHtml(data.subject)}
      </h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; color: #666; width: 150px;"><strong>Practice / Category</strong></td><td>${escapeHtml(data.practice)}</td></tr>
        <tr><td style="padding: 6px 0; color: #666;"><strong>Name / Company</strong></td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #666;"><strong>Reply Contact</strong></td><td>${escapeHtml(data.contact)}</td></tr>
        <tr><td style="padding: 6px 0; color: #666;"><strong>Source</strong></td><td>${escapeHtml(data.source)}</td></tr>
      </table>
      <div style="background: #f6f4ef; padding: 14px; border-left: 3px solid #d94e28; white-space: pre-wrap; font-size: 14px; line-height: 1.55;">
${escapeHtml(data.message)}
      </div>
    </div>
  `.trim();

  const text = [
    `Subject: ${data.subject}`,
    `Practice: ${data.practice}`,
    `Name / Company: ${data.name}`,
    `Reply Contact: ${data.contact}`,
    `Source: ${data.source}`,
    "",
    "Message:",
    data.message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject: `[YEAH Agency] ${data.subject}`,
      html,
      text,
    }),
  });

  return res.ok;
}

async function sendViaWeb3Forms(data: {
  practice: string;
  subject: string;
  name: string;
  contact: string;
  message: string;
  source: string;
}): Promise<boolean> {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (!accessKey) return false;

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": "YEAH-Amsterdam-Contact/1.0 (+https://yeah-amsterdam.nl)",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `[YEAH Agency] ${data.subject}`,
      from_name: data.name || "Website Visitor",
      ...(EMAIL_REGEX.test(data.contact) ? { email: data.contact, replyto: data.contact } : {}),
      practice: data.practice,
      contact: data.contact,
      source: data.source,
      message: `Name / Company: ${data.name}\nReply Contact: ${data.contact}\nPractice: ${data.practice}\nSource: ${data.source}\n\n${data.message}`,
    }),
  });

  if (!res.ok) return false;
  const json = (await res.json().catch(() => ({}))) as { success?: boolean };
  return Boolean(json.success);
}

const DEFAULT_FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpvnyyb";

async function sendViaFormspree(data: {
  practice: string;
  subject: string;
  name: string;
  contact: string;
  message: string;
  source: string;
}): Promise<boolean> {
  const rawEndpoint = process.env.FORMSPREE_ENDPOINT?.trim() || DEFAULT_FORMSPREE_ENDPOINT;
  if (!rawEndpoint) return false;

  const endpoint = rawEndpoint.startsWith("https://formspree.io/")
    ? rawEndpoint
    : /^[A-Za-z0-9]{6,20}$/.test(rawEndpoint)
    ? `https://formspree.io/f/${rawEndpoint}`
    : "";
  if (!endpoint) return false;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `[YEAH Agency] ${data.subject}`,
      ...(EMAIL_REGEX.test(data.contact) ? { email: data.contact, _replyto: data.contact } : {}),
      name: data.name,
      contact: data.contact,
      practice: data.practice,
      message: data.message,
      source: data.source,
    }),
  });

  return res.ok;
}

async function sendViaWebhook(data: {
  practice: string;
  subject: string;
  name: string;
  contact: string;
  message: string;
  source: string;
}): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl || !webhookUrl.startsWith("https://")) return false;

  const text = `[YEAH Agency Inquiry]\nSubject: ${data.subject}\nPractice: ${data.practice}\nName: ${data.name}\nContact: ${data.contact}\nSource: ${data.source}\n\n${data.message}`;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      content: text,
      msg_type: "text",
      ...data,
    }),
  });

  return res.ok;
}

async function sendViaFormSubmitFallback(data: {
  practice: string;
  subject: string;
  name: string;
  contact: string;
  message: string;
  source: string;
}): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: "POST",
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://yeah-amsterdam.nl",
        Referer: "https://yeah-amsterdam.nl/",
      },
      body: JSON.stringify({
        _subject: `[YEAH Agency] ${data.subject}`,
        _template: "table",
        _captcha: "false",
        practice: data.practice,
        subject: data.subject,
        name: data.name,
        contact: data.contact,
        message: data.message,
        source: data.source,
      }),
    });

    if (!res.ok) return false;
    const json = (await res.json().catch(() => ({}))) as { success?: boolean | string };
    return json.success === true || json.success === "true";
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = parseBody(req.body);
  const contact = cleanText(body.contact, 240);
  const message = cleanText(body.message, 8000);

  if (!contact || !message) {
    return res.status(400).json({
      ok: false,
      error: "Contact details and project brief are required.",
    });
  }

  const normalized = {
    practice: cleanText(body.practice || body.tier || body.category || "video-production", 180),
    subject: cleanText(body.subject || "Project Inquiry", 200).replace(/[\r\n]/g, " "),
    name: cleanText(body.name || "Website Visitor", 180),
    contact,
    message,
    source: cleanText(body.source || "yeah-amsterdam.nl", 120),
  };

  // Try configured reliable providers in order; fire optional webhook as notification if also set.
  try {
    const deliveredViaWebhook = await sendViaWebhook(normalized).catch(() => false);

    if (await sendViaResend(normalized).catch(() => false)) {
      return res.status(200).json({ ok: true, provider: "resend" });
    }

    if (await sendViaWeb3Forms(normalized).catch(() => false)) {
      return res.status(200).json({ ok: true, provider: "web3forms" });
    }

    if (await sendViaFormspree(normalized).catch(() => false)) {
      return res.status(200).json({ ok: true, provider: "formspree" });
    }

    if (deliveredViaWebhook) {
      return res.status(200).json({ ok: true, provider: "webhook" });
    }

    if (await sendViaFormSubmitFallback(normalized)) {
      return res.status(200).json({ ok: true, provider: "formsubmit" });
    }
  } catch {
    // Fall through to structured 503 response
  }

  return res.status(503).json({
    ok: false,
    error: "Online email relay temporarily unavailable.",
  });
}
