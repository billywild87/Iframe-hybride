import type { User } from "./types";

export const users: User[] = [
  {
    id: 1,
    name: "Denis Frédéric",
    email: "denis@noralsy.fr",
    role: "Administrateur",
    status: "actif",
    avatar: "DF",
  },
  {
    id: 2,
    name: "Marie Dupont",
    email: "marie@bailleur-est.fr",
    role: "Gestionnaire",
    status: "actif",
    avatar: "MD",
  },
  {
    id: 3,
    name: "Jean Martin",
    email: "jean@agence-immo.fr",
    role: "Technicien",
    status: "inactif",
    avatar: "JM",
  },
  {
    id: 4,
    name: "Sophie Leroy",
    email: "sophie@bailleur-est.fr",
    role: "Gestionnaire",
    status: "actif",
    avatar: "SL",
  },
  {
    id: 5,
    name: "Karim Aziz",
    email: "kaziz@noralsy.fr",
    role: "Technicien",
    status: "actif",
    avatar: "KA",
  },
];
