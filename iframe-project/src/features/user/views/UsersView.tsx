import { useAppSelector, useAppDispatch } from "../../../app/hooks";
import { TrashIcon } from "../../../components/icons/TrashIcon";
import { removeUser, setFilters } from "../userSlice";
import { selectFilteredUsers, selectActiveFilters } from "../userSelectors";
import { PHP_ORIGIN, reactUrl } from "../../../app/phpBridge";

const roleColors: Record<string, string> = {
  Administrateur: "bg-[#90B509]/10 text-[#90B509]",
  Gestionnaire: "bg-blue-50 text-blue-600",
  Technicien: "bg-orange-50 text-orange-500",
};

export default function UsersView() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectActiveFilters);
  const users = useAppSelector(selectFilteredUsers);

  const activeFilterCount = filters.roles.length + filters.statuses.length;

  function setSearch(search: string) {
    dispatch(setFilters({ ...filters, search }));
  }

  const onShowUserModal = () => {
    window.parent.postMessage(
      { type: "SHOW_MODAL", path: "/users/add" },
      PHP_ORIGIN,
    );
  };

  const onShowUserDetails = (id: number) => {
    window.parent.postMessage(
      { type: "NAVIGATE", href: `${PHP_ORIGIN}/user.php?id=${id}` },
      PHP_ORIGIN,
    );
  };

  return (
    <div className="min-h-screen bg-[#f5f6f1] p-10 font-sans">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-1">
            Utilisateurs
          </p>
          <h1 className="text-2xl font-bold text-[#0f1a04] tracking-tight">
            Gestion des accès
          </h1>
          <p className="text-sm text-[#6b7a50] mt-1">
            Gestionnaires, techniciens et bailleurs enregistrés.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              window.parent.postMessage(
                {
                  type: "SHOW_DRAWER",
                  src: reactUrl("/users/filters"),
                },
                PHP_ORIGIN,
              )
            }
            className="flex items-center gap-2 cursor-pointer border border-[#e8ece0] text-[#6b7a50] text-sm font-medium px-4 py-2 rounded-lg hover:border-[#90B509]/40 hover:text-[#0f1a04] transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <line x1="11" y1="18" x2="13" y2="18" />
            </svg>
            Filtres
            {activeFilterCount > 0 && (
              <span className="bg-[#90B509] text-white text-[0.6rem] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                {activeFilterCount}
              </span>
            )}
          </button>

          <button
            onClick={onShowUserModal}
            className="flex items-center gap-2 cursor-pointer bg-[#90B509] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#7a9a07] transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Inviter un utilisateur
          </button>
        </div>
      </div>

      <div className="bg-white border border-[#e8ece0] rounded-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#f2f4ec]">
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4]">
            {users.length} membres
          </p>
          <input
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder="Rechercher..."
            className="text-sm border border-[#e8ece0] rounded-lg px-3 py-1.5 text-[#0f1a04] placeholder-[#b4bea4] outline-none focus:border-[#90B509] transition-colors w-48"
          />
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-[#f2f4ec]">
              {["Utilisateur", "Email", "Rôle", "Statut", ""].map((h) => (
                <th
                  key={h}
                  className="text-left text-[0.6rem] font-bold uppercase tracking-[1.5px] text-[#b4bea4] px-6 py-3"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {users.map(({ id, name, email, role, status, avatar }) => (
              <tr
                key={id}
                onClick={() => onShowUserDetails(id)}
                className="border-b border-[#f2f4ec] last:border-0 hover:bg-[#fafbf8] transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#90B509]/15 text-[#90B509] text-xs font-bold flex items-center justify-center">
                      {avatar}
                    </div>
                    <span className="text-sm font-semibold text-[#0f1a04]">
                      {name}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-[#6b7a50]">{email}</td>

                <td className="px-6 py-4">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${roleColors[role]}`}
                  >
                    {role}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium w-fit ${
                      status === "actif" ? "text-[#90B509]" : "text-[#b4bea4]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        status === "actif" ? "bg-[#90B509]" : "bg-[#b4bea4]"
                      }`}
                    ></span>
                    {status === "actif" ? "Actif" : "Inactif"}
                  </span>
                </td>

                <td className="px-6 py-4 text-right">
                  <button
                    onClick={(e) => { e.stopPropagation(); dispatch(removeUser(id)); }}
                    className="text-[#b4bea4] hover:text-red-500 transition-colors"
                  >
                    <TrashIcon />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
