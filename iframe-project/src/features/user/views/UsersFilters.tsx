import { useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../../app/hooks";
import { selectUserRoles, selectActiveFilters } from "../userSelectors";
import { setFilters } from "../userSlice";
import { PHP_ORIGIN } from "../../../app/phpBridge";

function closeDrawer() {
  window.parent.postMessage({ type: "HIDE_DRAWER" }, PHP_ORIGIN);
}

const statuses = ["Actif", "Inactif"];

export default function UserFilters() {
  const dispatch = useAppDispatch();
  const roles = useAppSelector(selectUserRoles);
  const activeFilters = useAppSelector(selectActiveFilters);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const [selectedRoles, setSelectedRoles] = useState<string[]>(activeFilters.roles);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(
    activeFilters.statuses.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
  );

  useEffect(() => {
    setSelectedRoles(activeFilters.roles);
    setSelectedStatuses(
      activeFilters.statuses.map((s) => s.charAt(0).toUpperCase() + s.slice(1)),
    );
  }, [activeFilters]);

  function toggleRole(role: string) {
    setSelectedRoles((r) =>
      r.includes(role) ? r.filter((x) => x !== role) : [...r, role],
    );
  }

  function toggleStatus(status: string) {
    setSelectedStatuses((s) =>
      s.includes(status) ? s.filter((x) => x !== status) : [...s, status],
    );
  }

  function handleReset() {
    setSelectedRoles([]);
    setSelectedStatuses([]);
    dispatch(setFilters({ roles: [], statuses: [], search: activeFilters.search }));
  }

  function handleApply() {
    dispatch(
      setFilters({
        roles: selectedRoles,
        statuses: selectedStatuses.map((s) => s.toLowerCase()),
        search: activeFilters.search,
      }),
    );
    closeDrawer();
  }

  return (
    <div className="bg-surface min-h-full font-sans flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
        <div>
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-text-muted mb-0.5">
            Utilisateurs
          </p>
          <h2 className="text-base font-semibold text-text-primary tracking-tight">
            Filtres
          </h2>
        </div>
        <button
          type="button"
          onClick={closeDrawer}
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
      <div className="px-6 py-6 flex flex-col gap-6 flex-1">
        <div>
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-text-muted mb-3">
            Rôle
          </p>
          <div className="flex flex-col gap-2">
            {roles.map((role) => (
              <label
                key={role}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  onClick={() => toggleRole(role)}
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${selectedRoles.includes(role) ? "bg-primary border-primary" : "border-border group-hover:border-primary/50"}`}
                >
                  {selectedRoles.includes(role) && (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-text-primary">{role}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-text-muted mb-3">
            Statut
          </p>
          <div className="flex flex-col gap-2">
            {statuses.map((status) => (
              <label
                key={status}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  onClick={() => toggleStatus(status)}
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors shrink-0 ${selectedStatuses.includes(status) ? "bg-primary border-primary" : "border-border group-hover:border-primary/50"}`}
                >
                  {selectedStatuses.includes(status) && (
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-text-primary">{status}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 px-6 py-4 border-t border-border shrink-0">
        <button
          type="button"
          onClick={handleReset}
          className="text-sm text-text-muted hover:text-text-primary transition-colors"
        >
          Réinitialiser
        </button>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={closeDrawer}
            className="px-4 py-2 rounded-lg border border-border text-sm text-text-secondary hover:text-text-primary transition-colors"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Appliquer
          </button>
        </div>
      </div>
    </div>
  );
}
