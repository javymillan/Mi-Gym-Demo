import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'es' | 'en';
type Theme = 'dark' | 'light';
type Role = 'client' | 'admin';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  role: Role;
  toggleRole: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  es: {
    // Sidebar
    dashboard: 'Panel Control',
    workouts: 'Entrenamientos',
    nutrition: 'Nutrición',
    billing: 'Facturación',
    admin: 'Admin',
    logout: 'Cerrar Sesión',
    pro_member: 'Miembro Pro',
    client_mode: 'Modo Cliente',
    admin_mode: 'Modo Admin',
    
    // Member Dashboard
    hello: 'Hola',
    ready_to_defy: '¿Listo para desafiar la gravedad hoy? Tu energía está al máximo.',
    loyalty_points: 'Puntos de Lealtad',
    gym_capacity: 'Capacidad del Gimnasio',
    live_status: 'Estado en Vivo',
    best_time: 'Mejor momento para ir: Ahora hasta las 4:00 PM',
    book_class: 'Reservar Clase',
    pay_fees: 'Pagar Cuotas',
    my_routine: 'Mi Rutina',
    referral: 'Referidos',
    training_progress: 'Progreso de Entrenamiento',
    view_insights: 'Ver Análisis',
    body_weight: 'Peso Corporal',
    deadlift_pr: 'PR de Peso Muerto',
    consistency: 'Consistencia',
    my_schedule: 'Mi Horario',
    classes_count: '2 Clases',
    details: 'Detalles',
    cancel: 'Cancelar',
    refer_friend: '¡Refiere a un amigo, obtén un mes gratis!',
    rewards_hub: 'Centro de Recompensas',
    elite_member: 'MIEMBRO ELITE',
    free_coffee: 'Token de Café Gratis',
    shop_voucher: 'Cupón de Tienda 20%',
    sauna_pass: 'Pase de Sauna',
    personal_coaching: 'Entrenamiento Personal',
    available: 'Disponible',
    pts_more: 'pts más',

    // Workout Dashboard
    current_workout: 'Entrenamiento Actual',
    finish_session: 'Finalizar Sesión',
    session_progress: 'Progreso de la Sesión',
    est_burn: 'Quema Est.',
    new_pr_potential: 'Potencial de Nuevo PR',
    pr_potential_msg: 'Estás a 2 repeticiones de superar tu PR de Press de Banca hoy.',
    exercise_detail: 'Detalle del Ejercicio',
    add_exercise: 'Añadir Ejercicio',
    set: 'Serie',
    target_reps: 'Reps Objetivo',
    weight_kg: 'Peso (kg)',
    rpe: 'RPE',
    history: 'Historial',
    log_set: 'Registrar Serie',
    performance: 'Rendimiento',
    strength_index: 'Índice de Fuerza',
    all_time_prs: 'PRs Históricos',
    ai_insights: 'Análisis de IA',

    // Nutrition Dashboard
    daily_macros: 'Macros Diarios',
    nutrition_desc: 'Optimización de nutrientes y calorías en tiempo real',
    calories: 'Calorías',
    protein: 'Proteína',
    carbs: 'Carbohidratos',
    fats: 'Grasas',
    meal_plan: 'Plan de Comidas',
    hydration: 'Hidratación',
    daily_stack: 'Suplementos Diarios',
    macro_dist: 'Distribución de Macros',

    // Billing Center
    billing_center: 'Centro de Facturación',
    billing_desc: 'Gestiona tus suscripciones y pagos de alto rendimiento.',
    total_spent: 'Total Gastado (Mes)',
    pending_payments: 'Pagos Pendientes',
    active_plans: 'Planes Activos',
    current_subscription: 'Suscripción Actual',
    active: 'Activo',
    next_renewal: 'Próxima Renovación',
    amount: 'Monto',
    auto_renew: 'Auto-renovación',
    payment_methods: 'Métodos de Pago',
    add_card: 'Añadir Tarjeta',
    card_holder: 'Titular',
    expires: 'Expira',
    link_payment: 'Vincular Pago',
    transaction_history: 'Historial de Transacciones',
    date: 'Fecha',
    description: 'Descripción',
    status: 'Estado',
    action: 'Acción',
    retry: 'Reintentar',
    view_all_history: 'Ver Todo el Historial',
    upcoming_charges: 'Próximos Cargos',
    billing_support: 'Soporte de Facturación',
    billing_support_desc: '¿Tienes dudas sobre un cargo? Nuestro equipo está disponible 24/7.',
    start_chat: 'Iniciar Chat',
    payment_systems: 'Sistemas de Pago',
    operational: 'Operativo',

    // Admin Dashboard
    search_placeholder: 'Buscar miembros, clases o reportes...',
    super_admin: 'Super Admin',
    real_time_occupancy: 'Ocupación en Tiempo Real',
    live_now: 'En Vivo',
    monthly_revenue: 'Ingresos Mensuales',
    new_members: 'Nuevos Miembros',
    this_week: 'Esta Semana',
    ai_predictive_alerts: 'Alertas Predictivas ANNA AI',
    churn_risk_desc: 'Análisis de riesgo basado en biometría y asistencia',
    recent_activity: 'Actividad Reciente',
    inventory_alert: 'Alerta de Inventario',
    upcoming_events: 'Próximos Eventos',
    pending_requests: 'Solicitudes Pendientes',
    server_status: 'Estado del Servidor',
  },
  en: {
    // Sidebar
    dashboard: 'Dashboard',
    workouts: 'Workouts',
    nutrition: 'Nutrition',
    billing: 'Billing',
    admin: 'Admin',
    logout: 'Logout',
    pro_member: 'Pro Member',
    client_mode: 'Client Mode',
    admin_mode: 'Admin Mode',

    // Member Dashboard
    hello: 'Hello',
    ready_to_defy: 'Ready to defy gravity today? Your energy is peaking.',
    loyalty_points: 'Loyalty Points',
    gym_capacity: 'Gym Capacity',
    live_status: 'Live Status',
    best_time: 'Best time to go: Now until 4:00 PM',
    book_class: 'Book Class',
    pay_fees: 'Pay Fees',
    my_routine: 'My Routine',
    referral: 'Referral',
    training_progress: 'Training Progress',
    view_insights: 'View Insights',
    body_weight: 'Body Weight',
    deadlift_pr: 'Deadlift PR',
    consistency: 'Consistency',
    my_schedule: 'My Schedule',
    classes_count: '2 Classes',
    details: 'Details',
    cancel: 'Cancel',
    refer_friend: 'Refer a friend, get a month free!',
    rewards_hub: 'Rewards Hub',
    elite_member: 'ELITE MEMBER',
    free_coffee: 'Free Coffee Token',
    shop_voucher: '20% Shop Voucher',
    sauna_pass: 'Sauna Guest Pass',
    personal_coaching: 'Personal Coaching',
    available: 'Available',
    pts_more: 'pts more',

    // Workout Dashboard
    current_workout: 'Current Workout',
    finish_session: 'Finish Session',
    session_progress: 'Session Progress',
    est_burn: 'Est. Burn',
    new_pr_potential: 'New PR Potential',
    pr_potential_msg: "You're 2 reps away from beating your Bench Press PR today.",
    exercise_detail: 'Exercise Detail',
    add_exercise: 'Add Exercise',
    set: 'Set',
    target_reps: 'Target Reps',
    weight_kg: 'Weight (kg)',
    rpe: 'RPE',
    history: 'History',
    log_set: 'Log Set',
    performance: 'Performance',
    strength_index: 'Strength Index',
    all_time_prs: 'All-Time PRs',
    ai_insights: 'AI Trainer Insights',

    // Nutrition Dashboard
    daily_macros: 'Daily Macros',
    nutrition_desc: 'Real-time nutrient and calorie optimization',
    calories: 'Calories',
    protein: 'Protein',
    carbs: 'Carbs',
    fats: 'Fats',
    meal_plan: "Today's Meal Plan",
    hydration: 'Hydration',
    daily_stack: 'Daily Stack',
    macro_dist: 'Macro Distribution',

    // Billing Center
    billing_center: 'Billing Center',
    billing_desc: 'Manage your high-performance subscriptions and payments.',
    total_spent: 'Total Spent (MTD)',
    pending_payments: 'Pending Payments',
    active_plans: 'Active Plans',
    current_subscription: 'Current Subscription',
    active: 'Active',
    next_renewal: 'Next Renewal',
    amount: 'Amount',
    auto_renew: 'Auto-renew',
    payment_methods: 'Payment Methods',
    add_card: 'Add Card',
    card_holder: 'Card Holder',
    expires: 'Expires',
    link_payment: 'Link Payment',
    transaction_history: 'Transaction History',
    date: 'Date',
    description: 'Description',
    status: 'Status',
    action: 'Action',
    retry: 'Retry',
    view_all_history: 'View All History',
    upcoming_charges: 'Upcoming Charges',
    billing_support: 'Billing Support',
    billing_support_desc: 'Have a question about a charge? Our team is available 24/7.',
    start_chat: 'Start Chat',
    payment_systems: 'Payment Systems',
    operational: 'Operational',

    // Admin Dashboard
    search_placeholder: 'Search members, classes or reports...',
    super_admin: 'Super Admin',
    real_time_occupancy: 'Real-time Occupancy',
    live_now: 'Live Now',
    monthly_revenue: 'Monthly Revenue',
    new_members: 'New Members',
    this_week: 'This Week',
    ai_predictive_alerts: 'ANNA AI Predictive Alerts',
    churn_risk_desc: 'Churn risk analysis based on biometric & attendance patterns',
    recent_activity: 'Recent Activity',
    inventory_alert: 'Inventory Alert',
    upcoming_events: 'Upcoming Events',
    pending_requests: 'Pending Requests',
    server_status: 'Server Status',
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');
  const [theme, setTheme] = useState<Theme>('dark');
  const [role, setRole] = useState<Role>('client');

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleRole = () => {
    setRole(prev => prev === 'client' ? 'admin' : 'client');
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <AppContext.Provider value={{ language, setLanguage, theme, toggleTheme, role, toggleRole, t }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
