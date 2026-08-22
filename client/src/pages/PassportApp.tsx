/**
 * Dirección visual: Acuarela de bitácora dentro del sistema Archivo de Expedición.
 * Esta PWA usa navegación inferior modular para Pasaporte, Rutas, Sellar, Bitácora y Perfil.
 */
import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  ChevronRight,
  CircleUserRound,
  Compass,
  MapPinned,
  NotebookPen,
  QrCode,
  ScanLine,
  Sparkles,
  Stamp,
  UserRound,
} from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

const markImage = "/manus-storage/peruvian-stamps-mark_1a3a502b.png";
const collectionImage = "/manus-storage/peruvian-stamps-collection_3ba15c70.jpg";
const journeyImage = "/manus-storage/peruvian-stamps-journey_0b3c535c.jpg";

type Tab = "passport" | "routes" | "seal" | "journal" | "profile";

const tabs: Array<{ id: Tab; label: string; icon: typeof BookOpen }> = [
  { id: "passport", label: "Pasaporte", icon: BookOpen },
  { id: "routes", label: "Rutas", icon: MapPinned },
  { id: "seal", label: "Sellar", icon: ScanLine },
  { id: "journal", label: "Bitácora", icon: NotebookPen },
  { id: "profile", label: "Perfil", icon: UserRound },
];

const routes = [
  { title: "Desierto en movimiento", route: "Lima · Ica · Huacachina · Paracas", stamps: "1 / 4", color: "#D66B4B", status: "En ruta" },
  { title: "Alturas del sur", route: "Lima · Arequipa · Puno · Cusco", stamps: "0 / 4", color: "#234A60", status: "Próximamente" },
  { title: "Umbral de la selva", route: "Lima · Cusco · Puerto Maldonado", stamps: "0 / 3", color: "#5A735B", status: "Próximamente" },
  { title: "Costa de huacas y sol", route: "Lima · Trujillo · Piura", stamps: "0 / 3", color: "#C89C4D", status: "Próximamente" },
];

const stamps = [
  { number: "01", name: "Puerta de entrada", place: "Lima", icon: "✦", unlocked: true, tone: "#163A52", landmark: "lima", coordinates: "12°02′S · 77°02′O", mark: "Sello de partida" },
  { number: "02", name: "Dunas que respiran", place: "Huacachina", icon: "≈", unlocked: false, tone: "#D66B4B", landmark: "huacachina", coordinates: "14°05′S · 75°46′O", mark: "Laguna y desierto" },
  { number: "03", name: "Reserva de viento", place: "Paracas", icon: "⌁", unlocked: false, tone: "#5A735B", landmark: "paracas", coordinates: "13°50′S · 76°15′O", mark: "Costa protegida" },
  { number: "04", name: "Sol de arena", place: "Ica", icon: "◒", unlocked: false, tone: "#C89C4D", landmark: "ica", coordinates: "14°04′S · 75°44′O", mark: "Valle de origen" },
];

function SectionLabel({ children, className = "" }: { children: string; className?: string }) {
  return <p className={`font-mono text-[10px] uppercase tracking-[0.15em] text-[#163A52]/52 ${className}`}>{children}</p>;
}

