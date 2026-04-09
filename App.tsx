
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  CheckCircle2, 
  BookOpen, 
  Map, 
  Users, 
  Star, 
  Globe, 
  ArrowRight,
  Plus,
  Minus,
  Search,
  Lock,
  Sparkles,
  ShieldCheck,
  Clock,
  ChevronDown
} from 'lucide-react';

// --- Helper Components ---

const SectionTitle: React.FC<{ 
  title: string; 
  subtitle?: string; 
  light?: boolean;
  centered?: boolean;
}> = ({ title, subtitle, light = true, centered = true }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className={`text-2xl md:text-5xl font-extrabold mb-6 drop-shadow-md ${light ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg md:text-xl max-w-3xl mx-auto font-serif-elegant italic leading-relaxed ${light ? 'text-blue-50' : 'text-slate-800'}`}>
        {subtitle}
      </p>
    )}
    <div className={`h-1 w-20 bg-gold mt-6 shadow-sm ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

const CTAButton: React.FC<{ 
  text: string; 
  className?: string; 
  onClick?: () => void;
  showIcon?: boolean;
  variant?: 'primary' | 'secondary';
}> = ({ text, className, onClick, showIcon = true, variant = 'primary' }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const mouseX = useSpring(x, springConfig);
  const mouseY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    // Magnetic strength
    const strength = 0.2;
    x.set(distanceX * strength);
    y.set(distanceY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      style={{ x: mouseX, y: mouseY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`
        relative overflow-hidden px-6 py-3 rounded-xl font-bold uppercase tracking-[0.15em] text-sm
        transition-all duration-300 flex items-center justify-center gap-2 group shadow-xl
        ${variant === 'primary' 
          ? 'bg-gradient-to-br from-gold via-[#d4af37] to-[#b8860b] text-white shadow-gold/30' 
          : 'bg-white/5 backdrop-blur-md border border-white/10 text-white hover:bg-white/10 shadow-black/20'}
        ${className}
      `}
    >
      {/* Border Beam Effect */}
      {variant === 'primary' && (
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_300deg,rgba(255,255,255,0.8)_360deg)] opacity-40"
          />
        </div>
      )}

      {/* Shine effect */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none"></div>
      
      {/* Glow effect for primary */}
      {variant === 'primary' && (
        <div className="absolute -inset-2 bg-gold/40 blur-3xl opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
      )}

      <span className="relative z-10 flex items-center gap-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
        {text}
        {showIcon && (
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        )}
      </span>
      
      {/* Inner border glow */}
      <div className="absolute inset-0 border border-white/20 rounded-2xl pointer-events-none"></div>
    </motion.button>
  );
};

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden transition-all duration-300 hover:border-gold/30">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left p-4 focus:outline-none group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-300"></div>
        <span className="relative z-10 font-bold text-white text-base group-hover:text-gold transition-colors pr-8">{question}</span>
        <div className={`relative z-10 p-2 rounded-full bg-white/5 transition-all duration-300 group-hover:bg-gold group-hover:text-deep-blue ${isOpen ? 'rotate-180 bg-gold text-deep-blue' : ''}`}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </div>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="px-6 pb-6 text-blue-100 leading-relaxed text-base border-t border-white/5 pt-4">{answer}</p>
      </div>
    </div>
  );
};

// --- Main Application ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // URLs de Checkout Atualizadas (v2)
  const CHECKOUT_URL_BASIC = "https://ggcheckout.app/checkout/v2/dEozdER0grn1w75VG2Yw";
  const CHECKOUT_URL_BONUS = "https://ggcheckout.app/checkout/v2/BqbVU7AdKxNCI7l5iylL";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToOffer = () => {
    document.getElementById('oferta')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCheckout = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-deep-blue selection:bg-gold selection:text-white">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[100] pointer-events-none">
        <motion.div 
          className="h-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.8)]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sticky Header */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-deep-blue/95 backdrop-blur-md shadow-2xl py-3 border-b border-white/5' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="text-gold w-8 h-8 drop-shadow-md" />
            <span className="text-white font-bold text-xl tracking-tight hidden sm:inline drop-shadow-md uppercase">Geografia Bíblica</span>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToOffer}
            className="relative overflow-hidden text-white bg-gradient-to-r from-gold/20 to-gold/10 hover:from-gold/30 hover:to-gold/20 border border-gold/40 px-4 py-2 rounded-full transition-all text-[9px] font-bold uppercase tracking-[0.15em] shadow-xl shadow-gold/10 group"
          >
            <span className="relative z-10 flex items-center gap-2">
              Acessar Agora
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"></div>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.2)_0%,_transparent_70%)]"></div>
          </motion.button>
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-deep-blue">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-10 mix-blend-overlay"
            alt="Ancient Map Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-blue/80 via-deep-blue/90 to-deep-blue"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30 pointer-events-none"></div>
          
          {/* Animated Light Sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent -skew-x-12 animate-shimmer pointer-events-none"></div>
        </div>

        {/* Decorative Circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-white space-y-10"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-gold/10 border border-gold/30 text-gold text-[10px] md:text-xs font-black tracking-[0.2em] uppercase shadow-lg backdrop-blur-md">
                  <Sparkles className="w-3 h-3 md:w-4 md:h-4 fill-gold" />
                  Material Teológico de Alta Performance
                </div>
                <h1 className="text-4xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight drop-shadow-2xl">
                  A Bíblia em <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-yellow-200 to-gold italic font-serif-elegant">Alta Definição.</span>
                </h1>
              </div>

              <p className="text-lg md:text-2xl text-blue-100/90 font-serif-elegant leading-relaxed drop-shadow-lg max-w-2xl border-l-2 border-gold/30 pl-6 py-2">
                Não apenas leia sobre os lugares sagrados. <span className="text-white font-bold">Visualize-os.</span> O Guia Visual definitivo que transforma seu estudo bíblico em uma <span className="text-gold font-bold">experiência imersiva</span> e inesquecível.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: <Map className="text-gold w-5 h-5" />, title: "280+", sub: "Mapas e Fotos" },
                  { icon: <BookOpen className="text-gold w-5 h-5" />, title: "500+", sub: "Páginas de Conteúdo" },
                  { icon: <Users className="text-gold w-5 h-5" />, title: "100%", sub: "Digital e Vitalício" }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ y: -5, borderColor: "rgba(212,175,55,0.5)" }}
                    className="flex flex-col gap-1 bg-white/5 p-4 rounded-2xl border border-white/10 shadow-xl backdrop-blur-md group transition-colors"
                  >
                    <div className="mb-1">{item.icon}</div>
                    <span className="text-white font-black text-lg leading-none">{item.title}</span>
                    <span className="text-blue-200/60 text-[10px] font-bold uppercase tracking-wider">{item.sub}</span>
                  </motion.div>
                ))}
              </div>

              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <CTAButton 
                    text="Garantir Meu Acesso Agora" 
                    onClick={scrollToOffer} 
                    className="w-full sm:w-auto shadow-[0_20px_40px_rgba(212,175,55,0.3)]"
                  />
                  <div className="flex flex-col gap-2">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-deep-blue bg-slate-700 flex items-center justify-center overflow-hidden">
                          <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                      <div className="w-10 h-10 rounded-full border-2 border-deep-blue bg-gold flex items-center justify-center text-[10px] font-black text-deep-blue">
                        +2k
                      </div>
                    </div>
                    <div className="text-[10px] text-blue-200/60 font-bold uppercase tracking-widest">
                      Estudantes Ativos
                    </div>
                  </div>
                </div>

                {/* Trust Bar */}
                <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2 text-blue-200/40">
                    <ShieldCheck className="w-4 h-4 text-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Pagamento Seguro</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-200/40">
                    <Clock className="w-4 h-4 text-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Acesso Imediato</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-200/40">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Garantia 7 Dias</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="relative group perspective-1000"
            >
              <div className="absolute -inset-10 bg-gold/20 blur-[100px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
              
              {/* Main Book Mockup */}
              <div className="relative z-10 transform hover:rotate-0 transition-all duration-700 ease-out">
                <div className="bg-slate-900 rounded-[2.5rem] p-3 shadow-[0_50px_100px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden">
                  <div className="relative rounded-[2rem] overflow-hidden">
                    <img 
                      src="https://i.ibb.co/5gfBcwWG/Capa.png" 
                      alt="Geografia Bíblica - Capa do Guia" 
                      className="w-full h-auto max-h-[650px] object-contain transform group-hover:scale-105 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-blue/80 via-transparent to-transparent flex items-end p-10">
                       <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <div className="h-px w-8 bg-gold"></div>
                            <p className="text-gold font-black text-sm uppercase tracking-[0.3em]">Premium Edition</p>
                          </div>
                          <p className="text-white font-bold text-2xl md:text-3xl leading-tight drop-shadow-lg">A Experiência Visual <br/>Mais Completa do Brasil</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção: Prévia do Material */}
      <section className="py-24 bg-[#0a1529] relative overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="Dê uma olhada por dentro" 
            subtitle="Conheça a qualidade excepcional e o cuidado teológico de cada página deste guia."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { 
                url: "https://i.ibb.co/bnsv77L/Chat-GPT-Image-29-de-dez-de-2025-15-18-23.png", 
                title: "Conteúdo Rico e Detalhado",
                desc: "Mapas de alta fidelidade integrados à narrativa bíblica."
              },
              { 
                url: "https://i.ibb.co/Jwgv3Cyb/Chat-GPT-Image-29-de-dez-de-2025-15-16-03.png", 
                title: "Contexto Histórico Visual",
                desc: "Descrições precisas dos locais citados nas Escrituras."
              },
              { 
                url: "https://i.ibb.co/Qv3m2JzR/Chat-GPT-Image-29-de-dez-de-2025-15-10-59.png", 
                title: "Imersão Geográfica",
                desc: "Visualize as jornadas dos profetas e apóstolos como nunca antes."
              }
            ].map((img, i) => (
              <div key={i} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-gold/50 to-gold/0 rounded-[2.5rem] blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-deep-blue rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transform hover:scale-[1.02] transition-all duration-500">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-8 bg-gradient-to-t from-deep-blue via-deep-blue/90 to-transparent">
                    <h4 className="text-gold font-bold text-xl md:text-2xl mb-2">{img.title}</h4>
                    <p className="text-blue-50 text-sm md:text-base leading-relaxed">{img.desc}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-gold/90 text-deep-blue p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Search className="w-5 h-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <CTAButton text="Quero Ver Tudo Agora" onClick={scrollToOffer} className="px-6 py-3 text-sm" />
          </div>
        </div>
      </section>
      <section className="py-20 bg-deep-blue relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <SectionTitle 
            title="O Que Dizem Quem Já Usa" 
            subtitle="Junte-se a centenas de cristãos que transformaram seus estudos"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Pr. Ricardo Alves",
                role: "Pastor e Conferencista",
                text: "Minhas pregações ganharam outra vida. Agora consigo mostrar exatamente onde Jesus andou e contextualizar as passagens bíblicas com precisão geográfica.",
                stars: 5
              },
              {
                name: "Profª. Maria Clara",
                role: "Professora de EBD",
                text: "Meus alunos da escola dominical ficam encantados com os mapas e imagens. O material visual facilitou muito o ensino e prendeu a atenção das crianças e jovens.",
                stars: 5
              },
              {
                name: "Lucas Mendes",
                role: "Seminarista",
                text: "Material riquíssimo e muito bem organizado. A qualidade dos mapas e a profundidade das informações históricas me ajudam muito nos trabalhos do seminário.",
                stars: 5
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-[#0f2040] p-8 rounded-3xl border border-white/5 shadow-xl relative group hover:-translate-y-2 transition-transform duration-300">
                <div className="absolute top-6 right-8 text-gold/20 text-6xl font-serif font-black leading-none group-hover:text-gold/40 transition-colors">"</div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-blue-100 mb-6 italic relative z-10 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4 border-t border-white/10 pt-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center text-deep-blue font-bold text-lg shadow-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{testimonial.name}</h4>
                    <p className="text-gold/80 text-xs uppercase tracking-wider font-semibold">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <CTAButton text="Garantir Meu Acesso" onClick={scrollToOffer} className="px-6 py-3 text-sm" />
          </div>
        </div>
      </section>
      <section className="py-24 bg-deep-blue">
        <div className="container mx-auto px-6">
          <SectionTitle 
            title="Por que 90% dos cristãos têm dificuldade em visualizar as Escrituras?"
            subtitle="A falta de contexto geográfico torna a leitura cansativa e abstrata. Veja como mudar isso hoje."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Geografia Abstrata",
                desc: "Os nomes de cidades e montanhas parecem apenas palavras, dificultando a retenção da mensagem espiritual.",
                icon: <Globe className="w-12 h-12 text-gold mb-4 drop-shadow-sm" />
              },
              {
                title: "Noção de Distância",
                desc: "Quanto tempo levou a jornada do Êxodo? Sem mapas, perdemos a percepção do sacrifífio e da providência divina.",
                icon: <Map className="w-12 h-12 text-gold mb-4 drop-shadow-sm" />
              },
              {
                title: "Dificuldade no Ensino",
                desc: "Como explicar para sua igreja ou alunos algo que você mesmo tem dificuldade de visualizar mentalmente?",
                icon: <Users className="w-12 h-12 text-gold mb-4 drop-shadow-sm" />
              }
            ].map((item, i) => (
              <div key={i} className="bg-[#0a1529] p-8 rounded-[2rem] border border-white/10 shadow-xl hover:shadow-[0_25px_50px_rgba(212,175,55,0.15)] transition-all duration-300 transform hover:-translate-y-2 group">
                {item.icon}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 group-hover:text-gold transition-colors">{item.title}</h3>
                <p className="text-blue-50 text-base md:text-lg leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <CTAButton text="Resolver Isso Agora" onClick={scrollToOffer} className="px-6 py-3 text-sm" />
          </div>
        </div>
      </section>

      {/* 6. Seção Galeria */}
      <section className="py-24 bg-deep-blue">
        <div className="container mx-auto px-6">
          <SectionTitle title="Exploração Visual em Alta Definição" subtitle="Mais de 280 fotos e mapas que revelam a majestade dos locais bíblicos." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { label: "Muro das Lamentações", img: "https://i.ibb.co/h1RG3Kxv/MURO-DAS-LAMENTACOES.png" },
              { label: "Mar da Galileia", img: "https://i.ibb.co/KzzDW1wm/Mar-da-Galileia-imagem-por-Alexa.png" },
              { label: "Rio Jordão", img: "https://i.ibb.co/1fVzb7YR/rio-jordao-batismo.png" },
              { label: "Éfeso", img: "https://i.ibb.co/ymWn0ffR/05.png" },
              { label: "Cúpula da Rocha", img: "https://i.ibb.co/N6RTq724/16194633-a-cupula-da-rocha-jerus.jpg" },
              { label: "Monte Sinai", img: "https://i.ibb.co/XfmQFbzQ/Mt-Sinai-and-St-Catherines-Monas.png" },
              { label: "Ruínas de Petra", img: "https://i.ibb.co/wZ4H6SSD/8b15d68fdf5be7f945bef2de47d457a9.png" },
              { label: "Mar Morto", img: "https://i.ibb.co/k2kQyfw2/1efd8557d07c7f7a71fac7acb4a4a4b5.jpg" },
              { label: "Deserto da Judeia", img: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=600" }
            ].map((item, i) => (
              <div key={i} className="relative group overflow-hidden rounded-[2.5rem] h-80 border border-white/10 shadow-2xl">
                <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-blue via-deep-blue/20 to-transparent opacity-90 transition-opacity flex items-end p-8">
                  <div className="space-y-1 transform transition-transform duration-300 group-hover:translate-y-[-5px]">
                    <span className="block text-[10px] text-gold font-bold uppercase tracking-widest drop-shadow-md">Local Sagrado</span>
                    <span className="font-bold text-xl tracking-wide text-white drop-shadow-lg">{item.label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <CTAButton text="Explorar Guia Completo" onClick={scrollToOffer} className="px-6 py-3 text-sm" />
          </div>
        </div>
      </section>

      {/* 8. Para Quem É */}
      <section className="py-16 bg-deep-blue">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#122b52] to-[#0c1b33] p-8 md:p-10 rounded-3xl text-center shadow-xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gold shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-8 italic font-serif-elegant drop-shadow-md uppercase tracking-tight">Indispensável para quem busca profundidade:</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
              {[
                { icon: <Users className="w-6 h-6" />, label: "Pastores" },
                { icon: <BookOpen className="w-6 h-6" />, label: "Professores" },
                { icon: <Globe className="w-6 h-6" />, label: "Estudantes" },
                { icon: <CheckCircle2 className="w-6 h-6" />, label: "Leitores" }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 hover:border-gold/20 transition-all group">
                  <div className="text-gold group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">{item.icon}</div>
                  <span className="text-white font-semibold text-sm md:text-base">{item.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <CTAButton text="Começar Meus Estudos" onClick={scrollToOffer} className="px-6 py-3 text-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* 11. Seção de Oferta */}
      <section id="oferta" className="py-24 bg-deep-blue text-white relative">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-6xl font-extrabold mb-6 drop-shadow-xl">Comece Sua Jornada de Descoberta Agora</h2>
            <p className="text-blue-50 text-lg md:text-2xl max-w-3xl mx-auto italic font-serif-elegant">
              O investimento mais acessível para transformar seu ministério e vida devocional.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-3xl mx-auto items-stretch">
            {/* PLANO BÁSICO */}
            <div className="bg-[#0a1529] p-6 rounded-2xl border border-white/10 shadow-xl flex flex-col relative overflow-hidden hover:border-white/20 transition-colors">
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-1">Plano Básico</h3>
                <p className="text-blue-200 text-xs font-medium">O essencial para sua jornada</p>
              </div>
              
              <div className="mb-6">
                <span className="text-white/40 line-through text-sm block mb-1">De R$ 97,00</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white tracking-tighter">R$ 19,90</span>
                  <span className="text-blue-200 text-[10px] font-bold uppercase">Acesso Vitalício</span>
                </div>
              </div>

              <div className="space-y-2 mb-6 flex-grow">
                {[
                  "Guia Geografia Bíblica Completo",
                  "Todas as 280+ imagens em HD",
                  "Acesso imediato e vitalício",
                  "Suporte por e-mail"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="text-blue-400 w-4 h-4 shrink-0" />
                    <span className="text-white font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <CTAButton 
                text="Comprar Básico" 
                variant="secondary"
                onClick={() => handleCheckout(CHECKOUT_URL_BASIC)}
                className="w-full py-2 text-sm" 
              />
            </div>

            {/* PLANO PREMIUM + BÔNUS (DESTAQUE) */}
            <div className="bg-gradient-to-b from-[#0f2040] to-[#0a1529] p-6 rounded-2xl border-2 border-gold shadow-[0_0_30px_rgba(212,175,55,0.1)] flex flex-col relative transform lg:scale-105 z-10">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold text-deep-blue px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1 whitespace-nowrap">
                <Sparkles className="w-3 h-3" />
                Recomendado
              </div>

              <div className="mb-4">
                <h3 className="text-xl font-bold text-gold mb-1">Premium + Bônus</h3>
                <p className="text-gold/80 text-xs font-medium">A experiência completa</p>
              </div>
              
              <div className="mb-6">
                <span className="text-gold/40 line-through text-sm block mb-1">De R$ 197,00</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black text-gold drop-shadow-md tracking-tighter">R$ 27,90</span>
                  <span className="text-gold/80 text-[10px] font-bold uppercase">Acesso Vitalício</span>
                </div>
              </div>

              <div className="space-y-2 mb-6 flex-grow">
                <div className="font-black text-gold text-[10px] uppercase tracking-widest mb-2 border-b border-gold/20 pb-1">Tudo do Básico + 8 Materiais:</div>
                {[
                  "Atlas Bíblico de Alta Resolução",
                  "Cronologia Ilustrada dos Reis",
                  "Dicionário Geográfico Ilustrado",
                  "Reconstrução 3D de Cidades",
                  "Mapas Mentais das Jornadas",
                  "Materiais Extras Exclusivos",
                  "Guia de Pesos e Medidas",
                  "Guia de Estudo para Grupos"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="text-gold w-4 h-4 shrink-0" />
                    <span className="text-white font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <CTAButton 
                text="Garantir Premium" 
                onClick={() => handleCheckout(CHECKOUT_URL_BONUS)}
                className="w-full py-3 text-sm shadow-gold/20" 
              />
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 text-blue-200/60 text-sm font-bold uppercase tracking-widest">
              <Lock className="w-5 h-5 text-gold" />
              Pagamento 100% Seguro
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="py-24 bg-deep-blue relative">
        <div className="container mx-auto px-6 max-w-3xl">
          <SectionTitle title="Perguntas Frequentes" subtitle="Tire suas dúvidas e compre com segurança." />
          <div className="space-y-4">
            <FAQItem 
              question="Como recebo o acesso ao material?" 
              answer="O envio é automático e imediato! Assim que o pagamento for confirmado, você receberá um e-mail com o link exclusivo para baixar todos os mapas, guias e bônus." 
            />
            <FAQItem 
              question="Qual a diferença entre o Plano Básico e o Premium?" 
              answer="O Plano Básico inclui o Guia de Geografia Bíblica e as imagens em HD. O Plano Premium é a experiência completa: além de tudo do Básico, você leva 8 Super Bônus exclusivos, incluindo Atlas, Cronologias, Reconstruções 3D e muito mais." 
            />
            <FAQItem 
              question="O material é físico ou digital?" 
              answer="Todo o material é 100% digital (PDFs de alta resolução). Você pode acessar pelo celular, tablet ou computador, e também pode imprimir em casa ou na gráfica se preferir ter em mãos." 
            />
            <FAQItem 
              question="Tenho garantia se não gostar?" 
              answer="Com certeza! Oferecemos uma garantia incondicional de 7 dias. Se por qualquer motivo você achar que o material não é para você, devolvemos 100% do seu dinheiro. O risco é todo nosso." 
            />
            <FAQItem 
              question="Serve para quem está começando agora?" 
              answer="Perfeitamente! O material foi desenvolvido com uma didática visual que facilita o entendimento tanto para iniciantes quanto para teólogos experientes. É intuitivo e direto ao ponto." 
            />
          </div>
          <div className="mt-12 flex justify-center">
            <CTAButton text="Ainda Tenho Dúvidas? Fale Conosco" onClick={scrollToOffer} className="px-6 py-3 text-sm" />
          </div>
        </div>
      </section>

      {/* 14. CTA Final */}
      <section className="py-24 bg-deep-blue text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20 pointer-events-none"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <blockquote className="text-xl md:text-4xl font-serif-elegant italic mb-20 max-w-4xl mx-auto drop-shadow-lg leading-snug text-blue-100">
            "Conhecer o lugar onde Deus falou torna Sua voz muito mais <span className="text-gold">clara e próxima.</span>"
            <footer className="mt-8 text-gold font-bold text-lg md:text-xl drop-shadow-md tracking-widest uppercase">— Geografia Bíblica Premium</footer>
          </blockquote>
          
          <div className="mt-32 pt-12 border-t border-white/10 flex flex-col items-center gap-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full text-white/40 text-sm">
              <div className="flex items-center gap-3">
                <BookOpen className="text-gold w-8 h-8 drop-shadow-md" />
                <span className="font-bold text-white/60 text-lg uppercase tracking-tight">Geografia Bíblica Ilustrada</span>
              </div>
              
              <div className="flex flex-col items-center md:items-end gap-2">
                <p className="font-medium">&copy; 2024 Todos os direitos reservados. Projeto Teológico Digital.</p>
                <div className="flex gap-8 font-semibold uppercase text-[10px] tracking-widest">
                  <a href="#" className="hover:text-gold transition-colors">Termos de Uso</a>
                  <a href="#" className="hover:text-gold transition-colors">Políticas</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
