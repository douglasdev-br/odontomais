import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, MessageCircle, ShieldCheck, Star, Stethoscope, X, MapPin, Instagram, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { 
  WHATSAPP_URL, 
  LOGO_URL, 
  HERO_IMAGE, 
  CLINIC_LOCATION, 
  GALLERY_RESULTS, 
  GALLERY_BEHIND_SCENES,
  CLINIC_NAME,
  INSTAGRAM_URL
} from './data';

// --- UI Components ---
const ButtonWhatsApp = ({ className = "", light = false }: { className?: string, light?: boolean }) => (
  <a 
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-3 font-medium py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl ${
      light 
        ? "bg-white text-premium-teal hover:bg-premium-stone shadow-black/5" 
        : "bg-premium-teal hover:bg-premium-dark text-white shadow-premium-teal/20"
    } ${className}`}
  >
    <MessageCircle className={`w-5 h-5 ${light ? "text-premium-teal" : "text-white"}`} />
    Agendar primeira consulta
  </a>
);

// --- Sections ---

export const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[90svh] flex flex-col items-center justify-start pt-16 pb-12 px-5 overflow-hidden bg-premium-sand">
      {/* Decorative Blob */}
      <div className="absolute top-[-10%] right-[-20%] w-[300px] h-[300px] bg-premium-teal/10 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-[250px] h-[250px] bg-premium-gold/10 rounded-full blur-[60px]"></div>

      <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center text-center mt-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-premium-stone text-xs font-semibold tracking-widest uppercase text-premium-teal">
            <Sparkles className="w-3.5 h-3.5" />
            Especialistas em você
          </div>

          <h1 className="text-[2.25rem] sm:text-5xl font-serif text-premium-dark leading-[1.1] tracking-tight">
            Devolvendo a você <br/>a <span className="italic text-premium-teal">confiança em sorrir.</span>
          </h1>
          
          <p className="text-premium-dark/70 text-[1.1rem] leading-relaxed max-w-sm mx-auto font-light">
            Tratamentos modernos e previsíveis. Conforto do início ao fim e total foco na sua saúde e estética.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center w-full mt-10"
        >
          <ButtonWhatsApp className="w-full sm:w-auto text-lg" />
          <p className="mt-4 text-[0.7rem] text-premium-dark/50 font-medium tracking-widest uppercase flex items-center justify-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-green"></span>
            </span>
            Resposta rápida • Sem compromisso
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        className="w-full w-full max-w-lg mx-auto relative mt-12 z-10"
      >
        <div className="relative rounded-[2rem] overflow-hidden p-2 bg-white/50 backdrop-blur-md shadow-2xl shadow-premium-teal/10 border border-white/60">
          <img 
            src={HERO_IMAGE} 
            alt="Fachada/Profissional do Odonto + Studio" 
            className="w-full h-auto aspect-[4/5] object-cover rounded-[1.5rem]"
            loading="lazy"
          />
        </div>
      </motion.div>
    </section>
  );
};

export const AboutSection = () => {
  return (
    <section className="py-24 px-5 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-premium-dark/10 to-transparent"></div>
      
      <div className="max-w-lg mx-auto flex flex-col space-y-10">
        <div className="space-y-6 text-center">
          <h2 className="text-sm font-bold tracking-widest uppercase text-premium-gold">O que é a {CLINIC_NAME}?</h2>
          <h3 className="text-3xl font-serif text-premium-dark leading-snug">
            Muito mais que uma clínica.<br/> Um estúdio de excelência.
          </h3>
          <p className="text-premium-dark/70 leading-relaxed text-[1.05rem] font-light max-w-md mx-auto">
            "Nosso propósito é claro: não apenas tratar dentes, mas recuperar autoestima, devolver a mastigação perfeita e oferecer uma odontologia transparente e humana. Cada paciente que entra no estúdio recebe um cuidado exclusivo, longe da pressa das clínicas convencionais."
          </p>
        </div>
        
        <div className="grid grid-cols-1 gap-4 mt-4">
          {[
            "Atendimento humanizado e sem pressa",
            "Avaliação honesta e totalmente transparente",
            "Materiais e técnicas de alto padrão",
            "Ambiente projetado para seu relaxamento"
          ].map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="flex items-center gap-4 bg-premium-stone p-5 rounded-2xl"
            >
              <div className="bg-white p-2 rounded-full shadow-sm shrink-0">
                <CheckCircle2 className="w-5 h-5 text-premium-teal" />
              </div>
              <span className="text-premium-dark font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ResultsGallerySection = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section className="py-24 px-5 bg-premium-teal text-white relative overflow-hidden">
      {/* Texture / Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1/2 bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 max-w-lg mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-serif">Nossos Resultados</h2>
          <p className="text-white/70 text-[1.05rem] font-light font-sans max-w-sm mx-auto">
            Os sorrisos e transformações reais de quem confiou na nossa equipe.
          </p>
        </div>
        
        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-2 gap-4">
          {GALLERY_RESULTS.map((src, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.1 }}
              key={idx} 
              onClick={() => setSelectedImg(src)}
              className={`cursor-pointer overflow-hidden bg-premium-dark shadow-2xl shadow-black/20 ${
                idx % 3 === 0 ? "col-span-2 aspect-[16/9] rounded-[2rem]" : "aspect-[4/5] rounded-[1.5rem]"
              }`}
            >
              <img src={src} alt="Resultado Tratamento" className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 opacity-90 hover:opacity-100" loading="lazy" />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-premium-dark/95 p-4 backdrop-blur-md"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-6 right-6 text-white/50 hover:text-white bg-white/10 rounded-full p-3 transition-colors" onClick={() => setSelectedImg(null)}>
              <X className="w-6 h-6" />
            </button>
            <motion.img 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImg} 
              alt="Resultado Expandido" 
              className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export const TrustSection = () => {
  const differentials = [
    { icon: <Star className="w-6 h-6 text-premium-teal" />, title: "Avaliação Honesta", desc: "Clareza absoluta sobre o que você precisa, sem promessas vazias." },
    { icon: <MessageCircle className="w-6 h-6 text-premium-teal" />, title: "Conexão Real", desc: "Você será ouvido e entendido desde o primeiro contato." },
    { icon: <ShieldCheck className="w-6 h-6 text-premium-teal" />, title: "Segurança Total", desc: "Protocolos rigorosos de higiene e biossegurança em todas consultas." },
    { icon: <Stethoscope className="w-6 h-6 text-premium-teal" />, title: "Excelência Clínica", desc: "Técnicas atualizadas para resultados naturais e duradouros." },
  ];

  return (
    <section className="py-24 px-5 bg-premium-sand">
      <div className="max-w-lg mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-sm font-bold tracking-widest uppercase text-premium-gold">Nossos Pilares</h2>
          <h3 className="text-3xl font-serif text-premium-dark leading-tight">Por que escolher o nosso formato de estúdio?</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {differentials.map((item, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="p-8 rounded-[2rem] bg-white shadow-xl shadow-premium-teal/5 flex flex-col space-y-4 group hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-premium-sand flex items-center justify-center border border-premium-stone group-hover:bg-premium-teal group-hover:text-white transition-colors duration-300">
                <div className="group-hover:brightness-0 group-hover:invert transition-all duration-300">
                  {item.icon}
                </div>
              </div>
              <h4 className="text-xl font-serif text-premium-dark">{item.title}</h4>
              <p className="text-premium-dark/60 font-light text-[0.95rem] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const IntermediateCta = () => {
  return (
    <section className="py-20 px-5 bg-premium-dark text-white text-center relative overflow-hidden">
       {/* Background gradient */}
       <div className="absolute inset-0 bg-gradient-to-br from-premium-teal/40 to-transparent opacity-50"></div>

      <div className="relative z-10 max-w-lg mx-auto space-y-8 flex flex-col items-center">
        <h2 className="text-3xl font-serif leading-tight">Chega de adiar o cuidado com o seu sorriso.</h2>
        <p className="text-white/70 text-lg font-light max-w-sm">
          Mande uma mensagem agora. Nossa equipe está pronta para tirar todas as suas dúvidas antes mesmo de você agendar.
        </p>
        <ButtonWhatsApp light className="mt-4 w-full sm:w-auto" />
      </div>
    </section>
  );
};

export const HowItWorksSection = () => {
  const steps = [
    { num: "1", title: "Contato via WhatsApp", desc: "Clique no botão e fale com nosso atendimento acolhedor." },
    { num: "2", title: "Encaixe na Agenda", desc: "Encontramos rapidamente o melhor dia e horário para você." },
    { num: "3", title: "A Primeira Consulta", desc: "Uma avaliação minuciosa, transparente e sem julgamentos." }
  ];

  return (
    <section className="py-24 px-5 bg-white">
      <div className="max-w-lg mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-serif text-premium-dark">Como funciona?</h2>
          <p className="text-premium-dark/60 font-light text-lg">Três passos simples para iniciar sua transformação.</p>
        </div>

        <div className="space-y-8 relative pl-4">
          {/* Elegant vertical line */}
          <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-premium-gold/50 via-premium-gold/20 to-transparent"></div>
          
          {steps.map((step, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              key={idx} 
              className="flex items-start gap-6 relative z-10"
            >
              <div className="w-9 h-9 shrink-0 bg-premium-sand text-premium-teal font-serif text-lg flex items-center justify-center rounded-full border border-premium-gold/30 shadow-sm mt-1">
                {step.num}
              </div>
              <div className="pt-1 bg-white p-6 rounded-2xl shadow-xl shadow-premium-teal/5 flex-1 border border-premium-stone">
                <h3 className="text-lg font-bold text-premium-dark mb-2">{step.title}</h3>
                <p className="text-premium-dark/60 font-light text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const BehindScenesSection = () => {
  return (
    <section className="py-24 px-0 bg-premium-stone overflow-hidden">
      <div className="max-w-lg mx-auto px-5 mb-12 text-center space-y-4">
        <h2 className="text-3xl font-serif text-premium-dark">Nosso Espaço</h2>
        <p className="text-premium-dark/60 font-light text-lg max-w-xs mx-auto">
          Um ambiente projetado para sua extrema tranquilidade.
        </p>
      </div>

      <div className="flex overflow-x-auto gap-5 px-5 pb-10 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {GALLERY_BEHIND_SCENES.map((src, idx) => (
          <motion.div 
            whileHover={{ scale: 1.02 }}
            key={idx} 
            className="shrink-0 w-[75vw] sm:w-[300px] aspect-[4/5] snap-center rounded-[2rem] overflow-hidden bg-premium-sand shadow-xl shadow-premium-dark/5"
          >
            <img src={src} alt="Bastidores do Estúdio" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        ))}
        {/* Fill to allow full scrolling */}
        <div className="shrink-0 w-4"></div>
      </div>
    </section>
  );
};

export const FinalCtaSection = () => {
  return (
    <section className="py-32 px-5 bg-white text-center relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-1 bg-gradient-to-r from-transparent via-premium-teal/20 to-transparent"></div>
      
      <div className="max-w-lg mx-auto space-y-10 flex flex-col items-center relative z-10">
        <h2 className="text-[2.5rem] font-serif text-premium-dark leading-[1.1]">
          Sua saúde e seu visual<br/> merecem atenção <span className="text-premium-teal italic">hoje.</span>
        </h2>
        <p className="text-premium-dark/60 font-light text-lg max-w-sm">
          Dê o primeiro passo para o seu novo sorriso agendando a sua primeira consulta sem compromisso.
        </p>
        <ButtonWhatsApp className="w-full sm:w-auto mt-4" />
      </div>
    </section>
  );
};

export const MainFooter = () => {
  return (
    <footer className="py-16 px-5 bg-premium-dark text-white/50 border-t border-white/10">
      <div className="max-w-lg mx-auto flex flex-col items-center text-center space-y-8">
        <div className="space-y-4">
          <p className="flex items-center justify-center gap-2 font-light tracking-wide text-sm">
            <MapPin className="w-4 h-4 opacity-70" />
            {CLINIC_LOCATION}
          </p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 hover:text-white transition-colors tracking-wide text-sm">
            <Instagram className="w-4 h-4" />
            @odontomaisstudio
          </a>
        </div>
        
        <p className="text-[0.7rem] pt-8 border-t border-white/10 w-full uppercase tracking-widest">
          © {new Date().getFullYear()} {CLINIC_NAME}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export const FloatingWhatsApp = () => {
  return (
    <a 
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-95 transition-transform"
      aria-label="Falar no WhatsApp"
    >
      <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-30"></div>
      <MessageCircle className="w-7 h-7 fill-white relative z-10" />
    </a>
  );
};
