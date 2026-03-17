import { Link } from 'react-router-dom';



const stats = [
  { label: 'Interphones actifs', value: '2 340' },
  { label: 'Badges RFID', value: '8 910' },
  { label: 'Sites connectés 4G', value: '98.4%' },
  { label: 'Incidents ouverts', value: '7' },
]

const activity = [
  { action: 'Perte de signal 4G détectée', user: 'Résidence Les Acacias — Bât. B', time: 'Il y a 8 min' },
  { action: 'Badge RFID révoqué', user: 'Bailleur Est Métropole', time: 'Il y a 34 min' },
  { action: 'Interphone remplacé', user: 'Technicien Karim Aziz', time: 'Il y a 2h' },
  { action: 'Mise à jour firmware déployée', user: '142 équipements', time: 'Il y a 5h' },
]


export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f6f1] p-10 font-sans">

      <div className="mb-8">
        <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-1">Dashboard</p>
        <h1 className="text-2xl font-bold text-[#0f1a04] tracking-tight">Vue d'ensemble du parc</h1>
        <p className="text-sm text-[#6b7a50] mt-1">Supervision en temps réel de vos interphones connectés.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {stats.map(({ label, value }) => (
          <div key={label} className="bg-white border border-[#e8ece0] rounded-xl p-5 hover:border-[#90B509]/30 transition-colors">
            <div className="text-[0.6rem] font-bold uppercase tracking-[1.5px] text-[#b4bea4] mb-2">{label}</div>
            <div className="text-3xl font-bold text-[#0f1a04] tracking-tight">{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="md:col-span-2 bg-white border border-[#e8ece0] rounded-xl p-6">
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-5">Activité récente</p>
          <div className="flex flex-col">
            {activity.map(({ action, user, time }, i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b border-[#f2f4ec] last:border-0">
                <div>
                  <div className="text-sm font-medium text-[#0f1a04]">{action}</div>
                  <div className="text-xs text-[#b4bea4] mt-0.5">{user}</div>
                </div>
                <span className="text-xs text-[#b4bea4] shrink-0 ml-4">{time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#e8ece0] rounded-xl p-6">
          <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-5">Accès rapide</p>
          <div className="flex flex-col gap-1">
            {[
              { label: 'À propos de Noralsy', to: '/about' },
              { label: 'Nous contacter', to: '/contact' },
            ].map(({ label, to }) => (
              <Link key={to} to={to} className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-[#6b7a50] hover:bg-[#f5f6f1] hover:text-[#0f1a04] transition-colors">
                {label}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#f2f4ec]">
            <p className="text-[0.6rem] font-bold uppercase tracking-[1.8px] text-[#b4bea4] mb-3">Statut réseau</p>
            {['Réseau 4G', 'Serveur RFID', 'API Noralsy'].map(s => (
              <div key={s} className="flex items-center justify-between py-1.5">
                <span className="text-xs text-[#6b7a50]">{s}</span>
                <span className="flex items-center gap-1.5 text-xs text-[#90B509] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#90B509]"></span>
                  Opérationnel
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
