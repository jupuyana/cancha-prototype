import React, { useState, useEffect } from 'react';
import {
  Search, Calendar, Users, User, Bell, MapPin, Star, Heart,
  ChevronRight, ChevronLeft, ArrowLeft, SlidersHorizontal, Map,
  List, Check, Share2, Plus, Minus, X, Trophy, Flame, Tv,
  Tag, CreditCard, Crown, Settings, Info, ChevronDown, Clock,
  Sparkles, Target, MessageCircle, Heart as HeartIcon, QrCode,
  CalendarPlus, ArrowRight, Wifi, Battery, Signal, Zap
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════
// DATA MOCK
// ═══════════════════════════════════════════════════════════

const SPORTS = {
  golf: { label: 'Golf', icon: '⛳', color: '#1B4332', count: 4 },
  padel: { label: 'Pádel', icon: '🎾', color: '#52796F', count: 5 },
  tenis: { label: 'Tenis', icon: '🎾', color: '#354F52', count: 4 },
  futbol: { label: 'Microfútbol', icon: '⚽', color: '#2D6A4F', count: 6 },
};

const CLUBS = [
  // Golf — clubes reales de Santiago
  { id: 1, sport: 'golf', name: 'Club de Golf Los Leones', comuna: 'Lo Barnechea', distance: 12.4, rating: 4.9, reviews: 142, price: 65000, slots: 4, featured: true, gridCol: 0, gradient: 'from-emerald-900 via-emerald-700 to-emerald-500' },
  { id: 2, sport: 'golf', name: 'Las Brisas de Chicureo', comuna: 'Colina', distance: 24.1, rating: 4.7, reviews: 98, price: 55000, slots: 6, gridCol: 1, gradient: 'from-green-900 via-green-700 to-lime-600' },
  { id: 3, sport: 'golf', name: 'Sport Francés', comuna: 'Las Condes', distance: 5.2, rating: 4.6, reviews: 211, price: 48000, slots: 2, gridCol: 2, gradient: 'from-emerald-800 via-teal-700 to-emerald-500' },
  { id: 4, sport: 'golf', name: 'Prince of Wales', comuna: 'La Reina', distance: 8.7, rating: 4.8, reviews: 167, price: 52000, slots: 3, gridCol: 3, gradient: 'from-green-800 via-emerald-600 to-green-400' },
  // Pádel
  { id: 5, sport: 'padel', name: 'Padel Park Vitacura', comuna: 'Vitacura', distance: 2.1, rating: 4.8, reviews: 234, price: 18000, slots: 3, featured: true, gridCol: 0, gradient: 'from-orange-900 via-amber-700 to-orange-500' },
  { id: 6, sport: 'padel', name: 'Club Pádel Las Condes', comuna: 'Las Condes', distance: 4.5, rating: 4.6, reviews: 178, price: 16000, slots: 5, gridCol: 1, gradient: 'from-red-900 via-orange-700 to-amber-600' },
  { id: 7, sport: 'padel', name: 'WePadel La Dehesa', comuna: 'Lo Barnechea', distance: 9.8, rating: 4.7, reviews: 134, price: 20000, slots: 2, gridCol: 2, gradient: 'from-orange-800 via-red-700 to-orange-500' },
  { id: 8, sport: 'padel', name: 'Padel Pro Ñuñoa', comuna: 'Ñuñoa', distance: 6.3, rating: 4.5, reviews: 89, price: 14000, slots: 6, gridCol: 3, gradient: 'from-amber-900 via-orange-700 to-yellow-600' },
  { id: 9, sport: 'padel', name: 'Top Padel Providencia', comuna: 'Providencia', distance: 3.8, rating: 4.6, reviews: 156, price: 17000, slots: 4, gridCol: 0, gradient: 'from-orange-900 via-amber-800 to-orange-600' },
  // Tenis
  { id: 10, sport: 'tenis', name: 'Club Manquehue', comuna: 'Vitacura', distance: 3.2, rating: 4.8, reviews: 312, price: 15000, slots: 4, featured: true, gridCol: 0, gradient: 'from-blue-900 via-indigo-700 to-blue-500' },
  { id: 11, sport: 'tenis', name: 'Stade Français', comuna: 'Vitacura', distance: 3.8, rating: 4.9, reviews: 287, price: 18000, slots: 3, gridCol: 1, gradient: 'from-indigo-900 via-blue-700 to-cyan-500' },
  { id: 12, sport: 'tenis', name: 'Club Príncipe de Gales', comuna: 'La Reina', distance: 7.4, rating: 4.7, reviews: 145, price: 14000, slots: 5, gridCol: 2, gradient: 'from-slate-900 via-blue-800 to-indigo-600' },
  { id: 13, sport: 'tenis', name: 'Club Israelita Maccabi', comuna: 'Lo Barnechea', distance: 10.2, rating: 4.6, reviews: 98, price: 12000, slots: 6, gridCol: 3, gradient: 'from-blue-900 via-cyan-700 to-blue-500' },
  // Microfútbol
  { id: 14, sport: 'futbol', name: 'Gol y Gol Vitacura', comuna: 'Vitacura', distance: 4.2, rating: 4.7, reviews: 421, price: 35000, slots: 3, featured: true, gridCol: 0, gradient: 'from-green-900 via-emerald-700 to-green-500' },
  { id: 15, sport: 'futbol', name: 'Pichanga Las Condes', comuna: 'Las Condes', distance: 3.1, rating: 4.5, reviews: 312, price: 28000, slots: 5, gridCol: 1, gradient: 'from-emerald-900 via-green-700 to-lime-600' },
  { id: 16, sport: 'futbol', name: 'CityFútbol Providencia', comuna: 'Providencia', distance: 5.8, rating: 4.6, reviews: 287, price: 32000, slots: 4, gridCol: 2, gradient: 'from-green-800 via-emerald-600 to-teal-500' },
  { id: 17, sport: 'futbol', name: 'Cancha 7 Ñuñoa', comuna: 'Ñuñoa', distance: 6.4, rating: 4.4, reviews: 198, price: 25000, slots: 7, gridCol: 3, gradient: 'from-lime-900 via-green-700 to-emerald-500' },
  { id: 18, sport: 'futbol', name: 'Estadio Israelita Las Condes', comuna: 'Las Condes', distance: 4.8, rating: 4.8, reviews: 156, price: 38000, slots: 2, gridCol: 0, gradient: 'from-emerald-900 via-green-800 to-green-600' },
  { id: 19, sport: 'futbol', name: 'Stadio Italiano', comuna: 'Las Condes', distance: 5.1, rating: 4.7, reviews: 234, price: 30000, slots: 4, gridCol: 1, gradient: 'from-green-900 via-emerald-700 to-green-500' },
];

// ═══════════════════════════════════════════════════════════
// IMAGES — Single grid image with 4 rows (sports) × 4 cols (variants)
// ═══════════════════════════════════════════════════════════
// Una sola imagen con grid de 4x4. Recortamos por CSS background-position:
// - Fila (row) por deporte: golf=0, microfútbol=1, tenis=2, pádel=3
// - Columna (col) por club dentro del deporte: 0-3

const GRID_IMAGE = 'https://res.cloudinary.com/dcri2x3z8/image/upload/v1779835577/Canchas_qc4fsb.png';

const SPORT_ROW = {
  golf: 0,    // fila 1 (top)
  futbol: 1,  // fila 2
  tenis: 2,   // fila 3
  padel: 3,   // fila 4 (bottom)
};

// Helper: returns CSS to crop the grid for a given sport + variant column
const getGridCrop = (sport, col) => {
  const row = SPORT_ROW[sport] ?? 0;
  const colIdx = Math.min(col ?? 0, 3);
  // backgroundSize 400% means image is shown at 4x size, so we see 1/4 of it
  // backgroundPosition with percentages: each step is (100% / (n-1)) where n=4
  return {
    backgroundImage: `url(${GRID_IMAGE})`,
    backgroundSize: '400% 400%',
    backgroundPosition: `${(colIdx / 3) * 100}% ${(row / 3) * 100}%`,
    backgroundRepeat: 'no-repeat',
  };
};

const COMMUNITY_POSTS = [
  {
    id: 0, type: 'canal13', author: 'Canal 13 Deportes', avatar: '13',
    title: 'Chile Open de Golf — Stream en vivo este domingo',
    body: 'Los mejores momentos del torneo, narrados por Pedro Carcuro. Acceso exclusivo para Cancha Plus.',
    thumb: 'from-emerald-900 to-emerald-600',
    time: 'Hace 2 horas',
  },
  {
    id: 1, type: 'event', author: 'Catalina Errázuriz', avatar: 'CE',
    title: 'Torneo amistoso de pádel · Sábado 14',
    body: 'Padel Park Vitacura · 10:00 · 8 cupos disponibles · $15.000 p/p',
    badge: 'Torneo',
    time: 'Hace 5 horas',
  },
  {
    id: 2, type: 'search', author: 'Andrés Vial', avatar: 'AV',
    title: 'Busco 4to jugador de pádel',
    body: 'Sábado 18:00, Club Pádel Las Condes. Nivel intermedio, partido amistoso.',
    badge: 'Busco jugador',
    time: 'Hace 8 horas',
  },
  {
    id: 3, type: 'ranking', author: 'Cancha', avatar: '🏆',
    title: 'Tu posición esta semana: #14',
    body: 'Has jugado 3 reservas. Sube 2 puestos jugando una vez más esta semana.',
    badge: 'Ranking',
    time: 'Hoy',
  },
  {
    id: 4, type: 'event', author: 'Felipe Larraín', avatar: 'FL',
    title: 'Liga interna Golf Los Leones · Inscripciones',
    body: 'Categoría handicap 0-18. Inicia 20 de diciembre. Cupos limitados.',
    badge: 'Liga',
    time: 'Ayer',
  },
];

const ADD_ONS_BY_SPORT = {
  golf: [
    { id: 'cart', label: 'Carro de golf', price: 12000 },
    { id: 'caddie', label: 'Caddie profesional', price: 25000 },
    { id: 'clubs', label: 'Arriendo de palos', price: 18000 },
  ],
  padel: [
    { id: 'rackets', label: 'Arriendo de paletas (2)', price: 5000 },
    { id: 'balls', label: 'Pelotas oficiales', price: 2000 },
    { id: 'water', label: 'Agua + toallas', price: 3000 },
  ],
  tenis: [
    { id: 'rackets', label: 'Arriendo de raquetas (2)', price: 6000 },
    { id: 'balls', label: 'Tubo de pelotas', price: 4000 },
    { id: 'water', label: 'Agua + toallas', price: 3000 },
  ],
  futbol: [
    { id: 'ball', label: 'Balón oficial', price: 3000 },
    { id: 'bibs', label: 'Petos (10 unidades)', price: 5000 },
    { id: 'arbitro', label: 'Árbitro profesional', price: 25000 },
    { id: 'water', label: 'Agua para 10 jugadores', price: 8000 },
  ],
};

const NEXT_BOOKING = {
  club: CLUBS[0],
  date: 'Sáb 14 Dic',
  time: '10:00',
  daysAway: 2,
};

// ═══════════════════════════════════════════════════════════
// UTILS
// ═══════════════════════════════════════════════════════════

const formatCLP = (n) => `$${n.toLocaleString('es-CL').replace(/,/g, '.')}`;

const next7Days = () => {
  const labels = ['Hoy', 'Mañana'];
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const arr = [];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    arr.push({
      key: i,
      label: i < 2 ? labels[i] : days[d.getDay()],
      num: d.getDate(),
      isToday: i === 0,
    });
  }
  return arr;
};

