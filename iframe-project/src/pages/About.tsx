const stats = [
  { label: 'Années d\'expérience', value: '20+' },
  { label: 'Sites équipés', value: '4 800' },
  { label: 'Badges RFID gérés', value: '60k+' },
  { label: 'Disponibilité', value: '99.9%' },
]

const team = [
  { initials: 'DF', name: 'Denis Frédéric', role: 'Responsable Technique' },
  { initials: 'KA', name: 'Karim Aziz', role: 'Technicien Terrain' },
  { initials: 'MD', name: 'Marie Dupont', role: 'Gestionnaire Bailleurs' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#f5f6f1] p-10 font-sans">

      <div className="mb-8">
        <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-1">À propos</p>
        <h1 className="text-2xl font-bold text-[#0f1a04] tracking-tight">Noralsy</h1>
        <p className="text-sm text-[#6b7a50] mt-1">Spécialiste de l'interphonie connectée pour le logement social.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map(({ label, value }) => (
          <div key={label} className="bg-white border border-[#e8ece0] rounded-xl p-5 hover:border-[#90B509]/30 transition-colors">
            <div className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-[#b4bea4] mb-2">{label}</div>
            <div className="text-3xl font-bold text-[#0f1a04] tracking-tight">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div className="bg-white border border-[#e8ece0] rounded-xl p-6">
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-4">Notre activité</p>
          <p className="text-sm text-[#4a5a30] leading-relaxed">
            Noralsy conçoit et déploie des systèmes d'interphonie connectés pour les bailleurs sociaux et agences immobilières. Nos équipements intègrent la connectivité <strong className="text-[#0f1a04]">4G</strong> et la technologie <strong className="text-[#0f1a04]">RFID</strong> pour une gestion des accès sécurisée et à distance, sans dépendance à l'infrastructure réseau du bâtiment.
          </p>
        </div>

        <div className="bg-white border border-[#e8ece0] rounded-xl p-6">
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-5">Équipe</p>
          <div className="flex flex-col">
            {team.map(({ initials, name, role }) => (
              <div key={name} className="flex items-center gap-4 py-3 border-b border-[#f2f4ec] last:border-0">
                <div className="w-9 h-9 rounded-lg bg-[rgba(144,181,9,0.08)] border border-[rgba(144,181,9,0.18)] flex items-center justify-center text-[0.65rem] font-bold text-[#90B509] shrink-0">
                  {initials}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0f1a04]">{name}</div>
                  <div className="text-xs text-[#b4bea4]">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
