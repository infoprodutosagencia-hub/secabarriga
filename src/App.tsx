import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lightning, CheckCircle, ArrowRight, PlayCircle, 
  Clock, SmileySad, BatteryWarning, CalendarBlank, 
  ArrowCounterClockwise, ShieldCheck, LockKey, 
  Fire, Drop, BatteryCharging, DeviceMobile, 
  Bed, Dress, Star, Check
} from '@phosphor-icons/react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
  BarChart, Bar, Cell, PieChart, Pie
} from 'recharts';

// Components
import CustomCursor from './components/CustomCursor';
import ScrollProgressBar from './components/ScrollProgressBar';
import CountdownTimer from './components/CountdownTimer';
import PulseButton from './components/PulseButton';
import AnimatedCounter from './components/AnimatedCounter';
import GlassCard from './components/GlassCard';
import SectionBadge from './components/SectionBadge';
import AccordionItem from './components/AccordionItem';
import TimelineDay from './components/TimelineDay';
import BenefitCard from './components/BenefitCard';
import TestimonialCard from './components/TestimonialCard';

// Data for Charts
const weightLossData = [
  { day: 'Dia 1', kg: 0 },
  { day: 'Dia 2', kg: 0.8 },
  { day: 'Dia 3', kg: 1.5 },
  { day: 'Dia 4', kg: 2.1 },
  { day: 'Dia 5', kg: 2.8 },
  { day: 'Dia 6', kg: 3.4 },
  { day: 'Dia 7', kg: 4.2 },
];

const improvementsData = [
  { name: 'Autoestima', value: 81 },
  { name: 'Disposição', value: 72 },
  { name: 'Energia', value: 68 },
  { name: 'Sono', value: 54 },
];

const satisfactionData = [
  { name: 'Completaram', value: 94, fill: '#FF5C1A' },
  { name: 'Não Completaram', value: 6, fill: '#1C1C1C' },
];

