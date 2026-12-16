import {
  ANALYTICS_SERIES_12M,
  ANNOUNCEMENTS,
  DEMO_USER,
  INITIAL_CONTRACTS,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  INITIAL_SERVICES,
  INITIAL_TICKETS,
  type ClientContract,
  type ClientInvoice,
  type ClientReport,
  type ClientService,
  type ClientTicket,
  type PortalNotification,
} from "@/lib/mock/portal-data";
import type { TicketCreateValues } from "@/lib/validation/schemas";

interface PortalStore {
  user: typeof DEMO_USER & { emailNotifications: boolean; securityAlerts: boolean };
  tickets: ClientTicket[];
  services: ClientService[];
  invoices: ClientInvoice[];
  contracts: ClientContract[];
  reports: ClientReport[];
  notifications: PortalNotification[];
  contactSubmissions: Array<{ id: string; createdAt: string; fullName: string; email: string; solution: string }>;
  newsletterSubscribers: string[];
}

// Singleton store in server memory (remplaçable par Prisma/PostgreSQL via cette couche repository)
const globalStore = globalThis as unknown as { __agdalStore?: PortalStore };

function getStore(): PortalStore {
  if (!globalStore.__agdalStore) {
    globalStore.__agdalStore = {
      user: { ...DEMO_USER, emailNotifications: true, securityAlerts: true },
      tickets: [...INITIAL_TICKETS],
      services: [...INITIAL_SERVICES],
      invoices: [...INITIAL_INVOICES],
      contracts: [...INITIAL_CONTRACTS],
      reports: [...INITIAL_REPORTS],
      notifications: [...INITIAL_NOTIFICATIONS],
      contactSubmissions: [],
      newsletterSubscribers: [],
    };
  }
  return globalStore.__agdalStore;
}

export const portalRepository = {
  getDashboardSnapshot() {
    const store = getStore();
    return {
      user: store.user,
      tickets: store.tickets,
      services: store.services,
      invoices: store.invoices,
      contracts: store.contracts,
      reports: store.reports,
      notifications: store.notifications,
      analytics: ANALYTICS_SERIES_12M,
      announcements: ANNOUNCEMENTS,
    };
  },

  createTicket(input: TicketCreateValues): ClientTicket {
    const store = getStore();
    const num = 1248 + store.tickets.length - INITIAL_TICKETS.length;
    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR");
    const iconType: ClientTicket["iconType"] =
      input.category.includes("Cloud")
        ? "cloud"
        : input.category.includes("Cybersécurité")
        ? "shield"
        : input.category.includes("Réseau")
        ? "laptop"
        : "headset";

    const ticket: ClientTicket = {
      id: `tk-${num}`,
      code: `#TK-2026-${num}`,
      title: input.title,
      category: input.category,
      priority: input.priority,
      status: "En attente",
      createdAt: dateStr,
      iconType,
      description: input.description,
      messages: [
        {
          id: `msg-${Date.now()}`,
          author: store.user.name,
          role: "client",
          createdAt: `${dateStr} ${now.toTimeString().slice(0, 5)}`,
          body: input.description,
        },
      ],
    };
    store.tickets.unshift(ticket);
    return ticket;
  },

  replyToTicket(ticketId: string, body: string): ClientTicket | null {
    const store = getStore();
    const ticket = store.tickets.find((t) => t.id === ticketId);
    if (!ticket) return null;
    const now = new Date();
    ticket.messages.push({
      id: `msg-${Date.now()}`,
      author: store.user.name,
      role: "client",
      createdAt: `${now.toLocaleDateString("fr-FR")} ${now.toTimeString().slice(0, 5)}`,
      body,
    });
    if (ticket.status === "Résolu") {
      ticket.status = "En cours";
    }
    return ticket;
  },

  getInvoice(id: string) {
    return getStore().invoices.find((i) => i.id === id) ?? null;
  },

  getReport(id: string) {
    return getStore().reports.find((r) => r.id === id) ?? null;
  },

  updateProfile(data: {
    name: string;
    company: string;
    phone: string;
    emailNotifications: boolean;
    securityAlerts: boolean;
  }) {
    const store = getStore();
    store.user = { ...store.user, ...data };
    return store.user;
  },

  saveContactSubmission(payload: { fullName: string; email: string; solution: string }) {
    const store = getStore();
    const entry = {
      id: `cnt-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...payload,
    };
    store.contactSubmissions.push(entry);
    return entry;
  },

  saveNewsletter(email: string) {
    const store = getStore();
    if (!store.newsletterSubscribers.includes(email.toLowerCase())) {
      store.newsletterSubscribers.push(email.toLowerCase());
    }
    return { subscribed: true };
  },
};
