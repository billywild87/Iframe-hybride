import { useState, useEffect } from "react";
import { useAppDispatch } from "../../../app/hooks";
import { addUser } from "../userSlice";
import type { UserRole } from "../types";
import { PHP_ORIGIN } from "../../../app/phpBridge";

function closeModal() {
  window.parent.postMessage({ type: "HIDE_MODAL" }, PHP_ORIGIN);
}

export default function AddUser() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "" as UserRole,
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch(addUser(form));
    closeModal();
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
            Ajouter un utilisateur
          </h2>
        </div>
        <button
          type="button"
          onClick={closeModal}
          className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-lg hover:bg-bg"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <form onSubmit={handleSubmit} className="flex flex-col flex-1">
        <div className="px-8 py-6 flex flex-col gap-4 flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-text-primary">
                Prénom
              </label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Karim"
                required
                className="border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-text-primary">
                Nom
              </label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Aziz"
                required
                className="border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-primary">
              Email
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="karim@noralsy.fr"
              required
              className="border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-primary">
              Rôle
            </label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              required
              className="border border-border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-primary transition-colors bg-surface"
            >
              <option value="">Sélectionner un rôle</option>
              <option>Gestionnaire</option>
              <option>Technicien</option>
              <option>Bailleur</option>
              <option>Administrateur</option>
            </select>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-8 py-4 border-t border-border shrink-0">
          <button
            type="button"
            onClick={closeModal}
            className="px-4 py-2 rounded-lg border border-border text-sm text-text-secondary hover:text-text-primary hover:border-text-muted transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Créer l'utilisateur
          </button>
        </div>
      </form>
    </div>
  );
}
