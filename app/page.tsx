import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Lock,
  Star,
  BookOpen,
  MessageCircle,
  Users,
} from "lucide-react";

const LandingPage = () => {
  const hotmartUrl = "https://pay.hotmart.com/W104937149X";

  return (
    <div className="bg-[#FAFAFA] text-slate-900 font-sans selection:bg-blue-100">
      {/* HERO SECTION */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-[#E0E7FF] via-[#F3E8FF] to-[#FFFFFF] overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 space-y-6">
            <h1 className="text-6xl md:text-8xl font-black text-[#2D3748] leading-[0.9] tracking-tighter">
              DESDE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4A90E2] to-[#9F7AEA]">
                CERO
              </span>
            </h1>
            <p className="text-xl text-[#4A5568] max-w-lg leading-relaxed font-medium italic">
              "Dios transforma en luz lo que hoy te duele"
            </p>
            <a 
              href={hotmartUrl}
              target="_blank"
              className="inline-block bg-[#4A90E2] hover:bg-[#357ABD] text-white px-12 py-5 rounded-2xl font-bold text-xl shadow-2xl transition-all active:scale-95"
            >
              Descargar mi Manual
            </a>
          </div>

          <div className="md:w-2/5 mt-12 md:mt-0 shadow-[0_20px_50px_rgba(159,122,234,0.3)] rounded-2xl">
            <Image
              src="/mockup-desde-cero.png"
              alt="Portada"
              width={600}
              height={600}
              className="rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF / TRUST BARS */}
      <section className="bg-white border-y border-slate-100 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center opacity-70 italic font-medium text-slate-500">
          <span>+30 Días de Guía</span>
          <span>Basado en Neurobiología</span>
          <span>Enfoque Espiritual</span>
          <span>Ejercicios Prácticos</span>
        </div>
      </section>

      {/* QUÉ INCLUYE TU EBOOK */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#2D3748] mb-4 italic">
              ¿Qué incluye tu ecosistema de sanación?
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Un recorrido estructurado para que no tengas que adivinar cómo sentirte mejor.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 border border-slate-100 rounded-3xl hover:shadow-lg transition-shadow">
              <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Guía de 30 días</h3>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                Un plan diario con objetivos psicológicos específicos para estabilizar tu sistema nervioso y recuperar el control.
              </p>
            </div>
            <div className="p-8 border border-slate-100 rounded-3xl hover:shadow-lg transition-shadow">
              <div className="bg-purple-50 w-12 h-12 rounded-2xl flex items-center justify-center text-purple-600 mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Protocolo de Emergencia</h3>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                Acciones concretas para las primeras 72 horas y herramientas para vencer los impulsos de escribirle.
              </p>
            </div>
            <div className="p-8 border border-slate-100 rounded-3xl hover:shadow-lg transition-shadow">
              <div className="bg-amber-50 w-12 h-12 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Reconstrucción de Identidad</h3>
              <p className="text-slate-600 text-sm leading-relaxed italic">
                Ejercicios profundos para recordar quién eras antes de la relación y quién quieres ser ahora.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EL PROBLEMA Y LA SOLUCIÓN */}
      <section className="py-24 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-slate-800 italic underline decoration-blue-500 underline-offset-8">
              "No estás loco, es biología"
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              Cuando pierdes a alguien con quien generaste apego, se activan los
              mismos circuitos de la abstinencia química. Tu
              cuerpo interpreta el abandono como una amenaza real.
            </p>
            <ul className="space-y-4">
              {[
                { t: "Shock emocional e insomnio", s: "416, 436" },
                { t: "Pensamientos obsesivos y repetitivos", s: "428, 1113" },
                { t: "Sensación de vacío e identidad perdida", s: "506, 1040" },
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 font-medium text-slate-700"
                >
                  <CheckCircle2 className="text-blue-500 shrink-0" size={24} />
                  <span>{item.t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-blue-600 p-10 rounded-3xl text-white shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">
              Lo que este manual hará por ti:
            </h3>
            <div className="space-y-6">
              <p className="opacity-90 leading-relaxed italic border-l-4 border-blue-300 pl-4">
                "Este manual no busca que te sientas mejor hoy. Busca que no te
                autodestruyas mientras atraviesas el impacto."
              </p>
              <div className="flex flex-col gap-4">
                <div className="bg-blue-500/30 p-4 rounded-xl border border-blue-400/20">
                  <p className="font-semibold">
                    Fase de Estabilización (Días 1-7)
                  </p>
                  <p className="text-sm opacity-80 italic text-white/70 font-light leading-relaxed">
                    Calma tu cuerpo antes de intentar entender la mente.
                  </p>
                </div>
                <div className="bg-blue-500/30 p-4 rounded-xl border border-blue-400/20">
                  <p className="font-semibold">
                    Reconstrucción de Identidad (Días 16-23)
                  </p>
                  <p className="text-sm opacity-80 italic text-white/70 font-light leading-relaxed">
                    Vuelve a existir plenamente sin depender de otra persona.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-[#2D3748] mb-4 italic uppercase tracking-tighter">
              Personas que empezaron desde cero
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl italic text-slate-600">
              <MessageCircle className="text-blue-500 mb-4" size={24} />
              <p className="mb-6">
                "Pensé que nunca dejaría de revisar su perfil. La regla de los 30 minutos me salvó de cometer errores de los que me habría arrepentido."
              </p>
              <span className="font-bold text-slate-900">— María R.</span>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl italic text-slate-600">
              <MessageCircle className="text-blue-500 mb-4" size={24} />
              <p className="mb-6">
                "Ver mi ruptura como un proceso biológico y no como un fracaso personal me dio la paz que necesitaba para dormir después de semanas."
              </p>
              <span className="font-bold text-slate-900">— Carlos M.</span>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl italic text-slate-600">
              <MessageCircle className="text-blue-500 mb-4" size={24} />
              <p className="mb-6">
                "El capítulo sobre la negociación con Dios me ayudó a sanar mi fe. Entendí que mi valor no dependía de quien decidió irse."
              </p>
              <span className="font-bold text-slate-900">— Elena V.</span>
            </div>
          </div>
        </div>
      </section>

      {/* LOS REGALOS (BONUS) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold mb-4 italic">
              El Sistema Completo de Sanación
            </h2>
            <p className="text-slate-500">
              Más que un libro, un plan de acción real.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
              <Image
                src="/mockup-desde-cero.png"
                alt="Manual"
                width={180}
                height={220}
                className="mb-6 rounded shadow-md"
              />
              <h3 className="text-xl font-bold mb-2 uppercase tracking-tighter italic">
                Manual "Desde Cero"
              </h3>
              <p className="text-sm text-slate-500 mb-6 font-medium italic">
                Protocolo paso a paso para los 30 días de duelo.
              </p>
              <span className="mt-auto font-black text-blue-600 text-lg">
                VALORADO EN $47
              </span>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center scale-105 border-blue-200 ring-2 ring-blue-500 ring-opacity-20 relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-blue-600 text-white text-[10px] px-2 py-1 rounded-full font-bold uppercase tracking-widest">
                Incluido
              </div>
              <Zap className="text-blue-600 mb-6" size={48} />
              <h3 className="text-xl font-bold mb-2 uppercase tracking-tighter italic">
                Workbook Práctico
              </h3>
              <p className="text-sm text-slate-500 mb-6 font-medium italic">
                No analices, solo descarga. Cuaderno de ejercicios emocionales diarios.
              </p>
              <span className="mt-auto font-black text-blue-600 text-lg">
                VALORADO EN $27
              </span>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
              <Star
                className="text-amber-500 mb-6"
                size={48}
                fill="currentColor"
              />
              <h3 className="text-xl font-bold mb-2 uppercase tracking-tighter italic">
                Bonus: 30 Días para Volver a Ti
              </h3>
              <p className="text-sm text-slate-500 mb-6 font-medium italic">
                Ejercicios para estabilizar tu sistema nervioso y objetivos psicológicos diarios.
              </p>
              <span className="mt-auto font-black text-blue-600 text-lg">
                VALORADO EN $19
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 text-center px-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="space-y-4">
            <p className="text-blue-600 font-bold uppercase tracking-[0.2em] text-sm italic">
              Tu nueva historia comienza hoy
            </p>
            <h2 className="text-5xl font-black">
              Llevate el Manual y los 2 Bonus hoy.
            </h2>
          </div>
          <div className="bg-slate-50 p-10 rounded-[40px] border-2 border-dashed border-slate-200 max-w-lg mx-auto">
            <p className="text-slate-400 line-through text-2xl font-bold mb-2 italic tracking-widest">
              $93.00 USD
            </p>
            <p className="text-7xl font-black text-slate-900 mb-6 leading-none">
              $17
            </p>
            <a 
              href={hotmartUrl}
              target="_blank"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-2xl font-black text-2xl shadow-2xl shadow-blue-300 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              SI, QUIERO SANAR AHORA
              <ArrowRight size={24} />
            </a>
            <div className="mt-6 flex items-center justify-center gap-6 opacity-60 text-xs font-bold uppercase tracking-wider text-slate-500">
              <span className="flex items-center gap-1">
                <Lock size={12} /> Acceso Inmediato
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck size={12} /> Garantía 7 Días
              </span>
            </div>
          </div>
          <p className="text-slate-400 font-medium italic">
            "Un adiós puede romper un capítulo, pero nunca el poder de escribir
            tu final."
          </p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;