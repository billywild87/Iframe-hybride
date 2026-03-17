export type UserRole = "Administrateur" | "Gestionnaire" | "Technicien";

export type UserStatus = "actif" | "inactif";

export type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatar: string;
};

export type UserForm = {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
};
