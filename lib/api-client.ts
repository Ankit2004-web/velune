import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export type BirthdayDto = {
  id: string;
  slug: string;
  recipientName: string;
  themeId: string | null;
  configuration: BirthdayConfig;
  status: string;
  publishedAt: string | null;
  expiresAt: string | null;
  sharePath: string;
  passcodeEnabled: boolean;
  viewCount: number;
  reactionCount: number;
  scheduledAt: string | null;
};

export type SessionDto = {
  id: string;
  email: string | null;
  name: string | null;
  image: string | null;
  role: string;
  plan: string;
  isGuest: boolean;
  isAdmin: boolean;
  googleEnabled: boolean;
};

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

export const api = {
  getSession: () => request<{ user: SessionDto | null; googleEnabled: boolean }>("/api/auth/session"),
  requestMagicLink: (email: string, next?: string) =>
    request<{ verifyUrl?: string; emailed: boolean }>("/api/auth/magic-link", {
      method: "POST",
      body: JSON.stringify({ email, next }),
    }),
  signOut: () => request<{ ok: boolean }>("/api/auth/signout", { method: "POST" }),
  listBirthdays: () => request<{ birthdays: BirthdayDto[] }>("/api/birthdays"),
  createBirthday: () => request<{ birthday: BirthdayDto }>("/api/birthdays", { method: "POST" }),
  getBirthday: (id: string) => request<{ birthday: BirthdayDto }>(`/api/birthdays/${id}`),
  saveBirthday: (id: string, configuration: BirthdayConfig) =>
    request<{ birthday: BirthdayDto }>(`/api/birthdays/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ configuration }),
    }),
  publishBirthday: (id: string, passcode?: string) =>
    request<{ birthday: BirthdayDto }>(`/api/birthdays/${id}/publish`, {
      method: "POST",
      body: JSON.stringify({ passcode }),
    }),
  deleteBirthday: (id: string) => request<{ birthday: BirthdayDto }>(`/api/birthdays/${id}`, { method: "DELETE" }),
  duplicateBirthday: (id: string) =>
    request<{ birthday: BirthdayDto }>(`/api/birthdays/${id}/duplicate`, { method: "POST" }),
  scheduleBirthday: (id: string, scheduledAt: string, timezone?: string) =>
    request<{ birthday: BirthdayDto }>(`/api/birthdays/${id}/schedule`, {
      method: "POST",
      body: JSON.stringify({ scheduledAt, timezone }),
    }),
  createOrder: (planId: string, birthdayId?: string) =>
    request<{
      orderId: string;
      amount: number;
      currency: string;
      keyId: string | null;
      localCheckout: boolean;
    }>("/api/payments/order", {
      method: "POST",
      body: JSON.stringify({ planId, birthdayId }),
    }),
  simulatePayment: (orderId: string) =>
    request<{ ok: boolean; plan: string }>("/api/payments/simulate", {
      method: "POST",
      body: JSON.stringify({ orderId }),
    }),
  uploadPhoto: async (file: File, birthdayId?: string) => {
    const form = new FormData();
    form.set("file", file);
    if (birthdayId) form.set("birthdayId", birthdayId);
    return request<{ media: { id: string; url: string; mediaType: string } }>("/api/media/upload", {
      method: "POST",
      body: form,
    });
  },
  uploadVoice: async (file: File, birthdayId?: string) => {
    const form = new FormData();
    form.set("file", file);
    form.set("kind", "audio");
    if (birthdayId) form.set("birthdayId", birthdayId);
    return request<{ media: { id: string; url: string; mediaType: string } }>("/api/media/upload", {
      method: "POST",
      body: form,
    });
  },
  getPublic: (slug: string) =>
    request<{
      locked: boolean;
      countdown: boolean;
      expired: boolean;
      slug: string;
      recipientName: string;
      themeId: string | null;
      unlocksAt?: string;
      configuration?: BirthdayConfig;
    }>(`/api/public/birthday/${slug}`),
  unlock: (slug: string, passcode: string) =>
    request<{
      locked: boolean;
      slug: string;
      recipientName: string;
      themeId: string | null;
      configuration: BirthdayConfig;
    }>(`/api/public/birthday/${slug}/unlock`, {
      method: "POST",
      body: JSON.stringify({ passcode }),
    }),
  recordView: (slug: string) =>
    request<{ ok: boolean }>(`/api/public/birthday/${slug}/view`, { method: "POST" }),
  reportBirthday: (slug: string, reason?: string) =>
    request<{ ok: boolean }>(`/api/public/birthday/${slug}/report`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    }),
  sendReaction: (slug: string, reaction: "heart" | "celebrate" | "thanks") =>
    request<{ ok: boolean }>(`/api/public/birthday/${slug}/reaction`, {
      method: "POST",
      body: JSON.stringify({ reaction }),
    }),
  uploadVideo: async (file: File, birthdayId?: string) => {
    const form = new FormData();
    form.set("file", file);
    form.set("kind", "video");
    if (birthdayId) form.set("birthdayId", birthdayId);
    return request<{ media: { id: string; url: string; mediaType: string; posterUrl?: string } }>("/api/media/upload", {
      method: "POST",
      body: form,
    });
  },
  draftLetter: (input: { name: string; relationship: BirthdayConfig["recipient"]["relationship"]; memories: string[]; tone?: "warm" | "playful" | "formal" }) =>
    request<{ draft: string; source: string }>("/api/ai/assist?kind=letter", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  suggestTheme: (input: { relationship: BirthdayConfig["recipient"]["relationship"]; vibe?: string }) =>
    request<{ suggestions: { slug: string; name: string; premium: boolean; reason: string }[] }>("/api/ai/assist?kind=theme", {
      method: "POST",
      body: JSON.stringify(input),
    }),
  inviteCollaborator: (id: string, email: string, name?: string) =>
    request<{ inviteUrl: string }>(`/api/birthdays/${id}/collaborators`, {
      method: "POST",
      body: JSON.stringify({ email, name }),
    }),
  listCollaborators: (id: string) =>
    request<{
      collaborators: {
        id: string;
        email: string;
        status: string;
        contributions: { id: string; kind: string; status: string; payload: string }[];
      }[];
    }>(`/api/birthdays/${id}/collaborators`),
  reviewContribution: (birthdayId: string, contributionId: string, decision: "approved" | "rejected") =>
    request<{ contribution: { id: string; status: string } }>(
      `/api/birthdays/${birthdayId}/contributions/${contributionId}`,
      { method: "POST", body: JSON.stringify({ decision }) },
    ),
  saveTemplate: (birthdayId: string, name?: string) =>
    request<{ template: { id: string; name: string; themeId: string | null } }>("/api/templates", {
      method: "POST",
      body: JSON.stringify({ birthdayId, name }),
    }),
  listTemplates: () =>
    request<{ templates: { id: string; name: string; themeId: string | null; createdAt: string }[] }>("/api/templates"),
  useTemplate: (id: string) =>
    request<{ birthday: BirthdayDto }>(`/api/templates/${id}/use`, { method: "POST" }),
  attachDomain: (birthdayId: string, host: string) =>
    request<{ domain: { id: string; host: string; status: string } }>("/api/domains", {
      method: "POST",
      body: JSON.stringify({ birthdayId, host }),
    }),
  listDomains: () =>
    request<{ domains: { id: string; host: string; status: string; birthdayId: string | null }[] }>("/api/domains"),
  exportBirthday: (id: string) =>
    request<{ job: { id: string; status: string; result: { href?: string } | null; error: string | null } }>(
      `/api/birthdays/${id}/export`,
      { method: "POST" },
    ),
  getAnalytics: () =>
    request<{
      analytics: {
        created: number;
        published: number;
        views: number;
        reactions: number;
        publishConversion: number;
        themes: { themeId: string | null; count: number }[];
        funnel: { created: number; published: number; viewed: number; reacted: number };
      };
    }>("/api/analytics"),
};
