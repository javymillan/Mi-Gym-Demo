import { Timer, Plus, PlayCircle, Dumbbell, MoreVertical, History, Undo, StickyNote, TrendingUp, Medal, Zap } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export default function WorkoutDashboard() {
  const { t } = useApp();

  const handleAction = (action: string) => {
    toast.success(`${t(action)}...`);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="h-20 flex items-center justify-between px-8 border-b border-primary/5 shrink-0 bg-bg-dark">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-slate-100">{t('current_workout')}</h1>
          <div className="h-4 w-[1px] bg-primary/20"></div>
          <span className="text-slate-400 font-medium italic">
            Hypertrophy - Chest & Tris
          </span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
            <Timer className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono font-bold text-primary">
              00:42:18
            </span>
          </div>
          <button 
            onClick={() => handleAction('finish_session')}
            className="bg-primary px-6 py-2 rounded-xl text-bg-dark font-bold text-sm hover:scale-105 transition-transform"
          >
            {t('finish_session')}
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* Progress Section */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900/40 border border-primary/10 p-6 rounded-2xl flex flex-col justify-between">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <h3 className="text-sm font-medium text-slate-400 mb-1">
                    {t('session_progress')}
                  </h3>
                  <p className="text-3xl font-black text-slate-100 italic">
                    65%{" "}
                    <span className="text-sm font-normal text-slate-500 not-italic ml-2">
                      4 of 6 exercises
                    </span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-primary uppercase tracking-tighter">
                    {t('est_burn')}
                  </p>
                  <p className="text-xl font-bold text-slate-100">342 kcal</p>
                </div>
              </div>
              <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
            </div>
            <div className="bg-primary/10 border border-primary/30 p-6 rounded-2xl flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-2">
                <Medal className="w-6 h-6 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-widest text-primary">
                  {t('new_pr_potential')}
                </h3>
              </div>
              <p className="text-slate-200 text-sm mb-4">
                {t('pr_potential_msg')}
              </p>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-primary border border-bg-dark"></div>
                  <div className="w-6 h-6 rounded-full bg-primary/60 border border-bg-dark"></div>
                  <div className="w-6 h-6 rounded-full bg-primary/30 border border-bg-dark"></div>
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  Join 4 others training now
                </span>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Exercise List */}
            <div className="xl:col-span-2 flex flex-col gap-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold italic uppercase tracking-wider text-slate-100">
                  {t('exercise_detail')}
                </h2>
                <button 
                  onClick={() => handleAction('add_exercise')}
                  className="text-primary text-sm font-bold hover:underline flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> {t('add_exercise')}
                </button>
              </div>

              {/* Exercise 1 */}
              <div className="bg-slate-900/60 border-l-4 border-l-primary border border-primary/10 rounded-xl overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-32 rounded-lg bg-slate-800 relative group overflow-hidden shrink-0 flex items-center justify-center">
                    <Dumbbell className="w-12 h-12 text-slate-600" />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                      <PlayCircle className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold text-slate-100">
                          Barbell Bench Press
                        </h4>
                        <p className="text-xs text-slate-500 font-medium mb-4 uppercase tracking-widest">
                          Primary: Pectorals • Secondary: Triceps
                        </p>
                      </div>
                      <MoreVertical className="w-5 h-5 text-slate-500 cursor-pointer hover:text-primary" />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('set')}
                        </span>
                        <span className="text-lg font-bold text-slate-100">
                          1/4
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('target_reps')}
                        </span>
                        <span className="text-lg font-bold text-slate-100">
                          8-10
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('weight_kg')}
                        </span>
                        <input
                          type="text"
                          defaultValue="100"
                          className="bg-slate-800/50 border-none rounded p-1 text-lg font-bold text-primary focus:ring-1 focus:ring-primary w-16 outline-none"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('rpe')}
                        </span>
                        <span className="text-lg font-bold text-slate-400">
                          8.5
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900/80 px-6 py-3 flex gap-4 border-t border-primary/5">
                  <button 
                    onClick={() => handleAction('history')}
                    className="flex-1 py-2 bg-primary/20 text-primary border border-primary/30 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <History className="w-4 h-4" /> {t('history')}
                  </button>
                  <button 
                    onClick={() => handleAction('log_set')}
                    className="flex-1 py-2 bg-primary text-bg-dark rounded-lg font-bold text-xs uppercase tracking-widest"
                  >
                    {t('log_set')}
                  </button>
                </div>
              </div>

              {/* Exercise 2 Completed */}
              <div className="bg-slate-900/20 border border-slate-700/30 rounded-xl overflow-hidden opacity-60">
                <div className="p-6 flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-32 rounded-lg bg-slate-800/20 relative shrink-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-6 h-6 rounded-full bg-primary"></div>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold line-through text-slate-500">
                          Incline Dumbbell Flyes
                        </h4>
                        <p className="text-xs text-slate-600 font-medium mb-4 uppercase tracking-widest">
                          Completed: 3 Sets @ 24kg
                        </p>
                      </div>
                      <Undo onClick={() => handleAction('undo')} className="w-5 h-5 text-slate-700 cursor-pointer hover:text-primary" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="px-3 py-1 bg-slate-800/50 rounded text-xs font-bold text-slate-500">
                        SET 1: 12 REPS
                      </div>
                      <div className="px-3 py-1 bg-slate-800/50 rounded text-xs font-bold text-slate-500">
                        SET 2: 12 REPS
                      </div>
                      <div className="px-3 py-1 bg-slate-800/50 rounded text-xs font-bold text-slate-500">
                        SET 3: 10 REPS
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Exercise 3 */}
              <div className="bg-slate-900/60 border border-primary/10 rounded-xl overflow-hidden">
                <div className="p-6 flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-32 rounded-lg bg-slate-800 relative group overflow-hidden shrink-0 flex items-center justify-center">
                    <Dumbbell className="w-12 h-12 text-slate-600" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-lg font-bold text-slate-100">
                          Cable Tricep Pushdowns
                        </h4>
                        <p className="text-xs text-slate-500 font-medium mb-4 uppercase tracking-widest">
                          Primary: Triceps
                        </p>
                      </div>
                      <MoreVertical className="w-5 h-5 text-slate-500 cursor-pointer hover:text-primary" />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('set')}
                        </span>
                        <span className="text-lg font-bold text-slate-100">
                          0/3
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('target_reps')}
                        </span>
                        <span className="text-lg font-bold text-slate-100">
                          12-15
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          {t('weight_kg')}
                        </span>
                        <input
                          type="text"
                          defaultValue="35"
                          className="bg-slate-800/50 border-none rounded p-1 text-lg font-bold text-primary focus:ring-1 focus:ring-primary w-16 outline-none"
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                          Notes
                        </span>
                        <StickyNote onClick={() => handleAction('notes')} className="w-5 h-5 text-slate-500 cursor-pointer" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-900/80 px-6 py-3 flex gap-4 border-t border-primary/5">
                  <button 
                    onClick={() => handleAction('history')}
                    className="flex-1 py-2 bg-primary/20 text-primary border border-primary/30 rounded-lg font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                  >
                    <History className="w-4 h-4" /> {t('history')}
                  </button>
                  <button 
                    onClick={() => handleAction('log_set')}
                    className="flex-1 py-2 bg-primary text-bg-dark rounded-lg font-bold text-xs uppercase tracking-widest"
                  >
                    {t('log_set')}
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar Metrics */}
            <div className="flex flex-col gap-6">
              <h2 className="text-xl font-bold italic uppercase tracking-wider mb-2 text-slate-100">
                {t('performance')}
              </h2>

              {/* Chart */}
              <div className="bg-slate-900/40 border border-primary/10 p-6 rounded-2xl">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">
                      {t('strength_index')}
                    </p>
                    <h4 className="text-2xl font-black text-primary">
                      +12.4%{" "}
                      <span className="text-xs font-normal text-slate-400 not-italic">
                        vs last month
                      </span>
                    </h4>
                  </div>
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div className="h-32 flex items-end gap-2 mb-4">
                  {[40, 55, 48, 70, 65, 100].map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-t relative group ${i === 5 ? "bg-primary" : "bg-primary/30"}`}
                      style={{ height: `${h}%` }}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                  <span>Wk 1</span>
                  <span>Wk 2</span>
                  <span>Wk 3</span>
                  <span>Wk 4</span>
                  <span>Wk 5</span>
                  <span>Wk 6</span>
                </div>
              </div>

              {/* PRs */}
              <div className="bg-slate-900/40 border border-primary/10 p-6 rounded-2xl">
                <h3 className="text-sm font-bold uppercase tracking-widest mb-4 text-slate-100">
                  {t('all_time_prs')}
                </h3>
                <div className="flex flex-col gap-4">
                  {[
                    { name: "Squat", val: "160 kg" },
                    { name: "Deadlift", val: "210 kg" },
                    { name: "Bench Press", val: "115 kg", highlight: true },
                  ].map((pr, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl border border-slate-700/30"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                          <Zap className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-slate-200">
                          {pr.name}
                        </span>
                      </div>
                      <span
                        className={`text-sm font-bold ${pr.highlight ? "text-primary" : "text-slate-100"}`}
                      >
                        {pr.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insights */}
              <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10">
                <div className="flex items-center gap-3 mb-3">
                  <Zap className="w-5 h-5 text-primary" />
                  <h3 className="text-sm font-bold text-slate-200">
                    {t('ai_insights')}
                  </h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed italic">
                  "Your bench press velocity is increasing. Consider adding
                  2.5kg to your top set next session to maintain the hypertrophy
                  stimulus."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
