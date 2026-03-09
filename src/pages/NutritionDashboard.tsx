import { Calendar, Share2, Utensils, Droplets, Pill, CheckCircle, Sunrise, Sun, Zap, Moon, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function NutritionDashboard() {
  const { t } = useApp();

  const handleAction = (action: string) => {
    toast.success(`${t(action)}...`);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-bg-dark/50 p-8 custom-scrollbar">
      <header className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-4xl font-black text-slate-100 tracking-tight">
            {t('daily_macros')}
          </h2>
          <p className="text-slate-400">
            {t('nutrition_desc')}
          </p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => handleAction('calendar')} className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-primary transition-colors">
            <Calendar className="w-5 h-5" />
          </button>
          <button onClick={() => handleAction('share')} className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-primary transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 grid grid-cols-4 gap-4">
          {/* Macro Rings */}
          <div className="col-span-4 bg-slate-900/50 border border-slate-800 rounded-3xl p-6 flex items-center justify-around">
            <div className="relative flex flex-col items-center">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="8"
                    className="text-slate-800"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray="264"
                    strokeDashoffset="66"
                    strokeLinecap="round"
                    className="text-primary"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-black text-slate-100">
                    2,450
                  </span>
                  <span className="text-[10px] uppercase tracking-tighter text-slate-400 font-bold">
                    {t('calories')}
                  </span>
                </div>
              </div>
              <p className="mt-2 text-sm font-semibold text-primary">
                75% of target
              </p>
            </div>
            <div className="flex gap-8">
              {[
                {
                  label: t('protein'),
                  val: "180g",
                  color: "text-primary",
                  offset: 50,
                },
                {
                  label: t('carbs'),
                  val: "210g",
                  color: "text-blue-400",
                  offset: 100,
                },
                {
                  label: t('fats'),
                  val: "65g",
                  color: "text-orange-400",
                  offset: 180,
                },
              ].map((m, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="relative w-20 h-20 flex items-center justify-center">
                    <svg
                      className="w-full h-full -rotate-90"
                      viewBox="0 0 100 100"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="10"
                        className="text-slate-800"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        fill="transparent"
                        stroke="currentColor"
                        strokeWidth="10"
                        strokeDasharray="251"
                        strokeDashoffset={m.offset}
                        strokeLinecap="round"
                        className={m.color}
                      />
                    </svg>
                    <span className="absolute text-xs font-bold text-slate-100">
                      {m.val}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Meal Plan */}
          <div className="col-span-4 bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                <Utensils className="w-6 h-6 text-primary" /> {t('meal_plan')}
              </h3>
              <span className="text-xs text-slate-500 font-bold px-3 py-1 bg-slate-800 rounded-full">
                NOV 14
              </span>
            </div>
            <div className="space-y-4">
              {[
                {
                  name: "Breakfast",
                  time: "07:30 AM",
                  desc: "Greek Yogurt Bowl + Granola",
                  cals: "450 kcal",
                  pro: "35g Protein",
                  icon: Sunrise,
                  done: true,
                },
                {
                  name: "Lunch",
                  time: "12:30 PM",
                  desc: "Grilled Salmon & Quinoa Salad",
                  cals: "680 kcal",
                  pro: "42g Protein",
                  icon: Sun,
                  done: false,
                },
                {
                  name: "Post-Workout",
                  time: "04:45 PM",
                  desc: "Whey Isolate + Banana",
                  cals: "240 kcal",
                  pro: "25g Protein",
                  icon: Zap,
                  done: false,
                  active: true,
                },
                {
                  name: "Dinner",
                  time: "07:30 PM",
                  desc: "Lean Beef Stir-fry with Broccoli",
                  cals: "720 kcal",
                  pro: "50g Protein",
                  icon: Moon,
                  done: false,
                },
              ].map((meal, i) => (
                <div
                  key={i}
                  className={`group flex items-center gap-4 p-4 rounded-2xl transition-all ${meal.active ? "bg-primary/5 border border-primary/20" : "bg-slate-800/40 border border-slate-700"}`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${meal.active ? "bg-primary/20 text-primary" : "bg-slate-700 text-primary"}`}
                  >
                    <meal.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4
                        className={`font-bold ${meal.active ? "text-primary" : "text-slate-100"}`}
                      >
                        {meal.name}
                      </h4>
                      <span
                        className={`text-xs font-bold ${meal.active ? "text-primary/60" : "text-slate-500"}`}
                      >
                        {meal.time}
                      </span>
                    </div>
                    <p
                      className={`text-sm ${meal.active ? "text-slate-300" : "text-slate-400"}`}
                    >
                      {meal.desc}
                    </p>
                    <div className="flex gap-3 mt-1">
                      <span
                        className={`text-[10px] font-bold uppercase ${meal.active ? "text-primary" : "text-primary/80"}`}
                      >
                        {meal.cals}
                      </span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">
                        {meal.pro}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAction('meal_done')}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${meal.done ? "bg-primary text-bg-dark" : "bg-slate-700 text-slate-400 border border-slate-600"}`}
                  >
                    <CheckCircle className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          {/* Hydration */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-blue-400" /> {t('hydration')}
              </h3>
              <button onClick={() => handleAction('add_water')} className="p-1.5 rounded-lg bg-blue-400/10 text-blue-400 hover:bg-blue-400/20 transition-colors">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-8 px-4">
              <div className="relative w-20 h-40 bg-slate-800 border-2 border-slate-700 rounded-2xl overflow-hidden shadow-inner">
                <div
                  className="absolute bottom-0 w-full bg-blue-500/80"
                  style={{ height: "65%" }}
                ></div>
              </div>
              <div className="flex flex-col">
                <p className="text-3xl font-black text-slate-100">
                  2.4<span className="text-sm text-slate-500 ml-1">L</span>
                </p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                  Target: 3.5L
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>{" "}
                    65% Complete
                  </div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-slate-700"></span>{" "}
                    1.1L Remaining
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Supplements */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-6">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 mb-6">
              <Pill className="w-5 h-5 text-primary" /> {t('daily_stack')}
            </h3>
            <div className="space-y-3">
              {[
                {
                  name: "Whey Isolate",
                  desc: "POST-WORKOUT • 30G",
                  done: true,
                },
                { name: "Creatine Mono", desc: "PRE-WORKOUT • 5G", done: true },
                {
                  name: "ZMA Complex",
                  desc: "BEFORE BED • 3 CAPS",
                  done: false,
                },
              ].map((s, i) => (
                <div
                  key={i}
                  onClick={() => handleAction('supplement_toggle')}
                  className={`flex items-center justify-between p-3 bg-slate-800/30 border border-slate-800 rounded-xl cursor-pointer ${!s.done && "opacity-60"}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.done ? "bg-primary/10" : "bg-slate-700"}`}
                    >
                      <Pill
                        className={`w-4 h-4 ${s.done ? "text-primary" : "text-slate-400"}`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-200 leading-none">
                        {s.name}
                      </p>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                  {s.done ? (
                    <CheckCircle className="w-5 h-5 text-primary" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-700"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Macro Distribution */}
          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6">
            <h3 className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-4">
              {t('macro_dist')}
            </h3>
            <div className="space-y-4">
              {[
                {
                  label: t('protein'),
                  val: "150g / 200g",
                  color: "bg-primary",
                  pct: "75%",
                  text: "text-primary",
                },
                {
                  label: t('carbs'),
                  val: "210g / 350g",
                  color: "bg-blue-400",
                  pct: "60%",
                  text: "text-blue-400",
                },
                {
                  label: t('fats'),
                  val: "65g / 85g",
                  color: "bg-orange-400",
                  pct: "76%",
                  text: "text-orange-400",
                },
              ].map((m, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-200">{m.label}</span>
                    <span className={m.text}>{m.val}</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${m.color}`}
                      style={{ width: m.pct }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