const SLOTS = [
  '07:00', '08:00', '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
  '19:00', '20:00', '21:00',
];

// pseudo-random availability per club/day
const slotAvailability = (clubId, dayKey, slotIdx) => {
  const seed = (clubId * 17 + dayKey * 7 + slotIdx * 3) % 10;
  return seed > 2; // ~70% disponibles
};

// ═══════════════════════════════════════════════════════════
// PHONE FRAME
// ═══════════════════════════════════════════════════════════

const PhoneFrame = ({ children }) => (
  <div className="min-h-screen w-full flex items-center justify-center p-4 sm:p-8 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #F5F1EA 0%, #E8DFD0 50%, #D4C7B0 100%)' }}>
    {/* Decorative branding in background */}
    <div className="absolute top-8 left-8 hidden md:flex items-center gap-2.5 z-10">
      <div className="w-9 h-9 rounded-xl bg-[#1B4332] flex items-center justify-center">
        <Target size={18} className="text-white" strokeWidth={2} />
      </div>
      <div>
        <p className="text-[#1B4332] font-bold text-lg leading-none tracking-tight">Cancha</p>
        <div className="flex items-center gap-1 mt-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#E30613]" />
          <span className="text-[#1B4332]/60 text-[10px] font-medium">by Canal 13</span>
        </div>
      </div>
    </div>
    <div className="absolute top-12 right-12 w-64 h-64 rounded-full bg-[#1B4332] opacity-[0.04] blur-3xl" />
    <div className="absolute bottom-12 left-12 w-72 h-72 rounded-full bg-[#1B4332] opacity-[0.05] blur-3xl" />
    <div className="relative z-20" style={{ width: '390px', height: '844px' }}>
      {/* Phone shell */}
      <div className="absolute inset-0 bg-[#1A1A1A] rounded-[55px] shadow-2xl" style={{ padding: '12px' }}>
        <div className="relative w-full h-full bg-[#F5F1EA] rounded-[43px] overflow-hidden">
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center px-8 pt-3 pb-1 text-[#1A1A1A] text-sm font-semibold pointer-events-none">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <Signal size={14} strokeWidth={2.5} />
              <Wifi size={14} strokeWidth={2.5} />
              <Battery size={16} strokeWidth={2.5} />
            </div>
          </div>
          {/* Dynamic island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[110px] h-[34px] bg-black rounded-full z-50 pointer-events-none" />
          {/* Screen content */}
          <div className="absolute inset-0 pt-10">
            {children}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════
// COMMON UI BITS
// ═══════════════════════════════════════════════════════════

const Button = ({ children, onClick, variant = 'primary', className = '', disabled, fullWidth }) => {
  const base = 'font-semibold rounded-2xl transition-all duration-150 active:scale-[0.98] flex items-center justify-center gap-2 py-4 px-6';
  const styles = {
    primary: { background: '#1B4332', color: '#FFFFFF' },
    secondary: { background: '#FFFFFF', color: '#1A1A1A', border: '1px solid #E5E0D5' },
    ghost: { background: 'transparent', color: '#1B4332' },
    danger: { background: '#E30613', color: '#FFFFFF' },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={styles[variant]}
      className={`${base} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-40 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

const SportThumb = ({ sport, size = 'md', className = '' }) => {
  const sizes = { sm: 'w-12 h-12 text-xl', md: 'w-16 h-16 text-3xl', lg: 'w-20 h-20 text-4xl' };
  const sportData = SPORTS[sport];
  return (
    <div className={`${sizes[size]} rounded-2xl flex items-center justify-center ${className}`} style={{ backgroundColor: `${sportData.color}15` }}>
      <span>{sportData.icon}</span>
    </div>
  );
};

const HeroGradient = ({ gradient, sport, gridCol, className = '', children }) => {
  const [imgError, setImgError] = useState(false);

  // Si hay imagen de grid Y no falló la carga
  if (GRID_IMAGE && !imgError) {
    const cropStyle = getGridCrop(sport, gridCol);
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
        style={cropStyle}
      >
        {/* Probe image — detects if URL fails */}
        <img
          src={GRID_IMAGE}
          alt=""
          style={{ display: 'none' }}
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent 60%)' }} />
        {children}
      </div>
    );
  }

  // Fallback: gradient con pattern (cuando imagen no carga o no hay URL)
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${gradient} ${className}`}>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.04) 8px, rgba(255,255,255,0.04) 16px)',
        }}
      />
      <div className="absolute -right-8 -bottom-8 text-[180px] opacity-15 select-none leading-none">
        {SPORTS[sport].icon}
      </div>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)' }} />
      {children}
    </div>
  );
};

const ScreenWrapper = ({ children, isTransitioning, scrollable = true }) => (
  <div className={`w-full h-full transition-opacity duration-150 ${isTransitioning ? 'opacity-0' : 'opacity-100'} ${scrollable ? 'overflow-y-auto' : 'overflow-hidden'}`}>
    {children}
  </div>
);

// ═══════════════════════════════════════════════════════════
// SPLASH
// ═══════════════════════════════════════════════════════════

