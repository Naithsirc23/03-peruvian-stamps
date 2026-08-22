/**
 * Dirección visual: Archivo de Expedición — neoeditorialismo documental con papel hueso,
 * azul tinta, sellos postales y coordenadas. La conversión debe sentirse como un registro de viaje.
 */
import { FormEvent, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Compass,
  Menu,
  MessageCircle,
  MoveRight,
  Sparkles,
  Stamp,
  X,
} from "lucide-react";
import { toast } from "sonner";

const heroImage = "/manus-storage/peruvian-stamps-hero_41f00847.jpg";
const collectionImage = "/manus-storage/peruvian-stamps-collection_3ba15c70.jpg";
const journeyImage = "/manus-storage/peruvian-stamps-journey_0b3c535c.jpg";
const markImage = "/manus-storage/peruvian-stamps-mark_1a3a502b.png";

const collection = [
  { number: "01", title: "Línea del horizonte", place: "Costa", color: "bg-[#D6513D]", glyph: "≈" },
  { number: "02", title: "Altura trazada", place: "Sierra", color: "bg-[#163A52]", glyph: "⟁" },
  { number: "03", title: "Río que recuerda", place: "Selva", color: "bg-[#5E7358]", glyph: "〰" },
  { number: "04", title: "Tierra de origen", place: "Perú", color: "bg-[#C49A47]", glyph: "✦" },
];

