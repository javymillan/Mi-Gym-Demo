import { Search, Bell, Users, Activity, MessageSquare, Mail, DollarSign, Truck, Calendar, HeadphonesIcon, Server, Fingerprint, CreditCard, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function AdminDashboard() {
  const { t } = useApp();

  const handleAction = (action: string) => {
    toast.success(`${t(action)}...`);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-bg-dark">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-8 border-b border-primary/10 bg-bg-dark/50 backdrop-blur-md z-10">
        <div className="flex items-center flex-1 max-w-xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t('search_placeholder')}
              className="w-full bg-slate-800 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 text-slate-100 outline-none"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => handleAction('notifications')} className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800 text-slate-300 hover:text-primary transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="h-8 w-[1px] bg-primary/10 mx-2"></div>
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold leading-none text-slate-100">
                Alex Rivera
              </p>
              <p className="text-xs text-primary font-medium mt-1">
                {t('super_admin')}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
              <img
                src="https://i.pravatar.cc/150?u=admin"
                alt="Admin"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8">
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="bg-[#161d0a]/70 backdrop-blur-md border border-primary/10 p-6 rounded-2xl flex items-center justify-between relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-slate-400 text-sm font-medium mb-1">
                {t('real_time_occupancy')}
              </p>
              <h3 className="text-4xl font-black text-white leading-tight">
                85%
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                <p className="text-xs text-primary font-bold uppercase tracking-wider">
                  {t('live_now')}
                </p>
              </div>
            </div>
            <div className="relative w-24 h-24">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  className="stroke-primary/10"
                  strokeWidth="3"
                ></circle>
                <circle
                  cx="18"
                  cy="18"
                  r="16"
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="3"
                  strokeDasharray="85, 100"
                  strokeLinecap="round"
                ></circle>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-[#161d0a]/70 backdrop-blur-md border border-primary/10 p-6 rounded-2xl flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  {t('monthly_revenue')}
                </p>
                <h3 className="text-4xl font-black text-white leading-tight">
                  $45,280
                </h3>
              </div>
              <div className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-lg">
                +12.5%
              </div>
            </div>
            <div className="h-16 w-full flex items-end gap-1">
              {[40, 60, 45, 75, 90, 65, 100].map((h, i) => (
                <div
                  key={i}
                  className={`w-full rounded-t-sm transition-all ${i === 6 ? "bg-primary" : "bg-primary/20 hover:bg-primary"}`}
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
          </div>

          <div className="bg-[#161d0a]/70 backdrop-blur-md border border-primary/10 p-6 rounded-2xl flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">
                  {t('new_members')}
                </p>
                <h3 className="text-4xl font-black text-white leading-tight">
                  128
                </h3>
              </div>
              <div className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-lg">
                {t('this_week')}
              </div>
            </div>
            <div className="flex -space-x-3 mt-auto">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/150?img=${i + 10}`}
                  className="w-10 h-10 rounded-full border-2 border-bg-dark"
                  alt="Member"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-bg-dark bg-[#161d0a] flex items-center justify-center text-xs font-bold text-slate-300">
                +124
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary/20 p-2 rounded-lg">
                  <Activity className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-100">
                    {t('ai_predictive_alerts')}
                  </h2>
                  <p className="text-slate-400 text-sm">
                    {t('churn_risk_desc')}
                  </p>
                </div>
              </div>
              <button onClick={() => handleAction('view_all_analysis')} className="text-primary text-sm font-bold hover:underline">
                {t('view_all_history')}
              </button>
            </div>

            <div className="space-y-3">
              {[
                {
                  name: "Sarah Jenkins",
                  risk: "High Risk",
                  riskColor: "red",
                  desc: "No check-in for 12 days. Previous avg: 4x/week.",
                  action: "Send WhatsApp Offer",
                  icon: MessageSquare,
                },
                {
                  name: "David Chen",
                  risk: "Medium Risk",
                  riskColor: "orange",
                  desc: "Biometric data shows 15% decrease in workout intensity.",
                  action: "Check-in Email",
                  icon: Mail,
                },
                {
                  name: "Elena Rodriguez",
                  risk: "Medium Risk",
                  riskColor: "orange",
                  desc: "Unpaid balance: Yoga Workshop ($45). Due 3 days ago.",
                  action: "Request Payment",
                  icon: DollarSign,
                },
              ].map((alert, i) => (
                <div
                  key={i}
                  className={`bg-[#161d0a]/70 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 border-l-4 border-l-${alert.riskColor}-500`}
                >
                  <img
                    src={`https://i.pravatar.cc/150?img=${i + 20}`}
                    className="w-12 h-12 rounded-xl object-cover"
                    alt="Member"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-bold truncate text-slate-100">
                        {alert.name}
                      </p>
                      <span
                        className={`bg-${alert.riskColor}-500/10 text-${alert.riskColor}-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase`}
                      >
                        {alert.risk}
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs">{alert.desc}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleAction('alert_action')} className="bg-primary text-bg-dark text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-2 hover:opacity-90 transition-opacity">
                      <alert.icon className="w-4 h-4" /> {alert.action}
                    </button>
                    <button onClick={() => handleAction('details')} className="bg-white/5 text-white text-xs font-bold px-3 py-2 rounded-lg hover:bg-white/10">
                      {t('details')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-100">
                {t('recent_activity')}
              </h2>
            </div>
            <div className="bg-[#161d0a]/70 backdrop-blur-md rounded-2xl overflow-hidden divide-y divide-primary/5">
              {[
                {
                  name: "Marcus Thorne",
                  action: "checked in",
                  time: "2 minutes ago • Main Gate",
                  icon: Fingerprint,
                  color: "blue",
                },
                {
                  name: "Payment Received",
                  action: "from Jessica K.",
                  time: "15 minutes ago",
                  icon: CreditCard,
                  color: "primary",
                  extra: "$199.00 • Annual Pro",
                },
                {
                  name: "HIIT Warriors",
                  action: "class started",
                  time: "45 minutes ago",
                  icon: Play,
                  color: "purple",
                  extra: "Studio A • 24 Participants",
                },
                {
                  name: "Sophia Loren",
                  action: "checked in",
                  time: "1 hour ago • Pool Area",
                  icon: Fingerprint,
                  color: "blue",
                },
              ].map((act, i) => (
                <div key={i} className="p-4 flex gap-4 items-start">
                  <div
                    className={`w-10 h-10 bg-${act.color === "primary" ? "primary" : act.color + "-500"}/20 rounded-full flex items-center justify-center flex-shrink-0`}
                  >
                    <act.icon
                      className={`w-5 h-5 text-${act.color === "primary" ? "primary" : act.color + "-500"}`}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-100">
                      {act.name}{" "}
                      <span className="text-slate-400 font-normal">
                        {act.action}
                      </span>
                    </p>
                    {act.extra && (
                      <p
                        className={`text-xs font-bold mt-1 ${act.color === "primary" ? "text-primary" : "text-slate-400"}`}
                      >
                        {act.extra}
                      </p>
                    )}
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {act.time}
                    </p>
                  </div>
                </div>
              ))}
              <button onClick={() => handleAction('view_history')} className="w-full py-4 text-xs font-bold text-slate-400 hover:text-primary transition-colors text-center uppercase tracking-widest">
                {t('view_all_history')}
              </button>
            </div>
          </div>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: t('inventory_alert'),
              desc: "Whey Isolate (Vanilla) is below 15% threshold.",
              action: "Order Now",
              icon: Truck,
            },
            {
              title: t('upcoming_events'),
              desc: "Annual Summer Games starting in 4 days. 450 registered.",
              action: "Manage Event",
              icon: Calendar,
            },
            {
              title: t('pending_requests'),
              desc: "12 Support tickets pending. 3 marked as urgent.",
              action: "Open Tickets",
              icon: HeadphonesIcon,
            },
            {
              title: t('server_status'),
              desc: "All biometric scanners online. Ping: 24ms.",
              action: "System Log",
              icon: Server,
            },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-[#161d0a]/70 backdrop-blur-md p-5 rounded-2xl border border-primary/5"
            >
              <div className="flex items-center gap-3 mb-3">
                <card.icon className="w-5 h-5 text-primary" />
                <p className="text-sm font-bold text-slate-100">{card.title}</p>
              </div>
              <p className="text-slate-400 text-xs mb-3">{card.desc}</p>
              <button onClick={() => handleAction('card_action')} className="w-full py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold hover:bg-primary/20 transition-colors">
                {card.action}
              </button>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