export default function App() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const trackConversion = (source: string) => {
    console.log(`[Analytics] Conversion Clicked from: ${source}`);
    window.location.href = 'https://pay.kiwify.com.br/x8Q5z6k';
  };

  const faqs = [
    { q: "Funciona para quem nunca treinou?", a: "Sim! O método foi desenhado com adaptações para todos os níveis. Você pode começar no seu ritmo e ir evoluindo dia após dia." },
    { q: "Vou passar fome durante o detox?", a: "De forma alguma. O cardápio é focado em alimentos densos em nutrientes que promovem saciedade prolongada, acelerando o metabolismo sem restrições extremas." },
    { q: "Preciso de algum equipamento especial?", a: "Não. Todos os treinos de hitbox utilizam apenas o peso do seu próprio corpo. Você só precisa de um espaço pequeno na sua sala ou quarto." },
    { q: "Como acesso os treinos gravados?", a: "Assim que o pagamento for confirmado, você receberá um e-mail com seu login e senha para acessar nossa plataforma exclusiva, disponível no celular, tablet ou computador." },
    { q: "Em quanto tempo recebo o acesso?", a: "Pagamentos via Pix ou Cartão de Crédito liberam o acesso imediatamente. Boletos podem levar até 48h úteis para compensação." },
    { q: "Serve para quem tem mais de 50 anos?", a: "Com certeza. Temos milhares de alunas acima dos 50 anos que transformaram seus corpos e recuperaram a energia com nossos treinos adaptados." },
    { q: "E se eu não perder os 4kg?", a: "A perda de peso varia de metabolismo para metabolismo. Se você seguir o método 100% e não tiver resultados, nossa garantia de 7 dias cobre a devolução integral do seu investimento." },
    { q: "O que acontece após os 7 dias?", a: "Você terá acesso vitalício ao material! Pode repetir o ciclo de 7 dias quantas vezes quiser para continuar secando ou usar os treinos para manutenção." }
  ];

  return (
    <div className="relative min-h-screen bg-bg text-text font-dm overflow-x-hidden">
      <CustomCursor />
      <ScrollProgressBar />
      
      {/* Background Overlays */}
      <div className="grid-overlay" />
      <div className="grain-overlay" />

      {/* SECTION 0: Sticky Top Banner */}
      <div className="fixed top-0 left-0 right-0 h-10 bg-gradient-to-r from-orange to-orange-hot z-[100] flex items-center justify-center px-4 shadow-md">
        <div className="flex items-center gap-3 text-white font-syne font-bold text-xs md:text-[13px] tracking-wide">
          <Lightning weight="fill" className="text-lime animate-pulse" />
          <span className="hidden md:inline">OFERTA ESPECIAL: Apenas R$ 29,00 — Encerra em:</span>
          <span className="md:hidden">OFERTA: R$ 29,00 — Encerra em:</span>
          <CountdownTimer initialMinutes={47} />
        </div>
      </div>

      {/* SECTION 1: Hero */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
        {/* Radial Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-green/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

        <div className="container-custom relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Left Content */}
          <div className="flex flex-col items-center pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-lime/25 bg-lime/5 text-lime font-syne font-bold text-[11px] uppercase tracking-[2px] mb-8"
            >
              <Lightning weight="fill" />
              MÉTODO COMPROVADO — MAIS DE 12.000 AÇÕES
            </motion.div>

            <motion.h1 
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0 0 0 0)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-bebas text-[72px] sm:text-[96px] lg:text-[110px] leading-[0.85] text-white mb-6"
            >
              DETOX SECA <br />
              <span className="text-gradient-orange drop-shadow-[0_0_15px_rgba(255,92,26,0.5)]">BARRIGA</span> EM <br />
              <span className="text-gradient-orange drop-shadow-[0_0_15px_rgba(255,92,26,0.5)]">
                <AnimatedCounter to={7} duration={1.5} />
              </span> DIAS
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-muted text-lg md:text-[20px] font-light leading-relaxed max-w-2xl mx-auto mb-8"
            >
              Acelere seu metabolismo, elimine toxinas e reduza medidas com treinos de hitbox gravados — treine quando e onde quiser, sem passar fome.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex items-center justify-center gap-4 mb-10"
            >
              <div className="flex -space-x-3">
                <img src="https://picsum.photos/seed/woman1/100/100" alt="Aluna" className="w-10 h-10 rounded-full border-2 border-bg object-cover" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/woman2/100/100" alt="Aluna" className="w-10 h-10 rounded-full border-2 border-bg object-cover" referrerPolicy="no-referrer" />
                <img src="https://picsum.photos/seed/woman3/100/100" alt="Aluna" className="w-10 h-10 rounded-full border-2 border-bg object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col items-start">
                <div className="flex text-gold text-sm">
                  <Star weight="fill" /><Star weight="fill" /><Star weight="fill" /><Star weight="fill" /><Star weight="fill" />
                </div>
                <span className="text-xs text-muted font-syne font-semibold mt-0.5">12.847 pessoas já transformaram seu corpo</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="w-full sm:w-auto"
            >
              <PulseButton onClick={() => trackConversion('Hero')} className="w-full sm:w-auto text-sm sm:text-[15px] py-4 sm:py-0 px-8">
                QUERO COMEÇAR MEU DESAFIO AGORA <ArrowRight weight="bold" />
              </PulseButton>
              <p className="text-center text-xs text-muted mt-3 flex items-center justify-center gap-1.5">
                <LockKey weight="fill" /> Pagamento 100% seguro — Acesso imediato
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Problem */}
      <section className="bg-surface relative z-20 border-y border-border">
        <div className="container-custom">
          <div className="text-center mb-16">
            <SectionBadge color="orange" className="mb-6">A DOR</SectionBadge>
            <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight">
              Você se identifica com isso?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: <SmileySad weight="fill" />, title: "Olha no espelho", desc: "E não gosta do que vê, sentindo as roupas cada vez mais apertadas." },
              { icon: <Clock weight="fill" />, title: "Começa e desiste", desc: "Tenta dietas malucas mas desiste na primeira semana por passar fome." },
              { icon: <Drop weight="fill" />, title: "Barriga inchada", desc: "Sensação de inchaço constante que não some com nada que você faça." },
              { icon: <BatteryWarning weight="fill" />, title: "Falta de energia", desc: "Cansaço extremo no dia a dia, sem disposição para brincar com os filhos." },
              { icon: <CalendarBlank weight="fill" />, title: "Sem tempo", desc: "Não tem horário fixo para treinar e não consegue ir à academia." },
              { icon: <ArrowCounterClockwise weight="bold" />, title: "Efeito sanfona", desc: "Tentou de tudo, emagreceu um pouco, mas engordou tudo de novo." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group bg-bg p-8 rounded-2xl border border-transparent hover:border-surface-2 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-12 h-12 rounded-full bg-surface-2 flex items-center justify-center text-orange mb-6 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-syne font-bold text-xl text-white mb-3">{item.title}</h3>
                <p className="text-muted font-dm text-[15px] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 relative flex items-center justify-center">
            <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-30" />
            <span className="relative bg-surface px-6 text-muted italic font-dm text-lg">
              A solução existe. E cabe na sua rotina.
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 3: Solution */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-surface/50" />
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionBadge color="lime" className="mb-6">A SOLUÇÃO</SectionBadge>
              <h2 className="text-[40px] md:text-[52px] font-syne font-extrabold text-white leading-tight mb-6">
                O método que vai mudar seu corpo em 7 dias
              </h2>
              <p className="text-muted text-lg md:text-[19px] font-light leading-relaxed mb-8">
                Esqueça dietas restritivas e horas na esteira. O <strong className="text-white font-normal">Desafio Detox Seca Barriga</strong> combina a ciência da <span className="text-lime">desintoxicação alimentar</span> com a alta intensidade do <span className="text-lime">Hitbox</span> para transformar seu corpo em uma máquina de queimar gordura.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  "7 Treinos de Hitbox Gravados (1 por dia)",
                  "Guia Alimentar Detox Completo (7 dias)",
                  "Lista de Compras Semanal",
                  "Cardápio Anti-Inchaço",
                  "Suporte em Grupo VIP"
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-lime/20 flex items-center justify-center text-lime flex-shrink-0">
                      <Check weight="bold" size={14} />
                    </div>
                    <span className="text-white font-dm text-[17px]">{item}</span>
                  </motion.div>
                ))}
              </div>

              <PulseButton onClick={() => trackConversion('Solution')}>QUERO ACESSAR O MÉTODO COMPLETO</PulseButton>
            </div>

            <div className="lg:col-span-5 relative h-[500px] flex items-center justify-center perspective-1000">
              <motion.div 
                initial={{ rotateY: 15, rotateX: 5, opacity: 0 }}
                whileInView={{ rotateY: -15, rotateX: 5, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative w-[300px] h-[400px] transform-style-3d"
              >
                {/* Book Mockup */}
                <div className="absolute inset-0 bg-gradient-to-br from-surface-2 to-bg rounded-r-2xl shadow-2xl border border-white/10 overflow-hidden transform translate-z-10">
                  <div className="absolute top-0 left-0 bottom-0 w-4 bg-gradient-to-r from-black/60 to-transparent" />
                  <div className="p-8 h-full flex flex-col justify-center items-center text-center">
                    <h3 className="font-bebas text-5xl text-white mb-2 leading-none">GUIA<br/><span className="text-lime">DETOX</span></h3>
                    <p className="text-muted text-xs uppercase tracking-widest">7 Dias Seca Barriga</p>
                  </div>
                </div>
                {/* Logo overlapping */}
                <div className="absolute -right-12 -bottom-12 w-[200px] h-[200px] bg-surface rounded-[30px] border-[6px] border-surface-2 shadow-2xl overflow-hidden transform translate-z-20 flex items-center justify-center">
                  <img src="https://i.postimg.cc/CFGTWPhs/Whats-App-Image-2026-03-06-at-16-23-30.jpg" alt="Logo Detox" className="w-full h-full object-cover" loading="lazy" referrerPolicy="no-referrer" />
                </div>
                
                <div className="absolute -top-6 -right-6 glass px-4 py-2 rounded-full border-l-2 border-l-lime z-30 shadow-xl flex items-center gap-2 transform translate-z-30">
                  <Lightning weight="fill" className="text-lime" />
                  <span className="font-syne font-bold text-xs text-white uppercase tracking-wider">Acesso Imediato</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Roadmap */}
      <section className="relative border-t border-border">
        <div className="container-custom">
          <div className="text-center mb-20">
            <SectionBadge color="orange" className="mb-6">O PASSO A PASSO</SectionBadge>
            <h2 className="text-[40px] md:text-[52px] font-syne font-extrabold text-white leading-tight">
              Sua transformação dia a dia
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <TimelineDay 
              day={1} 
              title="Ativação Metabólica" 
              description="Iniciamos com um choque no metabolismo. O treino de hitbox de 15 min foca em grandes grupos musculares, enquanto o cardápio inicia a limpeza hepática."
              result="-0.8kg a -1.2kg"
              icon={<Fire weight="fill" size={24} />}
              align="left"
            />
            <TimelineDay 
              day={2} 
              title="Drenagem Natural" 
              description="Foco total em eliminar líquidos retidos. O treino foca no core e abdômen, e a alimentação inclui chás diuréticos específicos."
              result="Fim do inchaço abdominal"
              icon={<Drop weight="fill" size={24} />}
              align="right"
            />
            <TimelineDay 
              day={3} 
              title="Queima Acelerada" 
              description="Seu corpo entra em estado de cetose leve. O treino HIIT eleva a frequência cardíaca ao máximo para queimar gordura até dormindo."
              result="Roupas mais folgadas"
              icon={<Lightning weight="fill" size={24} />}
              align="left"
            />
            <TimelineDay 
              day={7} 
              title="O Novo Você" 
              description="O último dia consolida os resultados. Treino full-body intenso e alimentação focada em saciedade para manter os resultados."
              result="Até -4kg e -5cm de cintura"
              icon={<Star weight="fill" size={24} />}
              align="right"
            />

            <div className="text-center mt-16">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-lime/10 border border-lime/30 text-lime font-syne font-bold text-sm md:text-base shadow-[0_0_30px_rgba(200,255,0,0.15)]"
              >
                <CheckCircle weight="fill" size={20} />
                Ao final do Dia 7: até -4kg, -5cm de cintura, +energia
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Charts & Data */}
      <section className="bg-surface relative z-20 border-y border-border">
        <div className="container-custom">
          <div className="text-center mb-16">
            <SectionBadge color="lime" className="mb-6">CIÊNCIA E RESULTADOS</SectionBadge>
            <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight">
              Os números não mentem
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Chart 1 */}
            <GlassCard className="h-[350px] flex flex-col">
              <h3 className="font-syne font-bold text-lg text-white mb-6">Perda de peso média por dia</h3>
              <div className="flex-grow w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weightLossData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorKg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FF5C1A" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#FF5C1A" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                    <XAxis dataKey="day" stroke="#777777" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#777777" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}kg`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      itemStyle={{ color: '#FF5C1A', fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="kg" stroke="#FF5C1A" strokeWidth={3} fillOpacity={1} fill="url(#colorKg)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Chart 2 */}
            <GlassCard className="h-[350px] flex flex-col">
              <h3 className="font-syne font-bold text-lg text-white mb-6">Melhoras reportadas</h3>
              <div className="flex-grow w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={improvementsData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" stroke="#777777" fontSize={12} tickLine={false} axisLine={false} width={80} />
                    <Tooltip 
                      cursor={{fill: 'rgba(255,255,255,0.02)'}}
                      contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      formatter={(value) => [`+${value}%`, 'Melhora']}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                      {improvementsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#FF5C1A' : '#C8FF00'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            {/* Chart 3 */}
            <GlassCard className="h-[350px] flex flex-col items-center justify-center relative">
              <h3 className="font-syne font-bold text-lg text-white absolute top-6 left-6">Taxa de conclusão</h3>
              <div className="w-full h-[200px] mt-8">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={satisfactionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {satisfactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      formatter={(value) => [`${value}%`, '']}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-4 text-center">
                <div className="font-bebas text-4xl text-white">94%</div>
                <div className="text-[10px] text-muted uppercase tracking-widest">Sucesso</div>
              </div>
            </GlassCard>
          </div>

          {/* Big Numbers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { num: 12847, suffix: "+", label: "Participantes" },
              { num: 94, suffix: "%", label: "Taxa de conclusão" },
              { num: 4.2, suffix: "kg", decimals: 1, label: "Média de perda" },
              { num: 4.9, suffix: "★", decimals: 1, label: "Avaliação média" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-bebas text-4xl md:text-6xl text-orange mb-1">
                  <AnimatedCounter to={stat.num} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <div className="font-syne font-bold text-xs md:text-sm text-muted uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Benefits */}
      <section className="relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <SectionBadge color="gold" className="mb-6">VANTAGENS</SectionBadge>
            <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight">
              Tudo o que você vai conquistar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard 
              title="Queima até 340 cal/treino" 
              description="O Hitbox é o cardio mais eficiente por minuto. Queime gordura de forma acelerada com treinos curtos e intensos."
              icon={<Fire weight="fill" size={24} />}
              color="orange"
              delay={0.1}
            />
            <BenefitCard 
              title="Desintoxicação profunda" 
              description="Elimine retenção de líquidos e o inchaço abdominal nas primeiras 48 horas com nosso protocolo alimentar."
              icon={<Drop weight="fill" size={24} />}
              color="lime"
              delay={0.2}
            />
            <BenefitCard 
              title="Energia triplicada" 
              description="Um protocolo alimentar que reaviva seu metabolismo, acabando com o cansaço no meio da tarde."
              icon={<BatteryCharging weight="fill" size={24} />}
              color="green"
              delay={0.3}
            />
            <BenefitCard 
              title="Treine onde quiser" 
              description="Treinos 100% gravados, acesso vitalício e zero necessidade de equipamentos. Sua sala vira sua academia."
              icon={<DeviceMobile weight="fill" size={24} />}
              color="gold"
              delay={0.4}
            />
            <BenefitCard 
              title="Sono de qualidade" 
              description="Participantes reportam melhora significativa na qualidade do sono desde a primeira noite do desafio."
              icon={<Bed weight="fill" size={24} />}
              color="orange"
              delay={0.5}
            />
            <BenefitCard 
              title="Roupas mais folgadas" 
              description="Redução média de 4 a 6cm na circunferência abdominal. Volte a usar as roupas que você ama."
              icon={<Dress weight="fill" size={24} />}
              color="lime"
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* SECTION 7: Social Proof */}
      <section className="bg-surface relative z-20 border-y border-border overflow-hidden">
        <div className="container-custom">
          <div className="text-center mb-16">
            <SectionBadge color="lime" className="mb-6">RESULTADOS REAIS</SectionBadge>
            <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight">
              Quem já transformou o corpo
            </h2>
          </div>

          {/* Transformation Carousel */}
          <div className="mb-20">
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 hide-scrollbar px-4 md:px-0">
              {[
                "https://i.postimg.cc/y1WqkVhX/Whats-App-Image-2026-03-11-at-11-23-24-3.jpg",
                "https://i.postimg.cc/xfqrc0G3/Whats-App-Image-2026-03-11-at-11-23-24-2.jpg",
                "https://i.postimg.cc/tq70YXdz/Whats-App-Image-2026-03-11-at-11-23-24.jpg",
                "https://i.postimg.cc/54jc6x5g/Whats-App-Image-2026-03-11-at-11-23-23-2.jpg",
                "https://i.postimg.cc/BStWXq5H/Whats-App-Image-2026-03-11-at-11-23-23.jpg"
              ].map((img, idx) => (
                <div key={idx} className="shrink-0 w-[85vw] md:w-[350px] snap-center">
                  <div className="bg-surface-2 p-4 rounded-3xl border border-white/10 h-full flex flex-col shadow-xl">
                    <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-4 bg-black">
                      <img src={img} alt={`Transformação ${idx + 1}`} className="w-full h-full object-cover object-center" loading="lazy" referrerPolicy="no-referrer" />
                    </div>
                    <div className="text-center">
                      <p className="text-white font-syne font-bold text-lg">Resultado Real</p>
                      <p className="text-lime text-sm font-bold mt-1">Método Detox 7D</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials Masonry */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <TestimonialCard 
              name="Amanda Silva"
              image="https://picsum.photos/seed/user1/100/100"
              text="Eu não acreditava que 7 dias fariam diferença. Minha barriga desinchou no terceiro dia e perdi 3.2kg. Os treinos de hitbox são viciantes!"
              result="-3.2kg"
              delay={0.1}
            />
            <TestimonialCard 
              name="Juliana Costa"
              image="https://picsum.photos/seed/user2/100/100"
              text="O cardápio é super fácil de seguir e os ingredientes são baratos. Primeira vez que faço uma dieta sem passar fome e comendo bem."
              result="-4.5kg"
              delay={0.2}
            />
            <TestimonialCard 
              name="Mariana Santos"
              image="https://picsum.photos/seed/user3/100/100"
              text="Tenho 42 anos e metabolismo lento. Esse desafio foi um divisor de águas. Voltei a usar uma calça jeans que não entrava há 2 anos!"
              result="-3.8kg e -5cm cintura"
              delay={0.3}
            />
          </div>

          {/* Social Proof Counter */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full rounded-2xl bg-gradient-to-r from-orange to-orange-hot p-8 text-center shadow-2xl"
          >
            <h3 className="font-syne font-bold text-2xl md:text-3xl text-white mb-2">
              Você está prestes a se juntar a <AnimatedCounter to={12847} /> mulheres
            </h3>
            <p className="text-white/80 font-dm text-lg">que já transformaram o corpo e a autoestima.</p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: Authority */}
      <section className="relative">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="md:hidden mb-8">
                <SectionBadge color="orange" className="mb-6">QUEM CRIOU O MÉTODO</SectionBadge>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-orange to-lime rounded-3xl transform -rotate-3 scale-105 opacity-50 blur-lg" />
              <img src="https://i.postimg.cc/jtM0zgvJ/Captura-de-Tela-2026-03-11-as-13-17-16.png" alt="Especialista" className="relative z-10 w-full h-auto rounded-3xl object-cover border border-white/10" loading="lazy" referrerPolicy="no-referrer" />
              <div className="absolute bottom-6 left-6 right-6 z-20 glass p-4 rounded-xl border-l-4 border-l-orange">
                <p className="font-syne font-bold text-white text-sm md:text-base">Especialista Certificada em HIIT & Nutrição Detox</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="hidden md:block">
                <SectionBadge color="orange" className="mb-6">QUEM CRIOU O MÉTODO</SectionBadge>
              </div>
              <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight mb-6">
                Prazer, Mariane
              </h2>
              <p className="text-muted text-lg font-light leading-relaxed mb-6">
                Após lutar contra o efeito sanfona por anos, desenvolvi um método que une a ciência da desintoxicação com a queima calórica extrema do Hitbox.
              </p>
              <p className="text-muted text-lg font-light leading-relaxed mb-8">
                Minha missão é provar que você não precisa de dietas malucas ou horas na academia para ter o corpo que deseja. Você só precisa do método certo.
              </p>

              <div className="flex flex-col gap-4 mb-10">
                <div className="flex items-center gap-3 text-white font-syne font-bold">
                  <CheckCircle weight="fill" className="text-lime" size={24} /> +4 mil alunas transformadas
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 9: Offer & Price */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <div className="max-w-[680px] mx-auto">
            {/* Main Offer Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-surface-2 rounded-[32px] border border-orange/30 p-8 md:p-12 shadow-[0_20px_50px_rgba(255,92,26,0.15)] relative"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-orange to-orange-hot text-white font-syne font-bold text-xs uppercase tracking-widest px-6 py-2 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap">
                <Fire weight="fill" /> OFERTA ESPECIAL — TEMPO LIMITADO
              </div>

              <h2 className="text-3xl md:text-4xl font-syne font-extrabold text-white text-center mt-4 mb-8">
                Desafio Detox Seca Barriga em 7 Dias
              </h2>

              <div className="space-y-4 mb-10">
                {[
                  "7 Treinos de Hitbox Gravados",
                  "Guia Alimentar Detox Completo",
                  "Lista de Compras Semanal",
                  "Cardápio Anti-Inchaço",
                  "Acesso Vitalício"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 pb-4 border-b border-white/5 last:border-0 last:pb-0">
                    <CheckCircle weight="fill" className="text-lime flex-shrink-0" size={24} />
                    <span className="text-white font-dm text-lg">{item}</span>
                  </div>
                ))}
              </div>

              <div className="text-center mb-8">
                <p className="text-muted text-lg line-through mb-1">De R$ 197</p>
                <div className="flex items-start justify-center gap-2">
                  <span className="font-bebas text-4xl text-orange mt-2">R$</span>
                  <span className="font-bebas text-[96px] text-orange leading-none drop-shadow-[0_0_20px_rgba(255,92,26,0.4)]">29</span>
                  <span className="font-syne font-bold text-xl text-white">,00</span>
                </div>
                <p className="text-muted text-sm mt-2">ou 3x de R$ 10,25</p>
              </div>

              <PulseButton onClick={() => trackConversion('Offer')} fullWidth className="h-16 text-lg mb-6">
                SIM! QUERO PERDER ATÉ 4KG EM 7 DIAS <ArrowRight weight="bold" />
              </PulseButton>

              <div className="flex flex-col items-center gap-4">
                <div className="flex gap-2 opacity-60">
                  <div className="w-10 h-6 bg-white/20 rounded" />
                  <div className="w-10 h-6 bg-white/20 rounded" />
                  <div className="w-10 h-6 bg-white/20 rounded" />
                  <div className="w-10 h-6 bg-white/20 rounded" />
                </div>
                <p className="text-xs text-muted flex items-center gap-1.5">
                  <LockKey weight="fill" /> Ambiente 100% seguro — Criptografia SSL
                </p>
              </div>
            </motion.div>

            {/* Bonuses */}
            <div className="mt-8 space-y-4">
              {[
                { title: "E-book Receitas Detox Exclusivas", value: "47" },
                { title: "Grupo VIP de Suporte WhatsApp", value: "97" },
                { title: "Meditação Guiada Anti-Estresse", value: "37" }
              ].map((bonus, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-surface border border-gold/30 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold" />
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                      <Star weight="fill" size={24} />
                    </div>
                    <div>
                      <div className="inline-block px-2 py-0.5 bg-gold/20 text-gold text-[10px] font-syne font-bold uppercase tracking-wider rounded mb-1">BÔNUS</div>
                      <h4 className="font-syne font-bold text-white text-lg">{bonus.title}</h4>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-muted text-sm line-through">Valor: R$ {bonus.value}</p>
                    <p className="text-gold font-syne font-bold uppercase tracking-wider">GRÁTIS</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Value Summary */}
            <div className="mt-12 bg-surface p-8 rounded-2xl border border-border font-dm">
              <div className="flex justify-between text-muted mb-3">
                <span>Programa principal:</span>
                <span>R$ 197</span>
              </div>
              <div className="flex justify-between text-muted mb-3">
                <span>+ Bônus 1:</span>
                <span>R$ 47</span>
              </div>
              <div className="flex justify-between text-muted mb-3">
                <span>+ Bônus 2:</span>
                <span>R$ 97</span>
              </div>
              <div className="flex justify-between text-muted mb-6">
                <span>+ Bônus 3:</span>
                <span>R$ 37</span>
              </div>
              <div className="h-px bg-border w-full mb-6" />
              <div className="flex justify-between text-white font-syne font-bold text-xl mb-2">
                <span>Valor total:</span>
                <span className="line-through text-muted">R$ 378</span>
              </div>
              <div className="flex justify-between text-orange font-syne font-bold text-2xl">
                <span>Você paga HOJE:</span>
                <span>R$ 29,00</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: Guarantee */}
      <section className="bg-surface relative z-20 border-y border-border">
        <div className="container-custom">
          <div className="max-w-[600px] mx-auto text-center">
            <motion.div 
              animate={{ rotateY: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 mx-auto mb-8 text-gold drop-shadow-[0_0_15px_rgba(255,209,102,0.5)]"
            >
              <ShieldCheck weight="fill" className="w-full h-full" />
            </motion.div>
            
            <SectionBadge color="gold" className="mb-6">GARANTIA TOTAL 7 DIAS</SectionBadge>
            <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight mb-6">
              Risco Zero para você
            </h2>
            <p className="text-muted text-lg font-light leading-relaxed mb-10">
              Estamos tão confiantes no método que oferecemos uma garantia incondicional. Se você seguir o desafio por 7 dias e não ver resultados, ou simplesmente não gostar do material, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.
            </p>
            
            <button className="px-8 py-4 rounded-xl border-2 border-orange text-orange font-syne font-bold uppercase tracking-widest text-sm hover:bg-orange/10 transition-colors duration-300">
              Garantir meu acesso com segurança
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 11: FAQ */}
      <section className="relative">
        <div className="container-custom">
          <div className="text-center mb-16">
            <SectionBadge color="lime" className="mb-6">FAQ</SectionBadge>
            <h2 className="text-[40px] md:text-[48px] font-syne font-extrabold text-white leading-tight">
              Suas dúvidas respondidas
            </h2>
          </div>

          <div className="max-w-[760px] mx-auto bg-surface rounded-2xl border border-border overflow-hidden">
            {faqs.map((faq, i) => (
              <AccordionItem 
                key={i}
                question={faq.q}
                answer={faq.a}
                isOpen={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: Final CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0A0A] to-[#1A0A00] py-32">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange/15 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="container-custom relative z-10 text-center">
          <h2 className="font-bebas text-[80px] md:text-[120px] text-white leading-[0.85] mb-6">
            SUA TRANSFORMAÇÃO <br/>
            <span className="text-gradient-orange">COMEÇA HOJE</span>
          </h2>
          <p className="text-muted text-xl md:text-2xl font-light mb-12 max-w-2xl mx-auto">
            Não deixe para amanhã o corpo que você pode começar a construir hoje. O primeiro passo é agora.
          </p>
          
          <div className="flex flex-col items-center">
            <PulseButton onClick={() => trackConversion('Final CTA')} className="h-16 px-12 text-lg mb-6">
              QUERO COMEÇAR MEU DESAFIO AGORA <ArrowRight weight="bold" />
            </PulseButton>
            
            <div className="flex items-center gap-2 text-orange font-syne font-bold text-sm bg-orange/10 px-4 py-2 rounded-full border border-orange/20">
              <BatteryWarning weight="fill" />
              ⚠️ Esta oferta expira em breve. Não deixe o desconto acabar.
            </div>
            <div className="mt-4">
              <CountdownTimer initialMinutes={47} />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface-2 border-t border-border py-12">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div className="font-bebas text-3xl text-white tracking-wider">
              DETOX <span className="text-orange">7D</span>
            </div>
            <div className="flex gap-6 text-sm text-muted font-syne font-bold uppercase tracking-wider">
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos</a>
              <a href="#" className="hover:text-white transition-colors">Suporte</a>
            </div>
          </div>
          
          <div className="text-center md:text-left text-xs text-muted/60 font-dm leading-relaxed max-w-4xl mb-8">
            "Resultados individuais podem variar. Este produto não substitui o parecer profissional. Sempre consulte um médico ou nutricionista antes de iniciar qualquer programa de exercícios ou dieta. As informações disponíveis neste site não substituem em nenhuma hipótese o parecer médico profissional."
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
            <p className="text-xs text-muted">© {new Date().getFullYear()} Desafio Detox 7 Dias. Todos os direitos reservados.</p>
            <div className="flex gap-2 opacity-50">
              <LockKey weight="fill" size={20} className="text-white" />
              <ShieldCheck weight="fill" size={20} className="text-white" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
