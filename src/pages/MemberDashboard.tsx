import { Search, Bell, Settings, Star, Users, PlusCircle, CreditCard, Activity, UserPlus, TrendingUp, Calendar, Gift, Coffee, ShoppingBag, Droplets, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function MemberDashboard() {
  const { t } = useApp();

  const handleAction = (action: string) => {
    toast.success(`${t(action)}...`);
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      {/* Topbar */}
      <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-bg-dark/80 backdrop-blur-md px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6 w-full max-w-xl">
          <div className="hidden lg:flex items-center bg-primary/5 rounded-full px-4 py-2 border border-primary/10 w-full">
            <Search className="w-5 h-5 text-slate-500 mr-2" />
            <input
              type="text"
              placeholder={t('dashboard') + '...'}
              className="bg-transparent border-none focus:outline-none text-sm w-full placeholder:text-slate-500 text-slate-100"
            />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => handleAction('notifications')} className="relative p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors">
            <Bell className="w-5 h-5 text-slate-300" />
            <span className="absolute top-2 right-2 flex h-2 w-2 rounded-full bg-primary"></span>
          </button>
          <button onClick={() => handleAction('settings')} className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors">
            <Settings className="w-5 h-5 text-slate-300" />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 py-8">
        {/* Greeting */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-100">
              {t('hello')}, Alex Chen
            </h2>
            <p className="text-primary/70 mt-1">
              {t('ready_to_defy')}
            </p>
          </div>
          <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 flex items-center gap-3">
            <Star className="w-8 h-8 text-primary" />
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
                {t('loyalty_points')}
              </p>
              <p className="text-xl font-black text-slate-100">2,450</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Capacity */}
              <div className="bg-primary/5 border border-primary/10 rounded-xl p-6 relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {t('live_status')}
                    </span>
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-1 text-slate-100">
                    {t('gym_capacity')}: 45%
                  </h3>
                  <p className="text-slate-400 text-sm mb-4 italic">
                    "It's a great time to work out! Peak energy, low crowd."
                  </p>
                  <div className="w-full bg-slate-800 rounded-full h-3 mb-6">
                    <div
                      className="bg-primary h-3 rounded-full"
                      style={{ width: "45%" }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-primary font-medium">
                    <Calendar className="w-4 h-4" /> {t('best_time')}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleAction('book_class')}
                  className="flex flex-col items-center justify-center p-4 bg-primary rounded-xl text-bg-dark font-bold hover:scale-[1.02] transition-transform"
                >
                  <PlusCircle className="w-8 h-8 mb-2" />
                  <span className="text-sm">{t('book_class')}</span>
                </button>
                <button
                  onClick={() => handleAction('pay_fees')}
                  className="flex flex-col items-center justify-center p-4 bg-primary/10 border border-primary/10 rounded-xl font-bold hover:bg-primary/20 transition-colors text-slate-100"
                >
                  <CreditCard className="w-8 h-8 mb-2" />
                  <span className="text-sm">{t('pay_fees')}</span>
                </button>
                <button
                  onClick={() => handleAction('my_routine')}
                  className="flex flex-col items-center justify-center p-4 bg-primary/10 border border-primary/10 rounded-xl font-bold hover:bg-primary/20 transition-colors text-slate-100"
                >
                  <Activity className="w-8 h-8 mb-2" />
                  <span className="text-sm">{t('my_routine')}</span>
                </button>
                <button
                  onClick={() => handleAction('referral')}
                  className="flex flex-col items-center justify-center p-4 bg-primary/10 border border-primary/10 rounded-xl font-bold hover:bg-primary/20 transition-colors text-slate-100"
                >
                  <UserPlus className="w-8 h-8 mb-2" />
                  <span className="text-sm">{t('referral')}</span>
                </button>
              </div>
            </div>

            {/* Training Progress */}
            <div className="bg-primary/5 border border-primary/10 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2 text-slate-100">
                  <Activity className="w-6 h-6 text-primary" /> {t('training_progress')}
                </h3>
                <button onClick={() => handleAction('view_insights')} className="text-primary text-sm font-semibold hover:underline">
                  {t('view_insights')}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-bg-dark/50 p-4 rounded-lg border border-primary/5">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      {t('body_weight')}
                    </p>
                    <span className="text-xs text-green-500">-1.2kg</span>
                  </div>
                  <p className="text-2xl font-black text-slate-100">
                    78.5{" "}
                    <span className="text-sm font-normal text-slate-500">
                      kg
                    </span>
                  </p>
                  <div className="mt-4 h-12 flex items-end gap-1">
                    <div className="w-full bg-primary/20 h-[60%] rounded-t-sm"></div>
                    <div className="w-full bg-primary/20 h-[75%] rounded-t-sm"></div>
                    <div className="w-full bg-primary/20 h-[70%] rounded-t-sm"></div>
                    <div className="w-full bg-primary h-[50%] rounded-t-sm"></div>
                  </div>
                </div>
                <div className="bg-bg-dark/50 p-4 rounded-lg border border-primary/5">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      {t('deadlift_pr')}
                    </p>
                    <TrendingUp className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-2xl font-black text-slate-100">
                    140{" "}
                    <span className="text-sm font-normal text-slate-500">
                      kg
                    </span>
                  </p>
                  <p className="text-[10px] mt-2 text-slate-500 uppercase font-bold">
                    New record set 3 days ago
                  </p>
                </div>
                <div className="bg-bg-dark/50 p-4 rounded-lg border border-primary/5">
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                      {t('consistency')}
                    </p>
                    <span className="text-xs text-primary">High</span>
                  </div>
                  <p className="text-2xl font-black text-slate-100">
                    85
                    <span className="text-sm font-normal text-slate-500">
                      %
                    </span>
                  </p>
                  <div className="mt-3 flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <span
                        key={i}
                        className="h-2 flex-1 bg-primary rounded-full"
                      ></span>
                    ))}
                    <span className="h-2 flex-1 bg-slate-700 rounded-full"></span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-primary/5 border border-primary/10 rounded-xl p-6 flex-grow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2 text-slate-100">
                  <Calendar className="w-6 h-6 text-primary" /> {t('my_schedule')}
                </h3>
                <span className="bg-primary/20 text-primary text-[10px] font-black px-2 py-0.5 rounded uppercase">
                  {t('classes_count')}
                </span>
              </div>
              <div className="space-y-4">
                <div className="bg-bg-dark/50 p-4 rounded-lg border border-primary/5">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center justify-center bg-primary/10 rounded-lg p-2 min-w-[50px]">
                      <p className="text-[10px] font-bold uppercase text-primary">
                        OCT
                      </p>
                      <p className="text-lg font-black leading-tight text-slate-100">
                        24
                      </p>
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-slate-100">
                        Advanced Yoga Flow
                      </p>
                      <p className="text-xs text-slate-500">
                        6:30 PM - 7:30 PM
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => handleAction('details')} className="flex-1 py-1.5 text-xs font-bold rounded bg-slate-800 hover:bg-slate-700 transition-colors text-slate-100">
                      {t('details')}
                    </button>
                    <button onClick={() => handleAction('cancel')} className="flex-1 py-1.5 text-xs font-bold rounded border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors">
                      {t('cancel')}
                    </button>
                  </div>
                </div>
                <div className="bg-bg-dark/50 p-4 rounded-lg border border-primary/5">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center justify-center bg-primary/10 rounded-lg p-2 min-w-[50px]">
                      <p className="text-[10px] font-bold uppercase text-primary">
                        OCT
                      </p>
                      <p className="text-lg font-black leading-tight text-slate-100">
                        26
                      </p>
                    </div>
                    <div className="flex-grow">
                      <p className="font-bold text-slate-100">HIIT Blast</p>
                      <p className="text-xs text-slate-500">
                        08:00 AM - 09:00 AM
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => handleAction('details')} className="flex-1 py-1.5 text-xs font-bold rounded bg-slate-800 hover:bg-slate-700 transition-colors text-slate-100">
                      {t('details')}
                    </button>
                    <button onClick={() => handleAction('cancel')} className="flex-1 py-1.5 text-xs font-bold rounded border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors">
                      {t('cancel')}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary rounded-xl p-6 text-bg-dark relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="text-xl font-black mb-2 leading-tight">
                  {t('refer_friend')}
                </h4>
                <p className="text-sm font-medium mb-4 opacity-80">
                  Give the gift of gravity-defying fitness.
                </p>
                <button onClick={() => handleAction('referral')} className="bg-bg-dark text-primary px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                  Send Invite <TrendingUp className="w-4 h-4 rotate-90" />
                </button>
              </div>
              <Gift className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 rotate-12" />
            </div>
          </div>
        </div>

        {/* Rewards Hub */}
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-black text-slate-100">
              {t('rewards_hub')}
            </h3>
            <p className="text-sm text-slate-500">
              Tier: <span className="text-primary font-bold">{t('elite_member')}</span>
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div onClick={() => handleAction('free_coffee')} className="aspect-square bg-primary/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-dashed border-primary/30 group cursor-pointer hover:border-primary transition-all">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4 text-primary group-hover:scale-110 transition-transform">
                <Coffee className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-center text-slate-100">
                {t('free_coffee')}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">{t('available')}</p>
            </div>
            <div onClick={() => handleAction('shop_voucher')} className="aspect-square bg-primary/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-dashed border-primary/30 group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-slate-500/20 flex items-center justify-center mb-4 text-slate-500">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-center text-slate-100">
                {t('shop_voucher')}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">550 {t('pts_more')}</p>
            </div>
            <div onClick={() => handleAction('sauna_pass')} className="aspect-square bg-primary/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-dashed border-primary/30 group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-slate-500/20 flex items-center justify-center mb-4 text-slate-500">
                <Droplets className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-center text-slate-100">
                {t('sauna_pass')}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">1200 {t('pts_more')}</p>
            </div>
            <div onClick={() => handleAction('personal_coaching')} className="aspect-square bg-primary/5 rounded-2xl flex flex-col items-center justify-center p-6 border border-dashed border-primary/30 group cursor-pointer opacity-50 hover:opacity-100 transition-opacity">
              <div className="w-12 h-12 rounded-full bg-slate-500/20 flex items-center justify-center mb-4 text-slate-500">
                <Zap className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-center text-slate-100">
                {t('personal_coaching')}
              </p>
              <p className="text-[10px] text-slate-500 mt-1">5000 {t('pts_more')}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