const SplashScreen = ({ onDone }) => {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center"
      style={{ background: '#1B4332', marginTop: '-40px', paddingTop: '40px' }}
    >
      <div className="absolute top-20 right-12 w-32 h-32 rounded-full" style={{ background: '#2D6A4F', opacity: 0.4, filter: 'blur(40px)' }} />
      <div className="absolute bottom-32 left-8 w-40 h-40 rounded-full" style={{ background: '#52796F', opacity: 0.3, filter: 'blur(48px)' }} />

      {/* Main content */}
      <div className="relative flex flex-col items-center animate-[fadeIn_0.6s_ease-out] flex-1 justify-center">
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6"
          style={{ background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)' }}
        >
          <Target size={40} color="#FFFFFF" strokeWidth={1.5} />
        </div>
        <h1 style={{ color: '#FFFFFF' }} className="text-6xl font-bold tracking-tight mb-3">Cancha</h1>
        <p style={{ color: 'rgba(255,255,255,0.85)' }} className="text-sm mb-6 tracking-wide">Tu próxima jugada, en un toque</p>
        <div
          className="flex items-center gap-2 px-4 py-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)' }}
        >
          <div className="w-2 h-2 rounded-full" style={{ background: '#E30613' }} />
          <span style={{ color: '#FFFFFF' }} className="text-xs font-medium">by Canal 13</span>
        </div>
      </div>

      {/* CTA button at bottom */}
      <div className="relative w-full px-8 pb-12 animate-[fadeIn_1s_ease-out_0.3s_both]">
        <button
          onClick={onDone}
          style={{ background: '#FFFFFF', color: '#1B4332' }}
          className="w-full py-4 px-6 rounded-2xl font-bold text-base flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          Comenzar
          <ArrowRight size={18} strokeWidth={2.5} />
        </button>
        <p className="text-center text-xs mt-4" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Versión demo · Comité Canal 13
        </p>
      </div>

      <style>{`@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// BOTTOM TAB BAR
// ═══════════════════════════════════════════════════════════

const BottomTabBar = ({ activeTab, onChange }) => {
  const tabs = [
    { key: 'home', label: 'Buscar', icon: Search },
    { key: 'bookings', label: 'Reservas', icon: Calendar },
    { key: 'community', label: 'Comunidad', icon: Users },
    { key: 'profile', label: 'Perfil', icon: User },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#E5E0D5] px-2 pt-2 pb-7 z-40">
      <div className="flex justify-around">
        {tabs.map(({ key, label, icon: Icon }) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              onClick={() => onChange(key)}
              className="flex flex-col items-center gap-1 px-3 py-1 transition-all active:scale-90"
            >
              <Icon size={22} strokeWidth={active ? 2.2 : 1.5} className={active ? 'text-[#1B4332]' : 'text-[#6B6B6B]'} />
              <span className={`text-[10px] font-medium ${active ? 'text-[#1B4332]' : 'text-[#6B6B6B]'}`}>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// HOME
// ═══════════════════════════════════════════════════════════

const HomeScreen = ({ onSearch, onSportSelect, onClubSelect, onCommunity, favorites, toggleFav }) => {
  const [selSport, setSelSport] = useState(null);
  const [selDistance, setSelDistance] = useState(10);
  const [selLocation, setSelLocation] = useState('Las Condes');
  const [showSportPicker, setShowSportPicker] = useState(false);
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  const distances = [5, 10, 20, 999];
  const locations = ['Las Condes', 'Vitacura', 'Lo Barnechea', 'Providencia', 'La Reina', 'Colina'];
  const featured = CLUBS.filter(c => c.featured).slice(0, 3);

  const handleSearch = () => {
    onSearch(selSport);
  };

  return (
    <div className="pb-24 relative">
      {/* Header — minimal */}
      <div className="px-6 pt-2 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div>
              <p className="text-base font-bold text-[#1A1A1A] tracking-tight">Hola, Andrés</p>
              <p className="text-[11px] text-[#6B6B6B]">Santiago, Chile</p>
            </div>
          </div>
          <button className="relative w-10 h-10 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center active:scale-95 transition">
            <Bell size={18} strokeWidth={1.8} className="text-[#1A1A1A]" />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#E30613]" />
          </button>
        </div>
      </div>

      {/* HERO SEARCH — protagonista */}
      <div className="mx-6 mb-5">
        <div className="rounded-3xl border overflow-hidden" style={{ background: '#FFFFFF', borderColor: '#E5E0D5', boxShadow: '0 4px 12px rgba(0,0,0,0.06)' }}>
          {/* Title bar with subtle accent */}
          <div className="px-5 py-4" style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)' }}>
            <p style={{ color: '#FFFFFF' }} className="font-bold text-xl tracking-tight leading-tight">Reserva tu próxima cancha</p>
            <p style={{ color: 'rgba(255,255,255,0.8)' }} className="text-xs mt-0.5">Encuentra cancha disponible en segundos</p>
          </div>

          <div className="p-4 space-y-2.5">
            {/* SPORT */}
            <button
              onClick={() => { setShowSportPicker(!showSportPicker); setShowLocationPicker(false); }}
              className="w-full flex items-center gap-3 px-4 py-3.5 bg-[#F5F1EA] rounded-2xl text-left active:scale-[0.99] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                <Target size={17} className="text-[#1B4332]" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-[#6B6B6B] uppercase tracking-wider">Deporte</p>
                <p className="text-sm font-semibold text-[#1A1A1A] truncate">
                  {selSport ? SPORTS[selSport].label : 'Selecciona deporte'}
                </p>
              </div>
              <ChevronDown size={16} className={`text-[#6B6B6B] transition-transform ${showSportPicker ? 'rotate-180' : ''}`} />
            </button>

            {/* Sport picker expandable */}
            {showSportPicker && (
              <div className="grid grid-cols-2 gap-2 animate-[expand_0.2s_ease-out]">
                {Object.entries(SPORTS).map(([key, s]) => {
                  const isSel = selSport === key;
                  return (
                    <button
                      key={key}
                      onClick={() => { setSelSport(key); setShowSportPicker(false); }}
                      style={{
                        background: isSel ? '#1B4332' : '#FFFFFF',
                        color: isSel ? '#FFFFFF' : '#1A1A1A',
                        border: isSel ? '1px solid #1B4332' : '1px solid #E5E0D5',
                      }}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl transition active:scale-95"
                    >
                      <span className="text-lg">{s.icon}</span>
                      <span className="text-xs font-semibold">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* LOCATION */}
            <button
              onClick={() => { setShowLocationPicker(!showLocationPicker); setShowSportPicker(false); }}
              className="w-full flex items-center gap-3 px-4 py-3.5 bg-[#F5F1EA] rounded-2xl text-left active:scale-[0.99] transition"
            >
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                <MapPin size={17} className="text-[#1B4332]" strokeWidth={2.2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-bold text-[#6B6B6B] uppercase tracking-wider">Dónde</p>
                <p className="text-sm font-semibold text-[#1A1A1A] truncate">{selLocation}</p>
              </div>
              <ChevronDown size={16} className={`text-[#6B6B6B] transition-transform ${showLocationPicker ? 'rotate-180' : ''}`} />
            </button>

            {/* Location picker expandable */}
            {showLocationPicker && (
              <div className="grid grid-cols-2 gap-2 animate-[expand_0.2s_ease-out]">
                {locations.map(loc => {
                  const isSel = selLocation === loc;
                  return (
                    <button
                      key={loc}
                      onClick={() => { setSelLocation(loc); setShowLocationPicker(false); }}
                      style={{
                        background: isSel ? '#1B4332' : '#FFFFFF',
                        color: isSel ? '#FFFFFF' : '#1A1A1A',
                        border: isSel ? '1px solid #1B4332' : '1px solid #E5E0D5',
                      }}
                      className="px-3 py-2.5 rounded-xl text-xs font-semibold transition active:scale-95"
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            )}

            {/* DISTANCE — chips */}
            <div className="px-1 pt-1">
              <p className="text-[10px] font-bold text-[#6B6B6B] uppercase tracking-wider mb-2">Distancia máxima</p>
              <div className="flex gap-1.5">
                {distances.map(d => {
                  const isSel = selDistance === d;
                  return (
                    <button
                      key={d}
                      onClick={() => setSelDistance(d)}
                      style={{
                        background: isSel ? '#1B4332' : '#F5F1EA',
                        color: isSel ? '#FFFFFF' : '#1A1A1A',
                        border: isSel ? '1px solid #1B4332' : '1px solid #E5E0D5',
                      }}
                      className="flex-1 py-2 rounded-xl text-xs font-bold transition active:scale-95"
                    >
                      {d === 999 ? 'Cualquiera' : `${d} km`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <Button onClick={handleSearch} fullWidth className="mt-3">
              <Search size={18} strokeWidth={2.2} />
              Buscar canchas
            </Button>
          </div>
        </div>
      </div>

      {/* Próxima reserva — compact strip */}
      <div className="px-6 mb-5">
        <button onClick={() => onClubSelect(NEXT_BOOKING.club)} className="w-full bg-white rounded-2xl border border-[#E5E0D5] overflow-hidden flex active:scale-[0.99] transition">
          <div className="w-1.5 bg-[#1B4332]" />
          <div className="flex-1 flex items-center p-3 gap-3">
            <SportThumb sport={NEXT_BOOKING.club.sport} size="sm" />
            <div className="flex-1 text-left min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <Flame size={10} className="text-[#1B4332]" strokeWidth={2.5} />
                <p className="text-[10px] font-bold text-[#1B4332] uppercase tracking-wider">Próxima · En {NEXT_BOOKING.daysAway} días</p>
              </div>
              <p className="font-bold text-[#1A1A1A] text-xs leading-tight truncate">{NEXT_BOOKING.club.name}</p>
              <p className="text-[10px] text-[#6B6B6B] mt-0.5">{NEXT_BOOKING.date} · {NEXT_BOOKING.time}</p>
            </div>
            <ChevronRight size={16} className="text-[#6B6B6B] flex-shrink-0" />
          </div>
        </button>
      </div>

      {/* Quick access compact */}
      <div className="mb-5">
        <div className="flex items-center justify-between px-6 mb-2.5">
          <h3 className="text-[11px] font-bold text-[#6B6B6B] uppercase tracking-wider">Acceso rápido</h3>
        </div>
        <div className="flex gap-2 overflow-x-auto px-6 pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
          {Object.entries(SPORTS).map(([key, s]) => (
            <button
              key={key}
              onClick={() => onSportSelect(key)}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 bg-white rounded-2xl px-4 py-3 border border-[#E5E0D5] active:scale-95 transition min-w-[78px]"
            >
              <span className="text-2xl">{s.icon}</span>
              <span className="text-[10px] font-bold text-[#1A1A1A]">{s.label}</span>
              <span className="text-[9px] text-[#6B6B6B]">{s.count} clubes</span>
            </button>
          ))}
        </div>
      </div>

      {/* Comunidad — featured card */}
      <div className="px-6 mb-5">
        <button onClick={onCommunity} className="w-full rounded-2xl border overflow-hidden active:scale-[0.99] transition" style={{ background: '#FFFFFF', borderColor: '#E5E0D5' }}>
          <div className="p-4 text-left relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)' }}>
            <Trophy size={80} className="absolute -right-2 -bottom-2" style={{ color: 'rgba(255,255,255,0.1)' }} strokeWidth={1.2} />
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="px-1.5 py-0.5 rounded-md" style={{ background: '#E30613' }}>
                <span className="text-[9px] font-bold tracking-wider" style={{ color: '#FFFFFF' }}>CANAL 13</span>
              </div>
              <span className="text-[10px] font-semibold" style={{ color: 'rgba(255,255,255,0.8)' }}>Comunidad</span>
            </div>
            <p className="font-bold text-sm leading-tight" style={{ color: '#FFFFFF' }}>Chile Open de Golf · Domingo</p>
            <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.75)' }}>Stream exclusivo + torneo amistoso de pádel</p>
            <div className="flex items-center gap-1 mt-2 text-[11px] font-bold" style={{ color: '#FFFFFF' }}>
              Ver más <ArrowRight size={11} strokeWidth={2.5} />
            </div>
          </div>
        </button>
      </div>

      <style>{`@keyframes expand { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }`}</style>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// SEARCH RESULTS
// ═══════════════════════════════════════════════════════════

const SearchResultsScreen = ({ sport, onBack, onClubSelect, favorites, toggleFav }) => {
  const [view, setView] = useState('list');
  const [showFilters, setShowFilters] = useState(false);
  const results = sport ? CLUBS.filter(c => c.sport === sport) : CLUBS;
  const sportLabel = sport ? SPORTS[sport].label : 'Todos los deportes';

  return (
    <div className="pb-24 relative">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-[#F5F1EA]/95 backdrop-blur-md px-6 pt-2 pb-3 border-b border-[#E5E0D5]">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="w-9 h-9 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center active:scale-90 transition">
            <ArrowLeft size={18} className="text-[#1A1A1A]" strokeWidth={2} />
          </button>
          <div className="flex-1">
            <p className="text-base font-bold text-[#1A1A1A] leading-tight">{sportLabel}</p>
            <p className="text-[11px] text-[#6B6B6B]">Hoy · Las Condes · {results.length} clubes</p>
          </div>
          <button onClick={() => setShowFilters(true)} className="w-9 h-9 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center active:scale-90 transition">
            <SlidersHorizontal size={16} className="text-[#1A1A1A]" strokeWidth={2} />
          </button>
        </div>
        <div className="flex bg-white rounded-full p-1 border border-[#E5E0D5] w-fit">
          <button
            onClick={() => setView('list')}
            style={{
              background: view === 'list' ? '#1B4332' : 'transparent',
              color: view === 'list' ? '#FFFFFF' : '#6B6B6B',
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition"
          >
            <List size={13} strokeWidth={2.2} />
            Lista
          </button>
          <button
            onClick={() => setView('map')}
            style={{
              background: view === 'map' ? '#1B4332' : 'transparent',
              color: view === 'map' ? '#FFFFFF' : '#6B6B6B',
            }}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition"
          >
            <Map size={13} strokeWidth={2.2} />
            Mapa
          </button>
        </div>
      </div>

      {/* Results */}
      {view === 'list' ? (
        <div className="px-6 pt-4 space-y-3">
          {results.map(club => (
            <button
              key={club.id}
              onClick={() => onClubSelect(club)}
              className="w-full bg-white rounded-2xl overflow-hidden border border-[#E5E0D5] active:scale-[0.99] transition shadow-sm text-left"
            >
              <HeroGradient gradient={club.gradient} sport={club.sport} gridCol={club.gridCol} className="h-32 w-full">
                <div className="absolute top-3 right-3">
                  <button onClick={(e) => { e.stopPropagation(); toggleFav(club.id); }} className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center">
                    <Heart size={15} fill={favorites.has(club.id) ? '#E30613' : 'none'} className={favorites.has(club.id) ? 'text-[#E30613]' : 'text-[#1A1A1A]'} strokeWidth={2} />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <div className="px-2 py-0.5 bg-white/95 rounded-md">
                    <span className="text-[10px] font-bold text-[#1B4332]">{SPORTS[club.sport].label}</span>
                  </div>
                  {club.slots <= 3 && (
                    <div className="px-2 py-0.5 bg-[#E30613] rounded-md flex items-center gap-1">
                      <Flame size={10} className="text-white" strokeWidth={2.5} />
                      <span className="text-[10px] font-bold text-white">Solo {club.slots} slots</span>
                    </div>
                  )}
                </div>
              </HeroGradient>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="font-bold text-[#1A1A1A] text-sm leading-tight">{club.name}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-[#6B6B6B]">
                      <span>{club.comuna}</span>
                      <span>·</span>
                      <span>{club.distance} km</span>
                    </div>
                    <div className="flex items-center gap-1 mt-2">
                      <Star size={12} fill="#1B4332" className="text-[#1B4332]" />
                      <span className="text-xs font-semibold text-[#1A1A1A]">{club.rating}</span>
                      <span className="text-xs text-[#6B6B6B]">({club.reviews})</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Desde</p>
                    <p className="text-base font-bold text-[#1B4332]">{formatCLP(club.price)}</p>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="relative mx-6 mt-4 rounded-3xl overflow-hidden border border-[#E5E0D5] bg-gradient-to-br from-[#E8F0EA] to-[#D4E4D8]" style={{ height: '500px' }}>
          {/* Mock map */}
          <div className="absolute inset-0 opacity-40" style={{
            backgroundImage: 'linear-gradient(rgba(27,67,50,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(27,67,50,0.15) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }} />
          {/* Roads */}
          <div className="absolute left-0 right-0 top-1/3 h-2 bg-white opacity-80" />
          <div className="absolute top-0 bottom-0 left-1/2 w-2 bg-white opacity-80" />
          {/* Pins */}
          {results.slice(0, 5).map((club, i) => {
            const positions = [
              { top: '25%', left: '30%' },
              { top: '45%', left: '65%' },
              { top: '60%', left: '25%' },
              { top: '70%', left: '55%' },
              { top: '35%', left: '75%' },
            ];
            return (
              <button
                key={club.id}
                onClick={() => onClubSelect(club)}
                className="absolute -translate-x-1/2 -translate-y-full active:scale-90 transition"
                style={positions[i]}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-[#1B4332] border-2 border-white shadow-lg flex items-center justify-center text-white text-sm font-bold">
                    {formatCLP(club.price).replace('$', '').slice(0, 2)}k
                  </div>
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-[#1B4332]" />
                </div>
              </button>
            );
          })}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-3 shadow-lg">
            <p className="text-xs text-[#6B6B6B]">Toca un pin para ver el club</p>
          </div>
        </div>
      )}

      {/* Filters drawer */}
      {showFilters && (
        <div className="absolute inset-0 z-40 flex items-end" onClick={() => setShowFilters(false)}>
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative w-full bg-white rounded-t-3xl p-6 animate-[slideUp_0.3s_ease-out]" onClick={(e) => e.stopPropagation()}>
            <div className="w-12 h-1 bg-[#E5E0D5] rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-[#1A1A1A]">Filtros</h3>
              <button onClick={() => setShowFilters(false)}>
                <X size={20} className="text-[#6B6B6B]" />
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A] mb-2">Precio máximo</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[#E5E0D5] rounded-full relative">
                    <div className="absolute left-0 top-0 h-full w-2/3 bg-[#1B4332] rounded-full" />
                    <div className="absolute top-1/2 left-2/3 -translate-y-1/2 -translate-x-1/2 w-5 h-5 bg-white border-2 border-[#1B4332] rounded-full shadow" />
                  </div>
                  <span className="text-sm font-bold text-[#1B4332]">$50.000</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A] mb-2">Horario</p>
                <div className="flex gap-2 flex-wrap">
                  {['Mañana', 'Tarde', 'Noche'].map(h => (
                    <button key={h} className="px-4 py-1.5 rounded-full bg-[#F5F1EA] text-xs font-semibold text-[#1A1A1A] active:scale-95">{h}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A] mb-2">Amenities</p>
                <div className="flex gap-2 flex-wrap">
                  {['Estacionamiento', 'Vestidores', 'Cafetería', 'Pro shop'].map(a => (
                    <button key={a} className="px-4 py-1.5 rounded-full bg-[#F5F1EA] text-xs font-semibold text-[#1A1A1A] active:scale-95">{a}</button>
                  ))}
                </div>
              </div>
            </div>
            <Button onClick={() => setShowFilters(false)} fullWidth className="mt-6">
              Aplicar filtros
            </Button>
          </div>
        </div>
      )}
      <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// CLUB DETAIL
// ═══════════════════════════════════════════════════════════

const ClubDetailScreen = ({ club, onBack, onBook, favorites, toggleFav }) => {
  const [tab, setTab] = useState('reservar');
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const days = next7Days();

  const slotPrice = (idx) => {
    const peak = idx >= 4 && idx <= 7 || idx >= 12; // peak: 11am-2pm + tarde/noche
    return peak ? club.price * 1.15 : club.price;
  };

  return (
    <div>
      {/* Hero */}
      <HeroGradient gradient={club.gradient} sport={club.sport} gridCol={club.gridCol} className="h-56">
        <button onClick={onBack} className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center active:scale-90 transition z-10">
          <ArrowLeft size={18} className="text-[#1A1A1A]" strokeWidth={2} />
        </button>
        <div className="absolute top-4 right-4 flex gap-2 z-10">
          <button onClick={() => toggleFav(club.id)} className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center active:scale-90 transition">
            <Heart size={18} fill={favorites.has(club.id) ? '#E30613' : 'none'} className={favorites.has(club.id) ? 'text-[#E30613]' : 'text-[#1A1A1A]'} strokeWidth={2} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center active:scale-90 transition">
            <Share2 size={16} className="text-[#1A1A1A]" strokeWidth={2} />
          </button>
        </div>
        <div className="absolute bottom-4 left-4 z-10">
          <div className="inline-block px-2.5 py-1 bg-white/95 rounded-md mb-2">
            <span className="text-[10px] font-bold text-[#1B4332] uppercase tracking-wider">{SPORTS[club.sport].label}</span>
          </div>
        </div>
      </HeroGradient>

      {/* Info header */}
      <div className="px-6 pt-4 pb-3">
        <h1 className="text-xl font-bold text-[#1A1A1A] tracking-tight leading-tight">{club.name}</h1>
        <div className="flex items-center gap-3 mt-2 text-sm">
          <div className="flex items-center gap-1">
            <Star size={14} fill="#1B4332" className="text-[#1B4332]" />
            <span className="font-semibold text-[#1A1A1A]">{club.rating}</span>
            <span className="text-[#6B6B6B] text-xs">({club.reviews} reviews)</span>
          </div>
          <span className="text-[#6B6B6B]">·</span>
          <div className="flex items-center gap-1 text-[#6B6B6B]">
            <MapPin size={12} strokeWidth={2} />
            <span className="text-xs">{club.comuna}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 mb-4">
        <div className="flex bg-[#F5F1EA] rounded-full p-1 border border-[#E5E0D5]">
          {['reservar', 'info', 'reviews'].map(t => {
            const isSel = tab === t;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  background: isSel ? '#FFFFFF' : 'transparent',
                  color: isSel ? '#1B4332' : '#6B6B6B',
                  boxShadow: isSel ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
                className="flex-1 py-2 rounded-full text-xs font-semibold capitalize transition"
              >
                {t === 'reservar' ? 'Reservar' : t === 'info' ? 'Información' : 'Reviews'}
              </button>
            );
          })}
        </div>
      </div>

      {tab === 'reservar' && (
        <>
          {/* Date selector */}
          <div className="px-6 mb-5">
            <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3">Selecciona día</p>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
              {days.map(d => {
                const isSel = selectedDay === d.key;
                return (
                  <button
                    key={d.key}
                    onClick={() => { setSelectedDay(d.key); setSelectedSlot(null); }}
                    style={{
                      background: isSel ? '#1B4332' : '#FFFFFF',
                      color: isSel ? '#FFFFFF' : '#1A1A1A',
                      border: isSel ? '1px solid #1B4332' : '1px solid #E5E0D5',
                    }}
                    className="flex-shrink-0 w-16 py-3 rounded-2xl flex flex-col items-center transition active:scale-95"
                  >
                    <span className="text-[10px] font-semibold uppercase" style={{ color: isSel ? 'rgba(255,255,255,0.7)' : '#6B6B6B' }}>{d.label}</span>
                    <span className="text-lg font-bold mt-0.5">{d.num}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Slots */}
          <div className="px-6 mb-6">
            <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3">Horarios disponibles</p>
            <div className="grid grid-cols-3 gap-2">
              {SLOTS.map((s, i) => {
                const available = slotAvailability(club.id, selectedDay, i);
                const selected = selectedSlot === i;
                const price = slotPrice(i);
                const slotStyle = !available
                  ? { background: '#F5F1EA', color: '#6B6B6B', opacity: 0.45, border: '1px solid #E5E0D5' }
                  : selected
                  ? { background: '#E30613', color: '#FFFFFF', border: '1px solid #E30613' }
                  : { background: '#FFFFFF', color: '#1A1A1A', border: '1px solid #E5E0D5' };
                return (
                  <button
                    key={s}
                    onClick={() => available && setSelectedSlot(i)}
                    disabled={!available}
                    style={slotStyle}
                    className={`py-3 rounded-xl text-center transition active:scale-95 ${!available ? 'cursor-not-allowed' : ''}`}
                  >
                    <p className={`text-sm font-bold ${!available ? 'line-through' : ''}`}>{s}</p>
                    <p className="text-[10px] mt-0.5" style={{ color: selected ? 'rgba(255,255,255,0.85)' : !available ? '#6B6B6B' : '#6B6B6B', opacity: !available ? 0.6 : 1 }}>
                      {available ? formatCLP(price) : 'Ocupado'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {tab === 'info' && (
        <div className="px-6 space-y-4 mb-6">
          <div>
            <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-2">Sobre el club</p>
            <p className="text-sm text-[#1A1A1A] leading-relaxed">
              Uno de los clubes más reconocidos de Santiago. Cancha en perfectas condiciones, atención de primer nivel y vista privilegiada hacia la cordillera.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-2">Amenities</p>
            <div className="grid grid-cols-2 gap-2">
              {['Estacionamiento', 'Vestidores', 'Cafetería', 'Pro shop', 'Wi-Fi', 'Coach disponible'].map(a => (
                <div key={a} className="flex items-center gap-2 text-sm text-[#1A1A1A]">
                  <Check size={14} className="text-[#1B4332]" strokeWidth={2.5} />
                  <span>{a}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-2">Política de cancelación</p>
            <p className="text-sm text-[#1A1A1A] leading-relaxed">Cancelación gratuita hasta 24 horas antes. Después se cobra el 50%.</p>
          </div>
        </div>
      )}

      {tab === 'reviews' && (
        <div className="px-6 space-y-3 mb-6">
          {[
            { name: 'Felipe Larraín', rating: 5, text: 'Excelente cancha, impecable estado. Volveré sin duda.', time: 'Hace 3 días' },
            { name: 'Catalina E.', rating: 5, text: 'La mejor experiencia de pádel en Santiago. Atención top.', time: 'Hace 1 semana' },
            { name: 'Andrés V.', rating: 4, text: 'Muy buen lugar, sólo mejoraría los vestidores.', time: 'Hace 2 semanas' },
          ].map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-[#E5E0D5]">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#1B4332] flex items-center justify-center text-white text-xs font-bold">
                    {r.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1A1A1A]">{r.name}</p>
                    <p className="text-[10px] text-[#6B6B6B]">{r.time}</p>
                  </div>
                </div>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map(n => (
                    <Star key={n} size={12} fill={n <= r.rating ? '#1B4332' : 'none'} className={n <= r.rating ? 'text-[#1B4332]' : 'text-[#E5E0D5]'} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-[#1A1A1A]">{r.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* CTA at end of content flow */}
      <div
        className="px-6 pt-4 pb-6 mt-4"
        style={{ background: '#FFFFFF', borderTop: '1px solid #E5E0D5' }}
      >
        <button
          onClick={() => selectedSlot !== null && onBook(club, days[selectedDay], SLOTS[selectedSlot], slotPrice(selectedSlot))}
          disabled={selectedSlot === null}
          style={{
            background: selectedSlot !== null ? '#1B4332' : '#D4D4D4',
            color: '#FFFFFF',
            opacity: selectedSlot === null ? 0.8 : 1,
            cursor: selectedSlot === null ? 'not-allowed' : 'pointer',
          }}
          className="w-full py-4 px-6 rounded-2xl font-semibold flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          {selectedSlot !== null ? (
            <>
              <span>Reservar {SLOTS[selectedSlot]} — {formatCLP(slotPrice(selectedSlot))}</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </>
          ) : (
            <span>Selecciona un horario para continuar</span>
          )}
        </button>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// BOOKING FLOW
// ═══════════════════════════════════════════════════════════

const BookingFlowScreen = ({ booking, onBack, onComplete, onHome }) => {
  const [step, setStep] = useState(1);
  const [players, setPlayers] = useState(2);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [promo, setPromo] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('webpay');

  const addOns = ADD_ONS_BY_SPORT[booking.club.sport] || [];
  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const ao = addOns.find(a => a.id === id);
    return sum + (ao ? ao.price : 0);
  }, 0);
  const baseTotal = booking.price * players;
  const total = baseTotal + addOnsTotal;

  const toggleAddOn = (id) => {
    setSelectedAddOns(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  if (step === 4) {
    // Confirmation
    return (
      <div className="absolute inset-0 bg-white pt-10 pb-7 overflow-y-auto">
        <div className="flex flex-col items-center px-6 pt-8">
          <div className="w-20 h-20 rounded-full bg-[#1B4332] flex items-center justify-center mb-5 animate-[checkPop_0.6s_ease-out]">
            <Check size={40} className="text-white" strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight mb-2">¡Reserva confirmada!</h2>
          <p className="text-sm text-[#6B6B6B] text-center mb-6">Te enviamos los detalles a tu correo</p>

          {/* QR mock */}
          <div className="rounded-3xl p-6 w-full mb-5 flex flex-col items-center" style={{ background: '#F5F1EA', border: '1px solid #E5E0D5' }}>
            <div className="w-36 h-36 rounded-2xl flex items-center justify-center mb-3 relative overflow-hidden p-2" style={{ background: '#FFFFFF' }}>
              <div className="grid w-full h-full" style={{ gridTemplateColumns: 'repeat(21, 1fr)', gap: '1px' }}>
                {Array.from({ length: 441 }).map((_, i) => {
                  const r = Math.floor(i / 21);
                  const c = i % 21;
                  // Hide cells that overlap with the 3 position markers (7x7 each, top-left, top-right, bottom-left)
                  const inTopLeft = r < 7 && c < 7;
                  const inTopRight = r < 7 && c >= 14;
                  const inBottomLeft = r >= 14 && c < 7;
                  if (inTopLeft || inTopRight || inBottomLeft) return <div key={i} />;
                  // Pseudo-random pattern that looks like a real QR
                  const seed = (i * 31 + r * 7 + c * 13) % 23;
                  const isBlack = seed > 11;
                  return <div key={i} style={{ background: isBlack ? '#1A1A1A' : 'transparent' }} />;
                })}
              </div>
              {/* Position markers */}
              <div className="absolute top-2 left-2 w-8 h-8" style={{ border: '3px solid #1A1A1A' }}>
                <div className="absolute inset-1" style={{ background: '#1A1A1A' }} />
              </div>
              <div className="absolute top-2 right-2 w-8 h-8" style={{ border: '3px solid #1A1A1A' }}>
                <div className="absolute inset-1" style={{ background: '#1A1A1A' }} />
              </div>
              <div className="absolute bottom-2 left-2 w-8 h-8" style={{ border: '3px solid #1A1A1A' }}>
                <div className="absolute inset-1" style={{ background: '#1A1A1A' }} />
              </div>
            </div>
            <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Código de reserva</p>
            <p className="text-base font-bold text-[#1A1A1A] tracking-widest">CN13-8X4P2</p>
          </div>

          {/* Booking details */}
          <div className="w-full bg-white border border-[#E5E0D5] rounded-2xl p-4 mb-5">
            <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#E5E0D5]">
              <SportThumb sport={booking.club.sport} size="md" />
              <div className="flex-1">
                <p className="font-bold text-[#1A1A1A] text-sm">{booking.club.name}</p>
                <p className="text-xs text-[#6B6B6B]">{booking.club.comuna}</p>
              </div>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-[#6B6B6B]">Fecha</span><span className="font-semibold text-[#1A1A1A]">{booking.date.label} {booking.date.num}</span></div>
              <div className="flex justify-between"><span className="text-[#6B6B6B]">Hora</span><span className="font-semibold text-[#1A1A1A]">{booking.slot}</span></div>
              <div className="flex justify-between"><span className="text-[#6B6B6B]">Jugadores</span><span className="font-semibold text-[#1A1A1A]">{players}</span></div>
              <div className="flex justify-between pt-2 border-t border-[#E5E0D5]"><span className="text-[#6B6B6B]">Total pagado</span><span className="font-bold text-[#1B4332] text-sm">{formatCLP(total)}</span></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 w-full mb-3">
            <button className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F5F1EA] border border-[#E5E0D5] text-[#1A1A1A] text-xs font-semibold active:scale-95 transition">
              <CalendarPlus size={14} strokeWidth={2} />
              Calendario
            </button>
            <button className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F5F1EA] border border-[#E5E0D5] text-[#1A1A1A] text-xs font-semibold active:scale-95 transition">
              <Share2 size={14} strokeWidth={2} />
              Compartir
            </button>
          </div>

          <Button onClick={onHome} variant="primary" fullWidth>
            Volver al inicio
          </Button>
        </div>
        <style>{`@keyframes checkPop { 0% { transform: scale(0); } 60% { transform: scale(1.15); } 100% { transform: scale(1); } }`}</style>
      </div>
    );
  }

  return (
    <div>
      {/* Stepper */}
      <div className="sticky top-0 z-30 bg-[#F5F1EA]/95 backdrop-blur-md px-6 pt-2 pb-4 border-b border-[#E5E0D5]">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={step === 1 ? onBack : () => setStep(step - 1)} className="w-9 h-9 rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center active:scale-90 transition">
            <ArrowLeft size={18} className="text-[#1A1A1A]" strokeWidth={2} />
          </button>
          <div className="flex-1">
            <p className="text-base font-bold text-[#1A1A1A]">Tu reserva</p>
            <p className="text-[11px] text-[#6B6B6B]">Paso {step} de 3</p>
          </div>
        </div>
        <div className="flex gap-1.5">
          {[1, 2, 3].map(n => (
            <div key={n} className={`flex-1 h-1 rounded-full transition ${n <= step ? 'bg-[#1B4332]' : 'bg-[#E5E0D5]'}`} />
          ))}
        </div>
      </div>

      {step === 1 && (
        <div className="px-6 pt-5">
          {/* Reservation summary */}
          <div className="bg-white rounded-2xl p-4 border border-[#E5E0D5] mb-5">
            <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#E5E0D5]">
              <SportThumb sport={booking.club.sport} size="md" />
              <div className="flex-1">
                <p className="font-bold text-[#1A1A1A] text-sm leading-tight">{booking.club.name}</p>
                <p className="text-xs text-[#6B6B6B] mt-0.5">{booking.club.comuna}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Fecha</p>
                <p className="text-sm font-bold text-[#1A1A1A] mt-1">{booking.date.label}</p>
              </div>
              <div className="border-x border-[#E5E0D5]">
                <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Hora</p>
                <p className="text-sm font-bold text-[#1A1A1A] mt-1">{booking.slot}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Duración</p>
                <p className="text-sm font-bold text-[#1A1A1A] mt-1">1 hora</p>
              </div>
            </div>
          </div>

          {/* Players */}
          <div className="bg-white rounded-2xl p-5 border border-[#E5E0D5] mb-5">
            <p className="text-sm font-bold text-[#1A1A1A] mb-1">Cantidad de jugadores</p>
            <p className="text-xs text-[#6B6B6B] mb-4">El precio se ajusta según jugadores</p>
            <div className="flex items-center justify-between">
              <button
                onClick={() => setPlayers(Math.max(1, players - 1))}
                style={{ background: '#F5F1EA', border: '1px solid #E5E0D5' }}
                className="w-12 h-12 rounded-full flex items-center justify-center active:scale-90 transition"
              >
                <Minus size={18} color="#1A1A1A" strokeWidth={2.5} />
              </button>
              <div className="text-center">
                <p className="text-3xl font-bold text-[#1A1A1A]">{players}</p>
                <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">{players === 1 ? 'jugador' : 'jugadores'}</p>
              </div>
              <button
                onClick={() => setPlayers(Math.min(4, players + 1))}
                style={{ background: '#1B4332' }}
                className="w-12 h-12 rounded-full flex items-center justify-center active:scale-90 transition"
              >
                <Plus size={18} color="#FFFFFF" strokeWidth={2.5} />
              </button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="px-6 pt-5">
          <p className="text-sm font-bold text-[#1A1A1A] mb-3">Agrega extras (opcional)</p>
          <div className="space-y-2 mb-5">
            {addOns.map(ao => {
              const checked = selectedAddOns.includes(ao.id);
              return (
                <button
                  key={ao.id}
                  onClick={() => toggleAddOn(ao.id)}
                  style={{
                    background: checked ? 'rgba(27,67,50,0.05)' : '#FFFFFF',
                    border: checked ? '1px solid #1B4332' : '1px solid #E5E0D5',
                  }}
                  className="w-full flex items-center gap-3 p-4 rounded-2xl transition active:scale-[0.99] text-left"
                >
                  <div
                    style={{
                      background: checked ? '#1B4332' : '#FFFFFF',
                      border: checked ? 'none' : '2px solid #E5E0D5',
                    }}
                    className="w-6 h-6 rounded-md flex items-center justify-center transition flex-shrink-0"
                  >
                    {checked && <Check size={14} color="#FFFFFF" strokeWidth={3} />}
                  </div>
                  <p className="flex-1 text-sm font-semibold text-[#1A1A1A]">{ao.label}</p>
                  <p className="text-sm font-bold text-[#1B4332]">+{formatCLP(ao.price)}</p>
                </button>
              );
            })}
          </div>

          <p className="text-sm font-bold text-[#1A1A1A] mb-2">¿Tienes un código promocional?</p>
          <div className="flex gap-2 mb-5">
            <div className="flex-1 flex items-center gap-2 bg-white border border-[#E5E0D5] rounded-2xl px-4 py-3">
              <Tag size={16} className="text-[#6B6B6B]" strokeWidth={2} />
              <input
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Ingresa código"
                className="flex-1 bg-transparent text-sm text-[#1A1A1A] outline-none placeholder:text-[#6B6B6B]"
              />
            </div>
            <button className="px-4 rounded-2xl bg-[#F5F1EA] border border-[#E5E0D5] text-sm font-semibold text-[#1A1A1A] active:scale-95 transition">
              Aplicar
            </button>
          </div>

          {/* Running total */}
          <div className="bg-white rounded-2xl p-4 border border-[#E5E0D5]">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between"><span className="text-[#6B6B6B]">Cancha ({players} jugadores)</span><span className="text-[#1A1A1A]">{formatCLP(baseTotal)}</span></div>
              {addOnsTotal > 0 && <div className="flex justify-between"><span className="text-[#6B6B6B]">Extras</span><span className="text-[#1A1A1A]">{formatCLP(addOnsTotal)}</span></div>}
              <div className="flex justify-between pt-2 border-t border-[#E5E0D5]"><span className="font-bold text-[#1A1A1A]">Subtotal</span><span className="font-bold text-[#1B4332] text-base">{formatCLP(total)}</span></div>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="px-6 pt-5">
          <p className="text-sm font-bold text-[#1A1A1A] mb-3">Método de pago</p>
          <div className="space-y-2 mb-5">
            {[
              { id: 'webpay', label: 'Webpay', sub: 'Crédito o débito', icon: CreditCard },
              { id: 'saved', label: 'Visa ····4521', sub: 'Tarjeta guardada', icon: CreditCard },
            ].map(p => {
              const isSel = paymentMethod === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setPaymentMethod(p.id)}
                  style={{
                    background: isSel ? 'rgba(27,67,50,0.05)' : '#FFFFFF',
                    border: isSel ? '1px solid #1B4332' : '1px solid #E5E0D5',
                  }}
                  className="w-full flex items-center gap-3 p-4 rounded-2xl transition active:scale-[0.99]"
                >
                  <div
                    style={{ background: isSel ? '#1B4332' : '#F5F1EA' }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  >
                    <p.icon size={18} color={isSel ? '#FFFFFF' : '#1A1A1A'} strokeWidth={2} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-bold text-[#1A1A1A]">{p.label}</p>
                    <p className="text-[10px] text-[#6B6B6B]">{p.sub}</p>
                  </div>
                  <div
                    style={{ border: isSel ? '2px solid #1B4332' : '2px solid #E5E0D5' }}
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    {isSel && <div style={{ background: '#1B4332' }} className="w-2.5 h-2.5 rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Final summary */}
          <div className="rounded-2xl p-5 mb-3" style={{ background: '#1B4332', color: '#FFFFFF' }}>
            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'rgba(255,255,255,0.7)' }}>Total a pagar</p>
            <p className="text-3xl font-bold" style={{ color: '#FFFFFF' }}>{formatCLP(total)}</p>
            <div className="mt-3 pt-3 space-y-1 text-xs" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.8)' }}>
              <div className="flex justify-between"><span>{booking.club.name}</span></div>
              <div className="flex justify-between"><span>{booking.date.label} · {booking.slot} · {players} {players === 1 ? 'jugador' : 'jugadores'}</span></div>
            </div>
          </div>
        </div>
      )}

      {/* CTA at end of content flow */}
      <div
        className="px-6 pt-4 pb-6 mt-4"
        style={{ background: '#FFFFFF', borderTop: '1px solid #E5E0D5' }}
      >
        <button
          onClick={() => step < 3 ? setStep(step + 1) : setStep(4)}
          style={{ background: '#1B4332', color: '#FFFFFF' }}
          className="w-full py-4 px-6 rounded-2xl font-semibold flex items-center justify-center gap-2 transition active:scale-[0.98]"
        >
          {step === 1 && <span>Continuar</span>}
          {step === 2 && <span>Continuar — {formatCLP(total)}</span>}
          {step === 3 && <span>Pagar {formatCLP(total)}</span>}
          <ArrowRight size={18} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// COMMUNITY
// ═══════════════════════════════════════════════════════════

const CommunityScreen = () => {
  const [feedTab, setFeedTab] = useState('forYou');

  return (
    <div className="pb-24">
      <div className="px-6 pt-3 pb-2">
        <h1 className="text-2xl font-bold text-[#1A1A1A] tracking-tight">Comunidad</h1>
        <p className="text-xs text-[#6B6B6B] mt-0.5">Lo que pasa en tu cancha</p>
      </div>

      {/* Feed tabs */}
      <div className="px-6 mb-4">
        <div className="flex bg-[#F5F1EA] rounded-full p-1 border border-[#E5E0D5]">
          {[{ k: 'forYou', l: 'Para ti' }, { k: 'events', l: 'Torneos' }, { k: 'ranking', l: 'Ranking' }].map(t => {
            const isSel = feedTab === t.k;
            return (
              <button
                key={t.k}
                onClick={() => setFeedTab(t.k)}
                style={{
                  background: isSel ? '#FFFFFF' : 'transparent',
                  color: isSel ? '#1B4332' : '#6B6B6B',
                  boxShadow: isSel ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
                className="flex-1 py-2 rounded-full text-xs font-semibold transition"
              >
                {t.l}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-6 space-y-3">
        {COMMUNITY_POSTS.map(post => {
          if (post.type === 'canal13') {
            return (
              <div key={post.id} className="rounded-2xl overflow-hidden border" style={{ borderColor: '#E5E0D5' }}>
                <div className="h-32 relative" style={{ background: 'linear-gradient(135deg, #064E3B 0%, #047857 100%)' }}>
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className="px-2 py-1 rounded-md flex items-center gap-1.5" style={{ background: '#E30613' }}>
                      <Tv size={11} color="#FFFFFF" strokeWidth={2.5} />
                      <span className="text-[10px] font-bold tracking-wider" style={{ color: '#FFFFFF' }}>CANAL 13</span>
                    </div>
                    <div className="px-2 py-1 rounded-md" style={{ background: 'rgba(255,255,255,0.25)' }}>
                      <span className="text-[10px] font-bold" style={{ color: '#FFFFFF' }}>EN VIVO DOMINGO</span>
                    </div>
                  </div>
                  <Tv size={80} className="absolute -right-4 -bottom-4" style={{ color: 'rgba(255,255,255,0.15)' }} strokeWidth={1.2} />
                </div>
                <div className="p-4" style={{ background: '#FFFFFF' }}>
                  <p className="font-bold text-[#1A1A1A] text-sm leading-tight mb-1">{post.title}</p>
                  <p className="text-xs text-[#6B6B6B] leading-relaxed">{post.body}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-[10px] text-[#6B6B6B]">{post.time}</span>
                    <button className="flex items-center gap-1.5 text-xs font-bold text-[#1B4332]">
                      Ver stream <ArrowRight size={12} strokeWidth={2.5} />
                    </button>
                  </div>
                </div>
              </div>
            );
          }
          const isRanking = post.type === 'ranking';
          return (
            <div key={post.id} className="bg-white rounded-2xl p-4 border border-[#E5E0D5] shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold ${isRanking ? 'bg-[#E30613]' : 'bg-[#1B4332]'}`}>
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-[#1A1A1A] leading-tight">{post.author}</p>
                  <p className="text-[10px] text-[#6B6B6B]">{post.time}</p>
                </div>
                {post.badge && (
                  <span className="text-[9px] font-bold text-[#1B4332] bg-[#1B4332]/10 px-2 py-1 rounded-md uppercase tracking-wider">{post.badge}</span>
                )}
              </div>
              <p className="text-sm font-bold text-[#1A1A1A] mb-1">{post.title}</p>
              <p className="text-xs text-[#6B6B6B] mb-3">{post.body}</p>
              {!isRanking && (
                <div className="flex items-center justify-between pt-3 border-t border-[#E5E0D5]">
                  <div className="flex items-center gap-4 text-xs text-[#6B6B6B]">
                    <div className="flex items-center gap-1">
                      <HeartIcon size={14} strokeWidth={2} />
                      <span>12</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MessageCircle size={14} strokeWidth={2} />
                      <span>4</span>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 bg-[#1B4332] text-white text-xs font-bold rounded-full active:scale-95 transition">
                    {post.type === 'search' ? 'Unirme' : 'Inscribirme'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// BOOKINGS LIST (tab)
// ═══════════════════════════════════════════════════════════

const BookingsScreen = ({ onClubSelect }) => {
  const upcoming = [{ club: CLUBS[0], date: 'Sáb 14 Dic', time: '10:00', status: 'Confirmada' }];
  const past = [
    { club: CLUBS[4], date: 'Sáb 7 Dic', time: '18:00', status: 'Jugada' }, // Padel Park
    { club: CLUBS[9], date: 'Mar 3 Dic', time: '19:00', status: 'Jugada' }, // Club Manquehue tenis
    { club: CLUBS[13], date: 'Vie 29 Nov', time: '20:00', status: 'Jugada' }, // Gol y Gol microfútbol
  ];

  return (
    <div className="pb-24">
      <div className="px-6 pt-3 pb-4">
        <h1 className="text-2xl font-bold text-[#1A1A1A] tracking-tight">Mis reservas</h1>
      </div>

      <div className="px-6 mb-5">
        <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3">Próximas</p>
        {upcoming.map((r, i) => (
          <button
            key={i}
            onClick={() => onClubSelect(r.club)}
            className="w-full bg-white rounded-2xl border border-[#E5E0D5] overflow-hidden flex active:scale-[0.99] transition shadow-sm"
          >
            <div className="w-1.5 bg-[#1B4332]" />
            <div className="flex-1 p-4">
              <div className="flex items-start gap-3">
                <SportThumb sport={r.club.sport} size="md" />
                <div className="flex-1 text-left">
                  <p className="font-bold text-[#1A1A1A] text-sm leading-tight">{r.club.name}</p>
                  <p className="text-xs text-[#6B6B6B] mt-0.5">{r.date} · {r.time}</p>
                  <div className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 bg-[#2D6A4F]/10 rounded-md">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F]" />
                    <span className="text-[10px] font-bold text-[#2D6A4F]">{r.status}</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-[#6B6B6B] mt-1" />
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="px-6">
        <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3">Historial</p>
        <div className="space-y-2">
          {past.map((r, i) => (
            <button
              key={i}
              onClick={() => onClubSelect(r.club)}
              className="w-full bg-white rounded-2xl p-3 border border-[#E5E0D5] flex items-center gap-3 active:scale-[0.99] transition opacity-90"
            >
              <SportThumb sport={r.club.sport} size="sm" />
              <div className="flex-1 text-left">
                <p className="font-bold text-[#1A1A1A] text-xs leading-tight">{r.club.name}</p>
                <p className="text-[10px] text-[#6B6B6B]">{r.date} · {r.time}</p>
              </div>
              <button className="px-2.5 py-1 bg-[#F5F1EA] rounded-md text-[10px] font-semibold text-[#1A1A1A]">
                Reservar de nuevo
              </button>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// PROFILE
// ═══════════════════════════════════════════════════════════

const ProfileScreen = ({ onPremium }) => {
  const menu = [
    { icon: Calendar, label: 'Mis reservas', sub: '1 próxima · 12 jugadas' },
    { icon: Heart, label: 'Favoritos', sub: '5 clubes' },
    { icon: CreditCard, label: 'Métodos de pago', sub: 'Visa ····4521' },
    { icon: Trophy, label: 'Mi nivel', sub: 'Plata · 1.240 puntos' },
    { icon: Settings, label: 'Configuración' },
    { icon: Info, label: 'Acerca de Cancha' },
  ];

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="px-6 pt-5 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mb-3" style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)', color: '#FFFFFF' }}>
          AV
        </div>
        <p className="text-lg font-bold text-[#1A1A1A]">Andrés Vial</p>
        <p className="text-xs text-[#6B6B6B] mt-0.5">Miembro desde 2024</p>
      </div>

      {/* Premium card */}
      <div className="px-6 mt-6 mb-6">
        <button onClick={onPremium} className="w-full active:scale-[0.99] transition">
          <div className="relative rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #E30613 100%)', boxShadow: '0 8px 20px rgba(0,0,0,0.12)' }}>
            <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full" style={{ background: 'rgba(255,255,255,0.1)', filter: 'blur(40px)' }} />
            <Crown size={120} className="absolute -right-4 -bottom-4" style={{ color: 'rgba(255,255,255,0.1)' }} strokeWidth={1.2} />
            <div className="relative p-5 text-left">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
                  <Crown size={14} color="#FFFFFF" strokeWidth={2} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.85)' }}>Membresía</span>
              </div>
              <p className="text-xl font-bold leading-tight" style={{ color: '#FFFFFF' }}>Cancha Plus</p>
              <p className="text-xs mt-1 mb-4" style={{ color: 'rgba(255,255,255,0.85)' }}>Descuentos hasta 30% · Reservas anticipadas · Acceso premium</p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold" style={{ background: '#FFFFFF', color: '#1B4332' }}>
                Hazte Premium <ArrowRight size={12} strokeWidth={2.5} />
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Stats */}
      <div className="px-6 mb-6 grid grid-cols-3 gap-2">
        <div className="bg-white rounded-2xl p-3 border border-[#E5E0D5] text-center">
          <p className="text-xl font-bold text-[#1B4332]">12</p>
          <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Reservas</p>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-[#E5E0D5] text-center">
          <p className="text-xl font-bold text-[#1B4332]">5</p>
          <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Clubes</p>
        </div>
        <div className="bg-white rounded-2xl p-3 border border-[#E5E0D5] text-center">
          <p className="text-xl font-bold text-[#1B4332]">#14</p>
          <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Ranking</p>
        </div>
      </div>

      {/* Menu */}
      <div className="px-6 space-y-1.5">
        {menu.map((m, i) => (
          <button key={i} className="w-full bg-white rounded-2xl p-4 border border-[#E5E0D5] flex items-center gap-3 active:scale-[0.99] transition">
            <div className="w-10 h-10 rounded-xl bg-[#F5F1EA] flex items-center justify-center">
              <m.icon size={18} className="text-[#1B4332]" strokeWidth={1.8} />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-semibold text-[#1A1A1A]">{m.label}</p>
              {m.sub && <p className="text-[10px] text-[#6B6B6B] mt-0.5">{m.sub}</p>}
            </div>
            <ChevronRight size={16} className="text-[#6B6B6B]" />
          </button>
        ))}
      </div>

      <div className="text-center mt-6">
        <p className="text-[10px] text-[#6B6B6B]">Cancha by Canal 13</p>
        <p className="text-[10px] text-[#6B6B6B]">v1.0.0</p>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// PREMIUM PAYWALL
// ═══════════════════════════════════════════════════════════

const PremiumScreen = ({ onBack }) => {
  const benefits = [
    { icon: Zap, title: 'Reservas anticipadas', sub: 'Reserva 14 días antes que el resto' },
    { icon: Tag, title: 'Descuentos hasta 30%', sub: 'En todos los clubes asociados' },
    { icon: Tv, title: 'Stream Canal 13', sub: 'Acceso a torneos en vivo' },
    { icon: Crown, title: 'Clubes premium', sub: 'Acceso a 6 clubes solo para socios' },
    { icon: Sparkles, title: 'Sin comisión', sub: 'Pagas solo el valor de la cancha' },
  ];

  return (
    <div className="absolute inset-0 bg-white pt-10 overflow-y-auto pb-7">
      <button onClick={onBack} className="absolute top-12 left-4 w-10 h-10 rounded-full bg-white/95 flex items-center justify-center active:scale-90 transition z-10 shadow">
        <X size={18} className="text-[#1A1A1A]" strokeWidth={2} />
      </button>

      {/* Hero */}
      <div className="relative" style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 60%, #E30613 120%)' }}>
        <Crown size={200} className="absolute -right-8 -bottom-8" style={{ color: 'rgba(255,255,255,0.1)' }} strokeWidth={1} />
        <div className="px-6 pt-10 pb-8 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4" style={{ background: 'rgba(255,255,255,0.18)', color: '#FFFFFF' }}>
            <Crown size={12} strokeWidth={2.2} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Cancha Plus</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight leading-tight" style={{ color: '#FFFFFF' }}>Juega más, paga menos</h1>
          <p className="text-sm mt-2 max-w-[280px]" style={{ color: 'rgba(255,255,255,0.85)' }}>Una membresía pensada para quienes viven el deporte cada semana.</p>
        </div>
      </div>

      {/* Price */}
      <div className="px-6 -mt-4 mb-6">
        <div className="bg-white rounded-3xl p-5 shadow-xl border border-[#E5E0D5]">
          <div className="flex items-end gap-1 mb-1">
            <span className="text-4xl font-bold text-[#1A1A1A] tracking-tight">$14.990</span>
            <span className="text-sm text-[#6B6B6B] pb-1.5">/mes</span>
          </div>
          <p className="text-xs text-[#6B6B6B]">Primeros 7 días gratis · Cancela cuando quieras</p>
        </div>
      </div>

      {/* Benefits */}
      <div className="px-6 space-y-3 mb-6">
        {benefits.map((b, i) => (
          <div key={i} className="flex items-start gap-3 bg-white rounded-2xl p-4 border border-[#E5E0D5]">
            <div className="w-10 h-10 rounded-xl bg-[#1B4332]/10 flex items-center justify-center flex-shrink-0">
              <b.icon size={18} className="text-[#1B4332]" strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1A1A1A]">{b.title}</p>
              <p className="text-xs text-[#6B6B6B] mt-0.5">{b.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison */}
      <div className="px-6 mb-6">
        <p className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider mb-3">Free vs Plus</p>
        <div className="bg-white rounded-2xl border border-[#E5E0D5] overflow-hidden">
          {[
            { f: 'Reservas', free: '✓', plus: '✓' },
            { f: 'Comisión por reserva', free: '8%', plus: '0%' },
            { f: 'Reserva anticipada', free: '7 días', plus: '14 días' },
            { f: 'Stream Canal 13', free: '—', plus: '✓' },
            { f: 'Clubes premium', free: '—', plus: '6 clubes' },
          ].map((r, i) => (
            <div key={i} className={`grid grid-cols-3 gap-2 px-4 py-3 text-xs ${i % 2 === 0 ? 'bg-[#F5F1EA]/50' : ''}`}>
              <span className="text-[#6B6B6B]">{r.f}</span>
              <span className="text-center text-[#1A1A1A]">{r.free}</span>
              <span className="text-center font-bold text-[#1B4332]">{r.plus}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="px-6 mb-6">
        <div className="rounded-2xl p-5" style={{ background: '#1B4332', color: '#FFFFFF' }}>
          <div className="flex mb-2">
            {[1, 2, 3, 4, 5].map(n => <Star key={n} size={14} fill="#FFFFFF" color="#FFFFFF" />)}
          </div>
          <p className="text-sm leading-relaxed mb-3" style={{ color: '#FFFFFF' }}>"Recuperé el costo de la membresía en 2 reservas. Y el acceso al stream de golf vale por sí solo."</p>
          <p className="text-xs font-bold" style={{ color: '#FFFFFF' }}>— Felipe L., socio desde febrero</p>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6">
        <Button variant="danger" fullWidth>
          <Crown size={18} strokeWidth={2.2} />
          Empezar prueba gratis · 7 días
        </Button>
        <p className="text-[10px] text-center text-[#6B6B6B] mt-3">No te cobramos hasta el día 8. Cancela cuando quieras.</p>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════
// DEMO JUMP BUTTON
// ═══════════════════════════════════════════════════════════

const DemoButton = ({ onJump }) => {
  const [open, setOpen] = useState(false);
  const screens = [
    { key: 'home', label: 'Home', icon: '🏠' },
    { key: 'results-padel', label: 'Resultados pádel', icon: '🎾' },
    { key: 'club-detail', label: 'Detalle club', icon: '📍' },
    { key: 'booking', label: 'Flujo de reserva', icon: '💳' },
    { key: 'confirmation', label: 'Confirmación', icon: '✓' },
    { key: 'community', label: 'Comunidad', icon: '👥' },
    { key: 'premium', label: 'Cancha Plus', icon: '👑' },
    { key: 'profile', label: 'Perfil', icon: '👤' },
  ];

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-[100] w-12 h-12 rounded-full bg-[#E30613] text-white flex items-center justify-center shadow-2xl active:scale-90 transition"
        style={{ boxShadow: '0 8px 24px rgba(227,6,19,0.4)' }}
      >
        {open ? <X size={20} strokeWidth={2.5} /> : <Target size={20} strokeWidth={2.5} />}
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-[100] bg-white rounded-2xl shadow-2xl border border-[#E5E0D5] p-2 w-56 animate-[slideUp_0.2s_ease-out]">
          <p className="text-[10px] font-bold text-[#6B6B6B] uppercase tracking-wider px-3 py-2">Modo demo · Saltar a</p>
          {screens.map(s => (
            <button
              key={s.key}
              onClick={() => { onJump(s.key); setOpen(false); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F5F1EA] active:scale-[0.98] transition text-left"
            >
              <span className="text-base">{s.icon}</span>
              <span className="text-xs font-semibold text-[#1A1A1A]">{s.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════
// APP ROOT
// ═══════════════════════════════════════════════════════════

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [navStack, setNavStack] = useState([]);
  const [activeTab, setActiveTab] = useState('home');
  const [selectedSport, setSelectedSport] = useState(null);
  const [selectedClub, setSelectedClub] = useState(null);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [favorites, setFavorites] = useState(new Set([1, 5]));
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = (screen, opts = {}) => {
    setIsTransitioning(true);
    setTimeout(() => {
      if (opts.pushStack !== false) {
        setNavStack(prev => [...prev, currentScreen]);
      }
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 120);
  };

  const goBack = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      const prev = navStack[navStack.length - 1];
      if (prev) {
        setNavStack(s => s.slice(0, -1));
        setCurrentScreen(prev);
      } else {
        setCurrentScreen('home');
      }
      setIsTransitioning(false);
    }, 120);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setNavStack([]);
    const map = { home: 'home', bookings: 'bookings', community: 'community', profile: 'profile' };
    navigateTo(map[tab], { pushStack: false });
  };

  const handleSportSelect = (sport) => {
    setSelectedSport(sport);
    navigateTo('results');
  };

  const handleClubSelect = (club) => {
    setSelectedClub(club);
    navigateTo('club-detail');
  };

  const handleBook = (club, date, slot, price) => {
    setPendingBooking({ club, date, slot, price });
    navigateTo('booking');
  };

  const toggleFav = (id) => {
    setFavorites(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  // Demo jumps
  const demoJump = (target) => {
    setNavStack([]);
    switch (target) {
      case 'home':
        setActiveTab('home');
        navigateTo('home', { pushStack: false });
        break;
      case 'results-padel':
        setSelectedSport('padel');
        setActiveTab('home');
        navigateTo('results', { pushStack: false });
        break;
      case 'club-detail':
        setSelectedClub(CLUBS[4]); // Padel Park
        setActiveTab('home');
        navigateTo('club-detail', { pushStack: false });
        break;
      case 'booking':
        setPendingBooking({
          club: CLUBS[4],
          date: { label: 'Sáb', num: 14, key: 6 },
          slot: '10:00',
          price: 18000,
        });
        setActiveTab('home');
        navigateTo('booking', { pushStack: false });
        break;
      case 'confirmation':
        setPendingBooking({
          club: CLUBS[4],
          date: { label: 'Sáb', num: 14, key: 6 },
          slot: '10:00',
          price: 18000,
        });
        setActiveTab('home');
        navigateTo('booking-confirmed', { pushStack: false });
        break;
      case 'community':
        setActiveTab('community');
        navigateTo('community', { pushStack: false });
        break;
      case 'premium':
        setActiveTab('profile');
        navigateTo('premium', { pushStack: false });
        break;
      case 'profile':
        setActiveTab('profile');
        navigateTo('profile', { pushStack: false });
        break;
      default:
        break;
    }
  };

  const showTabBar = !['splash', 'booking', 'booking-confirmed', 'premium', 'club-detail'].includes(currentScreen);

  let content;
  if (currentScreen === 'splash') {
    content = <SplashScreen onDone={() => setCurrentScreen('home')} />;
  } else if (currentScreen === 'home') {
    content = (
      <HomeScreen
        onSearch={handleSportSelect}
        onSportSelect={handleSportSelect}
        onClubSelect={handleClubSelect}
        onCommunity={() => handleTabChange('community')}
        favorites={favorites}
        toggleFav={toggleFav}
      />
    );
  } else if (currentScreen === 'results') {
    content = (
      <SearchResultsScreen
        sport={selectedSport}
        onBack={goBack}
        onClubSelect={handleClubSelect}
        favorites={favorites}
        toggleFav={toggleFav}
      />
    );
  } else if (currentScreen === 'club-detail') {
    content = (
      <ClubDetailScreen
        club={selectedClub}
        onBack={goBack}
        onBook={handleBook}
        favorites={favorites}
        toggleFav={toggleFav}
      />
    );
  } else if (currentScreen === 'booking') {
    content = (
      <BookingFlowScreen
        booking={pendingBooking}
        onBack={goBack}
        onHome={() => {
          setNavStack([]);
          setActiveTab('home');
          navigateTo('home', { pushStack: false });
        }}
      />
    );
  } else if (currentScreen === 'booking-confirmed') {
    // Direct confirmation jump
    content = (
      <BookingFlowScreenConfirmed
        booking={pendingBooking}
        onHome={() => {
          setNavStack([]);
          setActiveTab('home');
          navigateTo('home', { pushStack: false });
        }}
      />
    );
  } else if (currentScreen === 'community') {
    content = <CommunityScreen />;
  } else if (currentScreen === 'bookings') {
    content = <BookingsScreen onClubSelect={handleClubSelect} />;
  } else if (currentScreen === 'profile') {
    content = <ProfileScreen onPremium={() => navigateTo('premium')} />;
  } else if (currentScreen === 'premium') {
    content = <PremiumScreen onBack={goBack} />;
  }

  return (
    <>
      <PhoneFrame>
        <ScreenWrapper isTransitioning={isTransitioning} scrollable={false}>
          <div className={`w-full h-full overflow-y-auto ${showTabBar ? 'pb-0' : ''}`} style={{ scrollbarWidth: 'none' }}>
            {content}
          </div>
          {showTabBar && <BottomTabBar activeTab={activeTab} onChange={handleTabChange} />}
        </ScreenWrapper>
      </PhoneFrame>
      <DemoButton onJump={demoJump} />
      <style>{`
        ::-webkit-scrollbar { display: none; }
        * { -webkit-tap-highlight-color: transparent; }
      `}</style>
    </>
  );
}

// Direct confirmation screen (for demo jump)
const BookingFlowScreenConfirmed = ({ booking, onHome }) => {
  const total = booking.price * 2;
  return (
    <div className="absolute inset-0 bg-white pt-10 pb-7 overflow-y-auto">
      <div className="flex flex-col items-center px-6 pt-8">
        <div className="w-20 h-20 rounded-full bg-[#1B4332] flex items-center justify-center mb-5 animate-[checkPop_0.6s_ease-out]">
          <Check size={40} className="text-white" strokeWidth={3} />
        </div>
        <h2 className="text-2xl font-bold text-[#1A1A1A] tracking-tight mb-2">¡Reserva confirmada!</h2>
        <p className="text-sm text-[#6B6B6B] text-center mb-6">Te enviamos los detalles a tu correo</p>

        <div className="rounded-3xl p-6 w-full mb-5 flex flex-col items-center" style={{ background: '#F5F1EA', border: '1px solid #E5E0D5' }}>
          <div className="w-36 h-36 rounded-2xl flex items-center justify-center mb-3 relative overflow-hidden p-2" style={{ background: '#FFFFFF' }}>
            <div className="grid w-full h-full" style={{ gridTemplateColumns: 'repeat(21, 1fr)', gap: '1px' }}>
              {Array.from({ length: 441 }).map((_, i) => {
                const r = Math.floor(i / 21);
                const c = i % 21;
                const inTopLeft = r < 7 && c < 7;
                const inTopRight = r < 7 && c >= 14;
                const inBottomLeft = r >= 14 && c < 7;
                if (inTopLeft || inTopRight || inBottomLeft) return <div key={i} />;
                const seed = (i * 31 + r * 7 + c * 13) % 23;
                const isBlack = seed > 11;
                return <div key={i} style={{ background: isBlack ? '#1A1A1A' : 'transparent' }} />;
              })}
            </div>
            <div className="absolute top-2 left-2 w-8 h-8" style={{ border: '3px solid #1A1A1A' }}>
              <div className="absolute inset-1" style={{ background: '#1A1A1A' }} />
            </div>
            <div className="absolute top-2 right-2 w-8 h-8" style={{ border: '3px solid #1A1A1A' }}>
              <div className="absolute inset-1" style={{ background: '#1A1A1A' }} />
            </div>
            <div className="absolute bottom-2 left-2 w-8 h-8" style={{ border: '3px solid #1A1A1A' }}>
              <div className="absolute inset-1" style={{ background: '#1A1A1A' }} />
            </div>
          </div>
          <p className="text-[10px] text-[#6B6B6B] uppercase tracking-wider">Código de reserva</p>
          <p className="text-base font-bold text-[#1A1A1A] tracking-widest">CN13-8X4P2</p>
        </div>

        <div className="w-full bg-white border border-[#E5E0D5] rounded-2xl p-4 mb-5">
          <div className="flex items-center gap-3 pb-3 mb-3 border-b border-[#E5E0D5]">
            <SportThumb sport={booking.club.sport} size="md" />
            <div className="flex-1">
              <p className="font-bold text-[#1A1A1A] text-sm">{booking.club.name}</p>
              <p className="text-xs text-[#6B6B6B]">{booking.club.comuna}</p>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between"><span className="text-[#6B6B6B]">Fecha</span><span className="font-semibold text-[#1A1A1A]">{booking.date.label} {booking.date.num}</span></div>
            <div className="flex justify-between"><span className="text-[#6B6B6B]">Hora</span><span className="font-semibold text-[#1A1A1A]">{booking.slot}</span></div>
            <div className="flex justify-between"><span className="text-[#6B6B6B]">Jugadores</span><span className="font-semibold text-[#1A1A1A]">2</span></div>
            <div className="flex justify-between pt-2 border-t border-[#E5E0D5]"><span className="text-[#6B6B6B]">Total pagado</span><span className="font-bold text-[#1B4332] text-sm">{formatCLP(total)}</span></div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 w-full mb-3">
          <button className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F5F1EA] border border-[#E5E0D5] text-[#1A1A1A] text-xs font-semibold active:scale-95 transition">
            <CalendarPlus size={14} strokeWidth={2} />
            Calendario
          </button>
          <button className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#F5F1EA] border border-[#E5E0D5] text-[#1A1A1A] text-xs font-semibold active:scale-95 transition">
            <Share2 size={14} strokeWidth={2} />
            Compartir
          </button>
        </div>

        <Button onClick={onHome} variant="primary" fullWidth>
          Volver al inicio
        </Button>
      </div>
    </div>
  );
};
