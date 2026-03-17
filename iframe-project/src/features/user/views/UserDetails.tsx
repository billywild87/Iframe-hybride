import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../../app/hooks";
import { selectUserById, updateUser } from "../userSlice";
import { selectCurrentUser } from "../userSelectors";
import type { RootState } from "../../../app/store";
import type { UserRole } from "../types";
import { PHP_ORIGIN } from "../../../app/phpBridge";

const ROLES: UserRole[] = ["Administrateur", "Gestionnaire", "Technicien"];

const roleColors: Record<string, string> = {
  Administrateur: "bg-[#90B509]/10 text-[#90B509]",
  Gestionnaire: "bg-blue-50 text-blue-600",
  Technicien: "bg-orange-50 text-orange-500",
};

function goBack() {
  window.parent.postMessage(
    { type: "NAVIGATE", href: `${PHP_ORIGIN}/users.php` },
    PHP_ORIGIN,
  );
}

export default function UserDetails() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state: RootState) =>
    selectUserById(state, Number(id)),
  );
  const currentUser = useAppSelector(selectCurrentUser);
  const isOwnProfile = user?.id === currentUser?.id;

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "" });

  if (!user) {
    return (
      <div className="bg-surface min-h-full font-sans flex flex-col items-center justify-center gap-3">
        <p className="text-sm text-text-muted">Utilisateur introuvable.</p>
        <button
          onClick={goBack}
          className="text-xs text-primary underline hover:opacity-80 transition-opacity"
        >
          Retour
        </button>
      </div>
    );
  }

  function startEditing() {
    const parts = user!.name.split(" ");
    setForm({
      lastName: parts[0] ?? "",
      firstName: parts.slice(1).join(" "),
      email: user!.email,
    });
    setEditing(true);
  }

  function cancelEditing() {
    setEditing(false);
  }

  function saveChanges() {
    const name = `${form.lastName} ${form.firstName}`.trim();
    const avatar = `${form.lastName[0] ?? ""}${form.firstName[0] ?? ""}`.toUpperCase();
    dispatch(
      updateUser({
        id: user!.id,
        changes: { name, email: form.email, avatar },
      }),
    );
    setEditing(false);
  }

  return (
    <div className="bg-surface min-h-full font-sans flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-border shrink-0">
        <div>
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-text-muted mb-0.5">
            Utilisateurs
          </p>
          <h2 className="text-base font-semibold text-text-primary tracking-tight">
            Fiche utilisateur
          </h2>
        </div>
        <button
          onClick={goBack}
          className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-lg hover:bg-bg"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="px-8 py-6 flex flex-col gap-6 flex-1">

        {/* Avatar + identité */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#90B509]/15 text-[#90B509] text-lg font-bold flex items-center justify-center shrink-0">
            {user.avatar}
          </div>
          <div>
            <p className="text-base font-semibold text-text-primary">{user.name}</p>
            <p className="text-sm text-text-muted">{user.email}</p>
          </div>
          {isOwnProfile && !editing && (
            <button
              onClick={startEditing}
              className="ml-auto text-xs px-3 py-1.5 rounded-lg border border-border text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors"
            >
              Modifier
            </button>
          )}
        </div>

        <div className="border-t border-border" />

        {/* Formulaire d'édition */}
        {editing ? (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">
                  Nom
                </label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                  className="text-sm px-3 py-2 rounded-lg border border-border bg-bg text-text-primary focus:outline-none focus:border-primary transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">
                  Prénom
                </label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                  className="text-sm px-3 py-2 rounded-lg border border-border bg-bg text-text-primary focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="text-sm px-3 py-2 rounded-lg border border-border bg-bg text-text-primary focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        ) : (
          /* Lecture seule */
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">Rôle</p>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${roleColors[user.role] ?? "bg-gray-100 text-gray-600"}`}>
                {user.role}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">Statut</p>
              <span className={`flex items-center gap-1.5 text-xs font-medium w-fit ${user.status === "actif" ? "text-[#90B509]" : "text-text-muted"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${user.status === "actif" ? "bg-[#90B509]" : "bg-text-muted"}`} />
                {user.status === "actif" ? "Actif" : "Inactif"}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">Identifiant</p>
              <p className="text-sm text-text-primary font-mono">#{user.id}</p>
            </div>
          </div>
        )}

        {/* Sélecteur de rôle — visible en lecture seule uniquement pour les autres */}
        {!editing && !isOwnProfile && (
          <div className="flex flex-col gap-1.5">
            <p className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-text-muted">Changer le rôle</p>
            <div className="flex gap-2">
              {ROLES.map((role) => (
                <button
                  key={role}
                  onClick={() => dispatch(updateUser({ id: user.id, changes: { role } }))}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                    user.role === role
                      ? "border-primary bg-[#90B509]/10 text-primary font-semibold"
                      : "border-border text-text-secondary hover:border-text-muted"
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-8 py-4 border-t border-border shrink-0">
        <button
          onClick={goBack}
          className="px-4 py-2 rounded-lg border border-border text-sm text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors"
        >
          ← Retour
        </button>
        {editing && (
          <div className="flex gap-2">
            <button
              onClick={cancelEditing}
              className="px-4 py-2 rounded-lg border border-border text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Annuler
            </button>
            <button
              onClick={saveChanges}
              className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Enregistrer
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
