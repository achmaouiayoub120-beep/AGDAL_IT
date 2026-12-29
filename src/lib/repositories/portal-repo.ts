import type {
  AnalyticsPoint,
  ClientContract,
  ClientInvoice,
  ClientReport,
  ClientService,
  ClientTicket,
  PortalNotification,
} from "@/lib/mock/portal-data";
import type { SessionUser } from "@/lib/auth/session";
import { getPortalUsers } from "@/lib/auth/users";
import type { TicketCreateValues } from "@/lib/validation/schemas";

/**
 * Données portail scopées par propriétaire (email du compte connecté).
 * Aucune donnée de démonstration : AGDAL IT est en pré-création, donc
 * services/factures/contrats/rapports sont des états vides honnêtes.
 * Seuls les tickets créés par le compte lui-même existent, en mémoire
 * serveur (perdus au redémarrage — pas de base de données à ce stade).
 * Un admin voit les tickets de tous les comptes ; un client uniquement
 * les siens. L'ownership est vérifiée ici, côté serveur, jamais côté client.
 */
interface OwnedTicket {
  ownerEmail: string;
  ticket: ClientTicket;
}

interface ProfilePrefs {
  company: string;
  phone: string;
  emailNotifications: boolean;
  securityAlerts: boolean;
}

interface PortalStore {
  tickets: OwnedTicket[];
  profiles: Map<string, ProfilePrefs>;
  contactSubmissions: Array<{ id: string; createdAt: string; fullName: string; email: string; solution: string }>;
  newsletterSubscribers: string[];
  ticketSeq: number;
}

const globalStore = globalThis as unknown as { __agdalStore?: PortalStore };

function getStore(): PortalStore {
  if (!globalStore.__agdalStore) {
    globalStore.__agdalStore = {
      tickets: [],
      profiles: new Map(),
      contactSubmissions: [],
      newsletterSubscribers: [],
      ticketSeq: 0,
    };
  }
  return globalStore.__agdalStore;
}

function visibleTickets(session: SessionUser): ClientTicket[] {
  const store = getStore();
  return store.tickets
    .filter((t) => session.role === "admin" || t.ownerEmail === session.email)
    .map((t) => t.ticket);
}

export const portalRepository = {
  getDashboardSnapshot(session: SessionUser) {
    const store = getStore();
    const prefs = store.profiles.get(session.email);
    return {
      user: {
        id: session.email,
        name: session.name,
        roleLabel: session.roleLabel,
        company: prefs?.company ?? "",
        email: session.email,
        phone: prefs?.phone ?? "",
        avatar: "",
        emailNotifications: prefs?.emailNotifications ?? true,
        securityAlerts: prefs?.securityAlerts ?? true,
      },
      tickets: visibleTickets(session),
      // États vides honnêtes : aucun contrat/service/facture/rapport réel
      // n'existe en pré-création. Rien n'est inventé pour remplir l'écran.
      services: [] as ClientService[],
      invoices: [] as ClientInvoice[],
      contracts: [] as ClientContract[],
      reports: [] as ClientReport[],
      notifications: [] as PortalNotification[],
      analytics: [] as AnalyticsPoint[],
      announcements: [] as Array<{
        id: string;
        title: string;
        date: string;
        excerpt: string;
        image: string;
        href: string;
      }>,
      // Vue admin honnête : comptes configurés (sans aucun secret).
      demandes:
        session.role === "admin"
          ? {
              contacts: [...store.contactSubmissions].reverse(),
              newsletterCount: store.newsletterSubscribers.length,
            }
          : { contacts: [], newsletterCount: 0 },
      accounts:
        session.role === "admin"
          ? (getPortalUsers() ?? []).map((u) => ({
              email: u.email,
              name: u.name,
              role: u.role,
            }))
          : [],
    };
  },

  createTicket(session: SessionUser, input: TicketCreateValues): ClientTicket {
    const store = getStore();
    store.ticketSeq += 1;
    const num = 1000 + store.ticketSeq;
    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR");
    const iconType: ClientTicket["iconType"] = input.category.includes("Cloud")
      ? "cloud"
      : input.category.includes("Cybersécurité")
        ? "shield"
        : input.category.includes("Réseau")
          ? "laptop"
          : "headset";

    const ticket: ClientTicket = {
      id: `tk-${num}`,
      code: `#TK-${now.getFullYear()}-${num}`,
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
          author: session.name,
          role: "client",
          createdAt: `${dateStr} ${now.toTimeString().slice(0, 5)}`,
          body: input.description,
        },
      ],
    };
    store.tickets.unshift({ ownerEmail: session.email, ticket });
    return ticket;
  },

  replyToTicket(session: SessionUser, ticketId: string, body: string): ClientTicket | null {
    const owned = getStore().tickets.find((t) => t.ticket.id === ticketId);
    if (!owned) return null;
    if (session.role !== "admin" && owned.ownerEmail !== session.email) return null;
    const now = new Date();
    owned.ticket.messages.push({
      id: `msg-${Date.now()}`,
      author: session.name,
      role: session.role === "admin" ? "support" : "client",
      createdAt: `${now.toLocaleDateString("fr-FR")} ${now.toTimeString().slice(0, 5)}`,
      body,
    });
    if (owned.ticket.status === "Résolu") owned.ticket.status = "En cours";
    return owned.ticket;
  },

  // Aucune facture/rapport réel : toujours introuvable, pour tout le monde.
  getInvoice(_session: SessionUser, _id: string): ClientInvoice | null {
    return null;
  },

  getReport(_session: SessionUser, _id: string): ClientReport | null {
    return null;
  },

  updateProfile(
    session: SessionUser,
    data: {
      name: string;
      company: string;
      phone: string;
      emailNotifications: boolean;
      securityAlerts: boolean;
    }
  ) {
    const store = getStore();
    store.profiles.set(session.email, {
      company: data.company,
      phone: data.phone,
      emailNotifications: data.emailNotifications,
      securityAlerts: data.securityAlerts,
    });
    return {
      id: session.email,
      name: session.name,
      roleLabel: session.roleLabel,
      company: data.company,
      email: session.email,
      phone: data.phone,
      avatar: "",
      emailNotifications: data.emailNotifications,
      securityAlerts: data.securityAlerts,
    };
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