function PassportPanel({ setTab }: { setTab: (tab: Tab) => void }) {
  return (
    <div className="space-y-7">
      <section className="overflow-hidden bg-[#163A52] p-6 text-[#FDF8EF] shadow-[9px_9px_0_rgba(214,107,75,.32)]">
        <div className="flex items-start justify-between">
          <div>
            <SectionLabel className="text-[#FDF8EF]/57">Pasaporte digital · PE 001</SectionLabel>
            <h1 className="mt-3 font-display text-[42px] leading-[0.87] tracking-[-0.06em] text-[#FDF8EF]">Tu primera marca te espera.</h1>
          </div>
          <span className="pwa-mini-stamp grid h-14 w-14 place-items-center text-[#E5C47B]"><Stamp size={25} strokeWidth={1.4} /></span>
        </div>
        <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-[#FDF8EF]/73">Tu pasaporte guarda una estampa de origen. Elige la ruta que merece la siguiente.</p>
        <div className="mt-7 border-t border-white/15 pt-4">
          <div className="flex items-end justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FDF8EF]/57">Progreso total</span><strong className="font-display text-3xl">01 <span className="text-lg text-[#FDF8EF]/55">/ 19</span></strong></div>
          <div className="mt-3 h-1.5 overflow-hidden bg-white/14"><div className="h-full w-[12%] bg-[#E5C47B]" /></div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between"><div><SectionLabel>Colección activa</SectionLabel><h2 className="mt-2 font-display text-3xl tracking-[-0.05em]">Desierto en movimiento</h2></div><button onClick={() => setTab("routes")} className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D66B4B]">Ver ruta</button></div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {stamps.map((stamp, index) => (
            <article key={stamp.number} className={`pwa-stamp-card group relative overflow-hidden p-4 ${index === 0 ? "col-span-2 min-h-[220px] bg-[#FDF8EF]" : "min-h-[208px] bg-[#EAE5DC]"}`}>
              <div className="pwa-stamp-frame" />
              <div className="relative z-10 flex items-center justify-between font-mono text-[9px] tracking-[0.13em] text-[#163A52]/48"><span>ED. {stamp.number} · PE/DM</span><span>{stamp.unlocked ? "VALIDADA" : "POR DESCUBRIR"}</span></div>
              <div className={`pwa-landmark pwa-landmark--${stamp.landmark}`} aria-hidden="true" />
              <div className={`relative z-10 mt-5 grid h-12 w-12 place-items-center rounded-full text-2xl text-[#FDF8EF] shadow-[inset_0_0_0_5px_rgba(255,255,255,.16)]`} style={{ background: stamp.unlocked ? stamp.tone : "#B9B5AE" }}>{stamp.icon}</div>
              <div className="relative z-10">
                <h3 className={`mt-4 font-display leading-[0.9] tracking-[-0.05em] ${index === 0 ? "max-w-[200px] text-[31px]" : "text-[23px]"}`}>{stamp.name}</h3>
                <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#163A52]/58">{stamp.place} · {stamp.coordinates}</p>
                <div className="mt-3 flex items-center justify-between border-t border-[#163A52]/12 pt-2 font-mono text-[8px] uppercase tracking-[0.1em] text-[#163A52]/52"><span>{stamp.mark}</span><span className={`pwa-validation ${stamp.unlocked ? "is-valid" : ""}`}>{stamp.unlocked ? "Válida" : "Pendiente"}</span></div>
              </div>
              {!stamp.unlocked && <span className="absolute right-4 top-[55px] z-10 grid h-8 w-8 place-items-center rounded-full bg-[#FDF8EF]/72 text-[#163A52]/45"><Stamp size={14} /></span>}
            </article>
          ))}
        </div>
      </section>

      <button onClick={() => setTab("seal")} className="flex w-full items-center justify-between border border-[#163A52]/14 bg-[#FDF8EF] p-5 text-left transition-transform active:scale-[0.985]">
        <span className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#D66B4B] text-[#FDF8EF]"><QrCode size={20} /></span><span><strong className="block font-display text-2xl tracking-[-0.04em]">Marca tu próxima ruta</strong><span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#163A52]/52">Añade una estampa a tu pasaporte</span></span></span>
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

function RoutesPanel({ setTab }: { setTab: (tab: Tab) => void }) {
  return (
    <div>
      <SectionLabel>Rutas de colección</SectionLabel>
      <h1 className="mt-2 font-display text-[44px] leading-[0.87] tracking-[-0.065em]">El Perú se arma paso a paso.</h1>
      <p className="mt-5 max-w-[370px] text-[15px] leading-relaxed text-[#163A52]/67]">Cada ruta reúne lugares, símbolos y sellos que se revelan durante el viaje.</p>
      <div className="mt-8 space-y-3">
        {routes.map((route, index) => (
          <button key={route.title} className="group w-full border border-[#163A52]/13 bg-[#FDF8EF] p-4 text-left transition-transform hover:-translate-y-0.5 active:scale-[0.985]" onClick={() => index === 0 ? setTab("passport") : toast("Ruta en preparación", { description: "Esta colección se habilitará con futuras estaciones." })}>
            <div className="flex items-start gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-lg text-[#FDF8EF]" style={{ background: route.color }}>{index + 1}</div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><h2 className="font-display text-[25px] leading-[0.94] tracking-[-0.045em]">{route.title}</h2><span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-[#163A52]/48">{route.stamps}</span></div><p className="mt-2 text-[13px] leading-snug text-[#163A52]/59">{route.route}</p><div className="mt-3 flex items-center justify-between border-t border-[#163A52]/10 pt-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#D66B4B]"><span>{route.status}</span><ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></div></div></div>
          </button>
        ))}
      </div>
    </div>
  );
}

function SealPanel({ setTab }: { setTab: (tab: Tab) => void }) {
  const [code, setCode] = useState("");
  const activate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (code.trim().toUpperCase() === "LIMA-01") {
      toast.success("Estampa validada", { description: "Puerta de entrada ya forma parte de tu pasaporte." });
      setTab("passport");
      return;
    }
    toast("Código de demostración", { description: "Prueba con LIMA-01 para ver el flujo de validación." });
  };

  return (
    <div className="flex min-h-[calc(100dvh-190px)] flex-col justify-center py-6">
      <div className="mx-auto w-full max-w-[420px] text-center">
        <span className="pwa-hero-stamp mx-auto grid h-24 w-24 place-items-center text-[#D66B4B]"><ScanLine size={38} strokeWidth={1.25} /></span>
        <SectionLabel>Estación de sellado</SectionLabel>
        <h1 className="mt-3 font-display text-[48px] leading-[0.86] tracking-[-0.07em]">Marca tu próxima ruta.</h1>
        <p className="mx-auto mt-5 max-w-[320px] text-[15px] leading-relaxed text-[#163A52]/66">Escanea el QR de una estación autorizada o ingresa el código que aparece junto al sello físico.</p>
      </div>
      <form className="mx-auto mt-9 w-full max-w-[420px] bg-[#FDF8EF] p-5 shadow-[8px_8px_0_rgba(22,58,82,.12)]" onSubmit={activate}>
        <label className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#163A52]/58">Código de estación
          <input value={code} onChange={(event) => setCode(event.target.value)} placeholder="Ej. LIMA-01" className="mt-3 w-full border-b border-[#163A52]/22 bg-transparent py-3 font-display text-2xl uppercase tracking-[0.02em] outline-none placeholder:font-sans placeholder:text-base placeholder:normal-case placeholder:tracking-normal placeholder:text-[#163A52]/35 focus:border-[#D66B4B]" />
        </label>
        <button type="submit" className="mt-6 flex w-full items-center justify-center gap-3 bg-[#163A52] py-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FDF8EF] transition-transform active:scale-[0.98]"><BadgeCheck size={16} /> Validar estampa</button>
        <button type="button" onClick={() => toast("Lector QR en preparación", { description: "Esta base ya reserva el módulo para conectar una cámara con permiso del usuario." })} className="mt-3 flex w-full items-center justify-center gap-2 py-2 font-mono text-[10px] uppercase tracking-[0.13em] text-[#D66B4B]"><QrCode size={15} /> Abrir lector QR</button>
      </form>
    </div>
  );
}

function JournalPanel() {
  const entries = [
    { date: "Hoy", title: "Bienvenido a Peruvian Stamps", text: "Tu pasaporte digital está listo para comenzar la primera ruta.", icon: Sparkles },
    { date: "Próximamente", title: "Primera estación: Lima", text: "Recibirás una señal cuando el primer punto de sellado esté disponible.", icon: Compass },
    { date: "En preparación", title: "Desierto en movimiento", text: "Ica, Huacachina y Paracas formarán la primera colección de viaje.", icon: MapPinned },
  ];
  return (
    <div>
      <SectionLabel>Tu archivo de viaje</SectionLabel>
      <h1 className="mt-2 font-display text-[44px] leading-[0.87] tracking-[-0.065em]">Bitácora.</h1>
      <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-[#163A52]/67">Aquí se guardarán las marcas, rutas, historias y recuerdos que completan tu pasaporte.</p>
      <div className="mt-9 border-l border-[#D66B4B] pl-5">
        {entries.map((entry, index) => {
          const Icon = entry.icon;
          return <article key={entry.title} className="relative pb-8 last:pb-0"><span className="absolute -left-[30px] top-1 grid h-5 w-5 place-items-center rounded-full bg-[#F5F0E7] ring-1 ring-[#D66B4B]"><span className="h-1.5 w-1.5 rounded-full bg-[#D66B4B]" /></span><div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.13em] text-[#D66B4B]"><Icon size={13} /> {entry.date}</div><h2 className="mt-2 font-display text-[27px] leading-none tracking-[-0.045em]">{entry.title}</h2><p className="mt-2 max-w-[350px] text-[14px] leading-relaxed text-[#163A52]/62">{entry.text}</p>{index === 0 && <span className="mt-3 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.11em] text-[#163A52]/50"><Check size={13} /> Hito inicial</span>}</article>;
        })}
      </div>
    </div>
  );
}

function ProfilePanel() {
  return (
    <div>
      <SectionLabel>Tu perfil de viajero</SectionLabel>
      <div className="mt-4 flex items-center gap-4"><div className="grid h-20 w-20 place-items-center rounded-full bg-[#D66B4B] text-[#FDF8EF]"><CircleUserRound size={42} strokeWidth={1.25} /></div><div><h1 className="font-display text-[38px] leading-none tracking-[-0.06em]">Viajero de origen</h1><p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#163A52]/52">Pasaporte digital PE 001</p></div></div>
      <section className="mt-9 overflow-hidden border border-[#163A52]/13 bg-[#FDF8EF]">
        <img src={journeyImage} alt="Cuaderno de viaje junto a una ventana" className="h-40 w-full object-cover" />
        <div className="p-5"><SectionLabel>Modo de viaje</SectionLabel><h2 className="mt-2 font-display text-3xl tracking-[-0.05em]">Coleccionista de historias</h2><p className="mt-3 text-[14px] leading-relaxed text-[#163A52]/65">Las preferencias, alertas de estaciones y recuerdos quedarán aquí cuando actives una cuenta real.</p></div>
      </section>
      <div className="mt-5 space-y-2">
        {["Avisos de próximas estaciones", "Idioma de viaje", "Información para aliados"].map((item) => <button key={item} onClick={() => toast("Próximamente", { description: "Esta preferencia se conectará cuando habilitemos cuentas." })} className="flex w-full items-center justify-between border-b border-[#163A52]/13 py-4 text-left"><span className="font-display text-[22px] tracking-[-0.04em]">{item}</span><ChevronRight size={18} /></button>)}
      </div>
    </div>
  );
}

export default function PassportApp() {
  const [tab, setTab] = useState<Tab>("passport");
  const activeTitle = useMemo(() => tabs.find((item) => item.id === tab)?.label ?? "Pasaporte", [tab]);

  const panel = {
    passport: <PassportPanel setTab={setTab} />,
    routes: <RoutesPanel setTab={setTab} />,
    seal: <SealPanel setTab={setTab} />,
    journal: <JournalPanel />,
    profile: <ProfilePanel />,
  }[tab];

  return (
    <div className="pwa-shell min-h-[100dvh] bg-[#F5F0E7] text-[#163A52]">
      <header className="sticky top-0 z-30 border-b border-[#163A52]/11 bg-[#F5F0E7]/94 px-5 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[760px] items-center justify-between"><Link href="/" className="grid h-9 w-9 place-items-center rounded-full border border-[#163A52]/14" aria-label="Volver a la web"><ArrowLeft size={18} /></Link><div className="flex items-center gap-2.5"><span className="pwa-brand-mark grid h-10 w-10 place-items-center rounded-full border border-[#163A52]/16 bg-[#FDF8EF]"><img src={markImage} alt="" className="h-7 w-7" /></span><span className="leading-none"><strong className="block font-display text-[19px] tracking-[-0.04em]">Peruvian Stamps</strong><span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.14em] text-[#163A52]/52">{activeTitle} digital</span></span></div><button onClick={() => toast("Modo instalación", { description: "Usa la opción “Instalar app” de tu navegador para añadir el pasaporte a tu inicio." })} className="grid h-9 w-9 place-items-center rounded-full border border-[#163A52]/14" aria-label="Información para instalar"><BookOpen size={16} /></button></div>
      </header>
      <main className="mx-auto max-w-[760px] px-5 pb-28 pt-7">{panel}</main>
      <nav className="pwa-bottom-nav fixed bottom-0 left-0 right-0 z-40 border-t border-[#163A52]/13 bg-[#FDF8EF]/96 px-3 pt-2 backdrop-blur-xl" aria-label="Navegación del pasaporte">
        <div className="mx-auto flex max-w-[760px] items-end justify-between gap-1">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = item.id === tab;
            const primary = item.id === "seal";
            return <button key={item.id} onClick={() => setTab(item.id)} className={`relative flex min-w-0 flex-1 flex-col items-center gap-1 pb-1.5 pt-1 font-mono text-[8px] uppercase tracking-[0.08em] transition-colors ${active ? "text-[#D66B4B]" : "text-[#163A52]/48"}`} aria-current={active ? "page" : undefined}>
              {primary ? <span className={`-mt-7 grid h-14 w-14 place-items-center rounded-full border-[5px] border-[#FDF8EF] ${active ? "bg-[#D66B4B] text-[#FDF8EF]" : "bg-[#163A52] text-[#FDF8EF]"} shadow-[0_5px_12px_rgba(22,58,82,.2)]`}><Icon size={22} /></span> : <Icon size={19} strokeWidth={active ? 2 : 1.6} />}
              <span>{item.label}</span>
            </button>;
          })}
        </div>
      </nav>
    </div>
  );
}