const steps = [
  {
    index: "I",
    title: "Encuentra la estación",
    copy: "Una señal en tu ruta te lleva a un punto de sellado autorizado.",
  },
  {
    index: "II",
    title: "Registra el momento",
    copy: "Elige tu sello, marca tu pasaporte y descubre la historia del lugar.",
  },
  {
    index: "III",
    title: "Llévate la ruta",
    copy: "Tu cuaderno se vuelve un archivo vivo de los lugares que te cambiaron.",
  },
];

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success("Interés registrado", {
      description: "Esta demostración no almacena datos; pronto habilitaremos el registro oficial.",
    });
    event.currentTarget.reset();
  };

  const closeAndJump = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => jumpTo(id), 80);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5F0E7] text-[#163A52]">
      <header className="sticky top-0 z-50 border-b border-[#163A52]/10 bg-[#F5F0E7]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 md:px-9">
          <button className="group flex items-center gap-3 text-left" onClick={() => jumpTo("inicio")} aria-label="Volver al inicio">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-[#163A52]/20 bg-white shadow-[0_8px_18px_rgba(22,58,82,0.08)] transition-transform duration-200 group-hover:-rotate-6">
              <img src={markImage} alt="" className="h-8 w-8 object-contain" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-[20px] tracking-[-0.035em]">Peruvian Stamps</span>
              <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.18em] text-[#163A52]/62">Perú · primera edición</span>
            </span>
          </button>

          <nav className="hidden items-center gap-7 font-mono text-[11px] uppercase tracking-[0.12em] text-[#163A52]/70 md:flex" aria-label="Navegación principal">
            <button className="transition-colors hover:text-[#D6513D]" onClick={() => jumpTo("concepto")}>El concepto</button>
            <button className="transition-colors hover:text-[#D6513D]" onClick={() => jumpTo("coleccion")}>La colección</button>
            <button className="transition-colors hover:text-[#D6513D]" onClick={() => jumpTo("estaciones")}>Estaciones</button>
          </nav>

          <button onClick={() => jumpTo("registro")} className="hidden items-center gap-2 rounded-full bg-[#163A52] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.13em] text-[#F5F0E7] transition-transform duration-200 hover:bg-[#0d293c] active:scale-[0.97] sm:flex">
            Avisarme del lanzamiento <ArrowUpRight size={14} />
          </button>
          <a href="/app" className="hidden rounded-full border border-[#163A52]/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.11em] text-[#163A52] transition-colors hover:border-[#D6513D] hover:text-[#D6513D] xl:inline-flex">Abrir pasaporte</a>
          <button onClick={() => setMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-full border border-[#163A52]/15 md:hidden" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-[#163A52]/10 bg-[#F5F0E7] px-5 py-5 md:hidden">
            <nav className="flex flex-col gap-4 font-mono text-[12px] uppercase tracking-[0.13em]" aria-label="Navegación móvil">
              <button className="text-left" onClick={() => closeAndJump("concepto")}>El concepto</button>
              <button className="text-left" onClick={() => closeAndJump("coleccion")}>La colección</button>
              <button className="text-left" onClick={() => closeAndJump("estaciones")}>Estaciones</button>
              <button className="mt-2 rounded-full bg-[#163A52] px-5 py-3 text-left text-[#F5F0E7]" onClick={() => closeAndJump("registro")}>Avisarme del lanzamiento</button>
            </nav>
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="paper-grid relative isolate overflow-hidden bg-[#163A52] text-[#F5F0E7]">
          <div className="absolute inset-y-0 right-0 hidden w-[55%] lg:block">
            <img src={heroImage} alt="Cuaderno de viaje abierto con sellos conmemorativos" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#163A52] via-[#163A52]/34 to-[#163A52]/10" />
          </div>
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border border-[#E5C47B]/25" />
          <div className="absolute -right-4 -top-10 h-48 w-48 rounded-full border border-[#E5C47B]/15" />

          <div className="relative mx-auto grid min-h-[700px] max-w-[1440px] items-end px-5 pb-12 pt-20 md:px-9 md:pb-16 lg:grid-cols-[0.93fr_1.07fr] lg:items-center lg:py-20">
            <div className="max-w-[690px]">
              <div className="mb-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5C47B]">
                <span className="h-px w-10 bg-[#E5C47B]" />
                Dossier de viaje 01 · En preparación
              </div>
              <h1 className="max-w-[620px] font-display text-[clamp(4rem,8.4vw,8.8rem)] leading-[0.84] tracking-[-0.07em]">
                Tu llegada merece una <span className="text-[#E5C47B] italic">primera</span> marca.
              </h1>
              <p className="mt-8 max-w-[490px] text-[17px] leading-relaxed text-[#F5F0E7]/78 md:text-[19px]">
                Una colección de sellos conmemorativos para llevar el Perú contigo, incluso después de haber partido.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <button onClick={() => jumpTo("concepto")} className="inline-flex items-center justify-center gap-3 rounded-full bg-[#E5C47B] px-6 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.13em] text-[#163A52] transition-transform duration-200 hover:bg-[#f0d58e] active:scale-[0.97]">
                  Conoce la colección <ArrowDownRight size={16} />
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F0E7]/52">Para viajeros que guardan historias</span>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-[1fr_auto] items-end gap-4 lg:mt-0 lg:hidden">
              <div className="relative overflow-hidden rounded-sm border border-white/20">
                <img src={heroImage} alt="" className="h-[220px] w-full object-cover" />
              </div>
              <div className="stamp-ring grid h-16 w-16 place-items-center text-center font-mono text-[9px] uppercase leading-3 tracking-[0.1em] text-[#E5C47B]">Marca<br />tu ruta</div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10">
            <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[#F5F0E7]/48 md:px-9">
              <span>PE / 12°02′S · 77°02′O</span>
              <span className="hidden sm:block">Colecciona el lugar, no solo la foto</span>
              <span>01 / 04</span>
            </div>
          </div>
        </section>

        <section id="concepto" className="relative scroll-mt-20 overflow-hidden px-5 py-24 md:px-9 md:py-36">
          <div className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <aside className="border-l border-[#D6513D] pl-5 lg:pt-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6513D]">01 / El concepto</p>
              <p className="mt-6 max-w-[255px] font-display text-3xl leading-[0.95] tracking-[-0.045em]">Un pasaporte no termina cuando aterrizas.</p>
            </aside>
            <div>
              <p className="max-w-[800px] font-display text-[clamp(2.7rem,5vw,5.25rem)] leading-[0.92] tracking-[-0.06em] text-[#163A52]">
                Convertimos el tránsito en una <span className="text-[#D6513D] italic">colección</span> que se toca, se recuerda y se completa.
              </p>
              <div className="mt-12 grid gap-8 border-t border-[#163A52]/14 pt-8 md:grid-cols-3">
                {steps.map((step) => (
                  <article key={step.index} className="group">
                    <div className="flex items-center justify-between border-b border-[#163A52]/14 pb-3 font-mono text-[10px] tracking-[0.16em] text-[#163A52]/62">
                      <span>{step.index}</span><MoveRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                    <h2 className="mt-4 font-display text-3xl tracking-[-0.04em]">{step.title}</h2>
                    <p className="mt-3 max-w-[240px] text-[15px] leading-relaxed text-[#163A52]/68">{step.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="coleccion" className="scroll-mt-20 bg-[#EDE5D8] px-5 py-20 md:px-9 md:py-28">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-12 flex flex-col gap-7 border-b border-[#163A52]/15 pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6513D]">02 / La primera edición</p>
                <h2 className="mt-4 max-w-[600px] font-display text-[clamp(3rem,5vw,5.3rem)] leading-[0.9] tracking-[-0.06em]">Cuatro huellas. Una ruta por comenzar.</h2>
              </div>
              <p className="max-w-[320px] text-[15px] leading-relaxed text-[#163A52]/67">Cada pieza abre una conversación con una región. El cuaderno y los sellos se revelarán por estaciones.</p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[0.96fr_1.04fr] lg:gap-10">
              <div className="relative min-h-[500px] overflow-hidden bg-[#163A52] p-6 md:p-9">
                <img src={collectionImage} alt="Selección de tarjetas de sellos inspiradas en el Perú" className="absolute inset-0 h-full w-full object-cover opacity-90 mix-blend-screen" />
                <div className="absolute inset-0 bg-[#163A52]/35" />
                <div className="relative flex h-full flex-col justify-between text-[#F5F0E7]">
                  <span className="stamp-ring grid h-20 w-20 place-items-center self-end text-center font-mono text-[10px] uppercase leading-3 tracking-[0.1em] text-[#E5C47B]">Edición<br />inaugural</span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E5C47B]">Serie primera · tiraje por anunciar</p>
                    <p className="mt-3 max-w-[380px] font-display text-4xl leading-[0.92] tracking-[-0.045em]">Una colección para no olvidar el camino de vuelta.</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {collection.map((stamp) => (
                  <article key={stamp.number} className="stamp-card group relative min-h-[238px] overflow-hidden bg-[#F8F4EC] p-6 transition-transform duration-200 hover:-translate-y-1">
                    <div className="absolute right-0 top-0 h-16 w-16 border-b border-l border-[#163A52]/12" />
                    <div className="flex items-start justify-between font-mono text-[10px] tracking-[0.14em] text-[#163A52]/55">
                      <span>ED. {stamp.number}</span><span>{stamp.place.toUpperCase()}</span>
                    </div>
                    <div className={`mt-7 grid h-16 w-16 place-items-center rounded-full ${stamp.color} font-display text-4xl text-[#F5F0E7] shadow-[inset_0_0_0_7px_rgba(255,255,255,.14)]`}>{stamp.glyph}</div>
                    <h3 className="mt-7 font-display text-3xl leading-[0.95] tracking-[-0.045em]">{stamp.title}</h3>
                    <div className="mt-5 flex items-center justify-between border-t border-[#163A52]/12 pt-3 font-mono text-[9px] uppercase tracking-[0.13em] text-[#163A52]/57">
                      <span>Serie PE / 01</span><ArrowUpRight size={13} className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="estaciones" className="scroll-mt-20 px-5 py-24 md:px-9 md:py-36">
          <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="relative min-h-[480px] overflow-hidden bg-[#D6C6AD]">
              <img src={journeyImage} alt="Viajero sosteniendo un cuaderno de colección junto a una ventana de aeropuerto" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#163A52]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-[#F5F0E7]">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em]">Estación piloto</span>
                <Compass size={28} strokeWidth={1.3} />
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D6513D]">03 / Próximas estaciones</p>
              <h2 className="mt-5 max-w-[620px] font-display text-[clamp(3rem,5.6vw,5.7rem)] leading-[0.88] tracking-[-0.065em]">El primer sello aparece donde empieza el viaje.</h2>
              <p className="mt-7 max-w-[560px] text-[17px] leading-relaxed text-[#163A52]/70">Estamos diseñando una activación para terminales, puntos culturales y rutas que inviten al viajero a detenerse un momento y llevarse una marca del Perú.</p>
              <div className="mt-10 grid gap-4 border-t border-[#163A52]/15 pt-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#163A52]/53">Para viajeros</p>
                  <p className="mt-2 font-display text-2xl leading-none">Un recuerdo que empieza antes de despegar.</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#163A52]/53">Para aliados</p>
                  <p className="mt-2 font-display text-2xl leading-none">Una experiencia cultural que hace memorable la espera.</p>
                </div>
              </div>
              <button onClick={() => jumpTo("registro")} className="mt-10 inline-flex w-fit items-center gap-2 border-b border-[#D6513D] pb-2 font-mono text-[11px] uppercase tracking-[0.13em] text-[#D6513D] transition-colors hover:text-[#163A52]">
                Quiero conocer la próxima estación <MoveRight size={15} />
              </button>
            </div>
          </div>
        </section>

        <section id="registro" className="paper-grid relative scroll-mt-20 overflow-hidden bg-[#D6513D] px-5 py-20 text-[#FDF8EF] md:px-9 md:py-28">
          <div className="absolute right-[-7rem] top-[-7rem] h-80 w-80 rounded-full border border-[#FDF8EF]/25" />
          <div className="absolute right-[-2rem] top-[-2rem] h-52 w-52 rounded-full border border-[#FDF8EF]/16" />
          <div className="relative mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[0.87fr_1.13fr] lg:gap-24">
            <div>
              <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F6D794]"><span className="h-px w-10 bg-[#F6D794]" />04 / Sé parte del origen</div>
              <h2 className="mt-7 font-display text-[clamp(3.5rem,6vw,6.4rem)] leading-[0.84] tracking-[-0.07em]">La ruta empieza contigo.</h2>
              <p className="mt-7 max-w-[410px] text-[17px] leading-relaxed text-[#FDF8EF]/80">Cuéntanos qué te interesa. Cuando la primera estación esté lista, serás de los primeros en saberlo.</p>
              <div className="mt-10 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.13em] text-[#FDF8EF]/70"><Sparkles size={15} /> Primera edición en preparación</div>
            </div>

            <form onSubmit={handleSubmit} className="bg-[#FDF8EF] p-6 text-[#163A52] shadow-[12px_12px_0_rgba(22,58,82,.17)] md:p-9">
              <div className="mb-7 flex items-center justify-between border-b border-[#163A52]/15 pb-4">
                <span className="font-display text-3xl tracking-[-0.05em]">Registro de interés</span>
                <Stamp size={22} strokeWidth={1.4} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block font-mono text-[10px] uppercase tracking-[0.13em] text-[#163A52]/65">Nombre
                  <input required name="name" className="mt-2 w-full border-b border-[#163A52]/23 bg-transparent px-0 py-3 font-sans text-[15px] outline-none transition-colors placeholder:text-[#163A52]/36 focus:border-[#D6513D]" placeholder="Tu nombre" />
                </label>
                <label className="block font-mono text-[10px] uppercase tracking-[0.13em] text-[#163A52]/65">Correo
                  <input required type="email" name="email" className="mt-2 w-full border-b border-[#163A52]/23 bg-transparent px-0 py-3 font-sans text-[15px] outline-none transition-colors placeholder:text-[#163A52]/36 focus:border-[#D6513D]" placeholder="tu@email.com" />
                </label>
              </div>
              <label className="mt-6 block font-mono text-[10px] uppercase tracking-[0.13em] text-[#163A52]/65">Quiero seguir la ruta como
                <select required name="profile" defaultValue="" className="mt-2 w-full border-b border-[#163A52]/23 bg-transparent px-0 py-3 font-sans text-[15px] outline-none transition-colors focus:border-[#D6513D]">
                  <option value="" disabled>Elige una opción</option>
                  <option value="traveller">Viajero o viajera</option>
                  <option value="collector">Coleccionista</option>
                  <option value="partner">Posible aliado</option>
                </select>
              </label>
              <button type="submit" className="mt-9 flex w-full items-center justify-center gap-3 bg-[#163A52] px-5 py-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FDF8EF] transition-transform duration-200 hover:bg-[#0d293c] active:scale-[0.97]">Avisarme cuando empiece <ArrowUpRight size={15} /></button>
              <p className="mt-4 text-center font-mono text-[9px] leading-relaxed uppercase tracking-[0.09em] text-[#163A52]/50">Formulario demostrativo · No se almacenan datos en esta versión</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-[#163A52] px-5 py-10 text-[#F5F0E7] md:px-9">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-3">
            <img src={markImage} alt="" className="h-12 w-12 rounded-full bg-[#F5F0E7] p-1.5" />
            <div><p className="font-display text-2xl tracking-[-0.045em]">Peruvian Stamps</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[0.15em] text-[#F5F0E7]/52">El pasaporte del viajero eterno</p></div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F0E7]/65">
            <button className="hover:text-[#E5C47B]" onClick={() => toast("Canal en preparación", { description: "Pronto habilitaremos canales oficiales de contacto." })}>Contacto</button>
            <button className="hover:text-[#E5C47B]" onClick={() => toast("Información para aliados", { description: "Registra tu interés para conocer la propuesta de activación." })}>Para aliados</button>
            <span className="flex items-center gap-2"><MessageCircle size={13} /> Hecho para guardar el camino</span>
          </div>
        </div>
        <div className="mx-auto mt-8 flex max-w-[1440px] items-center justify-between border-t border-white/10 pt-5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F5F0E7]/38"><span>© 2026 Peruvian Stamps</span><span>PE / Archivo de expedición</span></div>
      </footer>
    </div>
  );
}
