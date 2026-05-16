export const stats = [
  {
    id: "inscriptions",
    label: "Inscriptions actives",
    value: "1 247",
    change: "+12,4 %",
    positive: true,
    icon: "users",
    color: "#00AEEF",
  },
  {
    id: "paiements",
    label: "Paiements recus",
    value: "89 420 EUR",
    change: "+8,2 %",
    positive: true,
    icon: "euro",
    color: "#66BB6A",
  },
  {
    id: "absences",
    label: "Absences cette semaine",
    value: "34",
    change: "-5,1 %",
    positive: true,
    icon: "calendar",
    color: "#FFD700",
  },
  {
    id: "messages",
    label: "Messages envoyes",
    value: "2 156",
    change: "+18,7 %",
    positive: true,
    icon: "message",
    color: "#7B1FA2",
  },
];

export const enrollmentData = [
  { mois: "Sep", inscriptions: 420, objectif: 400 },
  { mois: "Oct", inscriptions: 580, objectif: 500 },
  { mois: "Nov", inscriptions: 720, objectif: 650 },
  { mois: "Dec", inscriptions: 890, objectif: 800 },
  { mois: "Jan", inscriptions: 1050, objectif: 950 },
  { mois: "Fev", inscriptions: 1247, objectif: 1100 },
];

export const paymentData = [
  { name: "Paye", value: 72, color: "#66BB6A" },
  { name: "En attente", value: 18, color: "#FFD700" },
  { name: "Retard", value: 10, color: "#FF5252" },
];

export const activities = [
  {
    id: 1,
    type: "inscription",
    title: "Nouvelle inscription",
    desc: "Emma Martin - Classe de 6eme A",
    time: "Il y a 5 min",
  },
  {
    id: 2,
    type: "paiement",
    title: "Paiement confirme",
    desc: "Famille Dubois - 450 EUR",
    time: "Il y a 23 min",
  },
  {
    id: 3,
    type: "absence",
    title: "Absence signalee",
    desc: "Lucas Bernard - Mathematiques",
    time: "Il y a 1 h",
  },
  {
    id: 4,
    type: "message",
    title: "Message parents",
    desc: "Reunion pedagogique - 15 mai",
    time: "Il y a 2 h",
  },
  {
    id: 5,
    type: "visio",
    title: "Visioconference planifiee",
    desc: "Conseil de classe - 4B",
    time: "Il y a 3 h",
  },
];

export const absencesByClass = [
  { classe: "6A", count: 8 },
  { classe: "6B", count: 5 },
  { classe: "5A", count: 12 },
  { classe: "5B", count: 4 },
  { classe: "4A", count: 3 },
  { classe: "4B", count: 2 },
];

export const recentUsers = [
  {
    id: 1,
    name: "Marie Lefevre",
    role: "Administrateur",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop",
    status: "online",
  },
  {
    id: 2,
    name: "Pierre Garnier",
    role: "Enseignant",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop",
    status: "online",
  },
  {
    id: 3,
    name: "Sophie Moreau",
    role: "Parent",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
    status: "away",
  },
  {
    id: 4,
    name: "Jean Dupont",
    role: "Eleve",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop",
    status: "offline",
  },
];

export const navItems = [
  { id: "overview", label: "Vue d ensemble", icon: "grid" },
  { id: "inscriptions", label: "Inscriptions", icon: "users" },
  { id: "paiements", label: "Paiements", icon: "euro" },
  { id: "absences", label: "Absences", icon: "calendar" },
  { id: "communication", label: "Communication", icon: "message" },
  { id: "planning", label: "Planning", icon: "clock" },
  { id: "utilisateurs", label: "Utilisateurs", icon: "shield" },
];

export const quickActions = [
  { id: 1, label: "Nouvelle inscription", icon: "user-plus", color: "#00AEEF" },
  { id: 2, label: "Enregistrer paiement", icon: "credit-card", color: "#66BB6A" },
  { id: 3, label: "Signaler absence", icon: "calendar-x", color: "#FFD700" },
  { id: 4, label: "Lancer visio", icon: "video", color: "#7B1FA2" },
];
