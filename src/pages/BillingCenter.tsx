import { Wallet, Clock, CheckCircle2, CreditCard, Receipt, CalendarClock, HelpCircle, ArrowUpRight, ArrowDownRight, Edit, Trash2, Plus, Download, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function BillingCenter() {
  const { t } = useApp();

  const handleAction = (action: string) => {
    toast.success(`${t(action)}...`);
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-bg-dark">
      <div className="max-w-6xl mx-auto p-6 lg:p-10">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-4xl font-black text-white tracking-tight uppercase italic">
              {t('billing_center')}
            </h2>
            <p className="text-slate-400 mt-1">
              {t('billing_desc')}
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-[#2b3617]/40 backdrop-blur-md border border-primary/10 p-6 rounded-2xl relative overflow-hidden group">
            <Wallet className="absolute top-4 right-4 w-16 h-16 text-primary opacity-10 group-hover:opacity-20 transition-opacity" />
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              {t('total_spent')}
            </p>
            <div className="flex items-end gap-3">
              <h3 className="text-3xl font-black text-white">$420.00</h3>
              <span className="text-primary text-xs font-bold mb-1 flex items-center">
                <ArrowUpRight className="w-3 h-3" /> 12%
              </span>
            </div>
          </div>
          <div className="bg-[#2b3617]/40 backdrop-blur-md border border-primary/10 p-6 rounded-2xl relative overflow-hidden group">
            <Clock className="absolute top-4 right-4 w-16 h-16 text-primary opacity-10 group-hover:opacity-20 transition-opacity" />
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              {t('pending_payments')}
            </p>
            <div className="flex items-end gap-3">
              <h3 className="text-3xl font-black text-white">$0.00</h3>
              <span className="text-slate-500 text-xs font-bold mb-1">
                0% change
              </span>
            </div>
          </div>
          <div className="bg-[#2b3617]/40 backdrop-blur-md border border-primary/10 p-6 rounded-2xl relative overflow-hidden group">
            <RefreshCw className="absolute top-4 right-4 w-16 h-16 text-primary opacity-10 group-hover:opacity-20 transition-opacity" />
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2">
              {t('active_plans')}
            </p>
            <div className="flex items-end gap-3">
              <h3 className="text-3xl font-black text-white">02</h3>
              <span className="text-red-500 text-xs font-bold mb-1 flex items-center">
                <ArrowDownRight className="w-3 h-3" /> 1
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-[#2b3617]/40 backdrop-blur-md rounded-2xl overflow-hidden border border-primary/20">
              <div className="bg-primary/10 px-6 py-4 border-b border-primary/20 flex justify-between items-center">
                <h3 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" /> {t('current_subscription')}
                </h3>
                <span className="bg-primary/20 text-primary text-[10px] font-black px-3 py-1 rounded-full border border-primary/30 uppercase">
                  {t('active')}
                </span>
              </div>
              <div className="p-8 flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-48 h-32 rounded-xl bg-slate-900 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-dark to-transparent"></div>
                  <div className="absolute bottom-3 left-3">
                    <p className="text-primary text-[10px] font-black">ELITE</p>
                  </div>
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">
                      Elite Membership
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Full access to zero-G facilities, recovery suites, and
                      AI-coaching.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-6 items-center">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">
                        {t('next_renewal')}
                      </p>
                      <p className="text-white font-bold">Oct 12, 2023</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-bold">
                        {t('amount')}
                      </p>
                      <p className="text-white font-bold">$199.00 / mo</p>
                    </div>
                    <div className="flex items-center gap-3 ml-auto">
                      <span className="text-slate-400 text-xs font-bold uppercase">
                        {t('auto_renew')}
                      </span>
                      <button onClick={() => handleAction('auto_renew_toggle')} className="w-12 h-6 rounded-full bg-primary p-1 relative flex items-center justify-end transition-colors">
                        <div className="bg-bg-dark w-4 h-4 rounded-full shadow-sm"></div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-primary" /> {t('payment_methods')}
                </h3>
                <button onClick={() => handleAction('add_card')} className="text-primary text-xs font-bold uppercase hover:underline">
                  {t('add_card')}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-slate-700 relative overflow-hidden group hover:border-primary/40 transition-colors">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                  <div className="flex justify-between items-start mb-10">
                    <CreditCard className="w-8 h-8 text-slate-400" />
                    <span className="font-bold text-white italic">VISA</span>
                  </div>
                  <div className="space-y-4">
                    <p className="text-white font-mono tracking-[0.2em] text-lg">
                      •••• •••• •••• 4242
                    </p>
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">
                          {t('card_holder')}
                        </p>
                        <p className="text-white text-xs font-bold uppercase tracking-widest">
                          ALEX STERLING
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase font-bold">
                          {t('expires')}
                        </p>
                        <p className="text-white text-xs font-bold">12/26</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleAction('edit_card')} className="p-1 text-slate-400 hover:text-white">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleAction('delete_card')} className="p-1 text-slate-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button onClick={() => handleAction('link_payment')} className="border-2 border-dashed border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-primary/40 hover:bg-primary/5 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Plus className="w-6 h-6 text-slate-400 group-hover:text-bg-dark" />
                  </div>
                  <span className="text-slate-500 font-bold text-xs uppercase group-hover:text-primary">
                    {t('link_payment')}
                  </span>
                </button>
              </div>
            </section>

            <section>
              <h3 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 mb-6">
                <Receipt className="w-5 h-5 text-primary" /> {t('transaction_history')}
              </h3>
              <div className="bg-[#2b3617]/40 backdrop-blur-md rounded-2xl overflow-hidden border border-primary/5">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-primary/10 bg-primary/5">
                        <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          {t('date')}
                        </th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          {t('description')}
                        </th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          {t('amount')}
                        </th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                          {t('status')}
                        </th>
                        <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">
                          {t('action')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/5">
                      {[
                        {
                          date: "Sep 12, 2023",
                          desc: "Monthly Fee - Elite",
                          sub: "Subscription",
                          amount: "$199.00",
                          status: "Paid",
                          statusColor: "green",
                        },
                        {
                          date: "Sep 05, 2023",
                          desc: "Post-Workout Stack",
                          sub: "Nutritional Supplements",
                          amount: "$85.50",
                          status: "Paid",
                          statusColor: "green",
                        },
                        {
                          date: "Aug 12, 2023",
                          desc: "Monthly Fee - Elite",
                          sub: "Subscription",
                          amount: "$199.00",
                          status: "Failed",
                          statusColor: "red",
                        },
                      ].map((tx, i) => (
                        <tr
                          key={i}
                          className="hover:bg-primary/5 transition-colors group"
                        >
                          <td className="px-6 py-4 text-sm text-slate-400">
                            {tx.date}
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-bold text-white">
                              {tx.desc}
                            </p>
                            <p className="text-[10px] text-slate-500 uppercase">
                              {tx.sub}
                            </p>
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-white">
                            {tx.amount}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-${tx.statusColor}-500/10 text-${tx.statusColor}-500 border border-${tx.statusColor}-500/20 uppercase tracking-tighter`}
                            >
                              {tx.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            {tx.status === "Paid" ? (
                              <button onClick={() => handleAction('download_invoice')} className="text-slate-500 group-hover:text-primary transition-colors">
                                <Download className="w-5 h-5" />
                              </button>
                            ) : (
                              <button onClick={() => handleAction('retry_payment')} className="text-primary font-bold text-[10px] uppercase hover:underline">
                                {t('retry')}
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-6 py-4 bg-primary/5 text-center">
                  <button onClick={() => handleAction('view_all_history')} className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] hover:text-primary transition-colors">
                    {t('view_all_history')}
                  </button>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-[#2b3617]/40 backdrop-blur-md rounded-2xl p-6 border border-primary/20">
              <h3 className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 mb-6">
                <CalendarClock className="w-5 h-5 text-primary" /> {t('upcoming_charges')}
              </h3>
              <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1px] before:bg-slate-800">
                {[
                  {
                    date: "Oct 12, 2023",
                    title: "Elite Membership Renewal",
                    desc: "$199.00 • Visa **4242",
                    active: true,
                  },
                  {
                    date: "Oct 15, 2023",
                    title: "Personal AI Trainer Fee",
                    desc: "$45.00 • Visa **4242",
                    active: false,
                  },
                  {
                    date: "Nov 12, 2023",
                    title: "Elite Membership Renewal",
                    desc: "$199.00 • Visa **4242",
                    active: false,
                  },
                ].map((charge, i) => (
                  <div key={i} className="relative pl-8">
                    <div
                      className={`absolute left-0 top-1 w-6 h-6 rounded-full flex items-center justify-center ${charge.active ? "bg-primary neon-glow" : "bg-slate-800 border border-slate-700"}`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${charge.active ? "bg-bg-dark" : "bg-slate-600"}`}
                      ></div>
                    </div>
                    <p
                      className={`${charge.active ? "text-primary" : "text-slate-500"} text-[10px] font-black uppercase`}
                    >
                      {charge.date}
                    </p>
                    <h4
                      className={`${charge.active ? "text-white" : "text-slate-300"} font-bold text-sm`}
                    >
                      {charge.title}
                    </h4>
                    <p className="text-slate-500 text-xs">{charge.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                  <HelpCircle className="w-6 h-6 text-bg-dark" />
                </div>
                <h4 className="text-white font-bold uppercase tracking-tighter italic">
                  {t('billing_support')}
                </h4>
              </div>
              <p className="text-slate-300 text-xs leading-relaxed">
                {t('billing_support_desc')}
              </p>
              <button onClick={() => handleAction('start_chat')} className="w-full bg-bg-dark border border-primary/20 text-primary py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary/5 transition-colors">
                {t('start_chat')}
              </button>
            </div>

            <div className="bg-[#2b3617]/40 backdrop-blur-md rounded-2xl p-6 border border-primary/5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-slate-500 text-[10px] font-black uppercase">
                  {t('payment_systems')}
                </span>
                <span className="flex items-center gap-1.5 text-primary text-[10px] font-black uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>{" "}
                  {t('operational')}
                </span>
              </div>
              <p className="text-slate-400 text-[10px] leading-tight italic uppercase opacity-60">
                High-speed secure connection verified. All transactions
                encrypted with AG-X Grade security protocol.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
