import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaBars, FaEnvelope, FaMapMarkerAlt, FaStar, FaTimes, FaTooth, FaWhatsapp } from 'react-icons/fa';
import Logo from './components/Logo';

const treatments = [
  { icon: <FaTooth className="text-2xl" />, title: 'Endodontia', description: 'Tratamento conservador para preservar sua saúde e conforto.' },
  { icon: <FaTooth className="text-2xl" />, title: 'Implantes Dentários', description: 'Restauramos função, estética e confiança com tecnologia avançada.' },
  { icon: <FaTooth className="text-2xl" />, title: 'Clareamento Dental', description: 'Procedimento seguro para um sorriso mais luminoso e natural.' },
  { icon: <FaTooth className="text-2xl" />, title: 'Facetas', description: 'Transformação estética com resultados refinados e personalizados.' },
  { icon: <FaTooth className="text-2xl" />, title: 'Próteses', description: 'Recupere a função, o conforto e a estética do seu sorriso.' },
  { icon: <FaTooth className="text-2xl" />, title: 'Cirurgia Oral Menor', description: 'Procedimentos seguros para cuidar da sua saúde bucal com precisão e conforto.' },
];

const highlights = [
  'Equipamentos modernos',
  'Atendimento humanizado',
  'Ambiente confortável',
  'Localização privilegiada',
];

const reviews = [
  {
    name: 'Ana L.',
    role: 'Paciente',
    comment: 'Atendimento impecável, ambiente sofisticado e resultados incríveis.',
    rating: 5,
  },
  {
    name: 'Marcos P.',
    role: 'Paciente',
    comment: 'Profissional muito preparado, acolhedor e com tecnologia de ponta.',
    rating: 5,
  },
];

const navItems = [
  { label: 'Início ', href: 'home' },
  { label: 'Nossa Estrutura', href: 'estrutura' },
  { label: 'Sobre o Doutor', href: 'doutor' },
  { label: 'Tratamentos', href: 'tratamentos' },
  { label: 'Localização', href: 'localizacao' },
  { label: 'Contato', href: 'contato' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button onClick={() => scrollToSection('home')} className="flex items-center gap-3 text-left" aria-label="Ir para início">
            <Logo />
          </button>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <button key={item.href} onClick={() => scrollToSection(item.href)} className="text-sm font-medium text-[var(--text-muted)] transition hover:text-[var(--accent-dark)]">
                {item.label}
              </button>
            ))}
          </nav>

          <button className="rounded-full border border-[var(--border)] bg-white p-3 text-[var(--accent-dark)] shadow-sm transition hover:border-[var(--accent-border)] hover:shadow-md md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="border-t border-[var(--border)] bg-white/95 px-4 py-4 shadow-[var(--shadow)] md:hidden">
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button key={item.href} onClick={() => scrollToSection(item.href)} className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[var(--text)] transition hover:bg-[var(--surface-hover)]">
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </header>

      <main id="home">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#eef2f6] to-[#dfe5ec] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="absolute inset-0 opacity-60">
            <div className="absolute left-[-5%] top-[-10%] h-56 w-56 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-5%] h-72 w-72 rounded-full bg-[#aeb8c7]/40 blur-3xl" />
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <p className="mb-4 inline-flex rounded-full border border-[var(--accent-border)] bg-white/70 px-4 py-2 text-sm font-semibold text-[var(--accent-dark)] shadow-sm">Excelência clínica</p>
              <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-[-0.03em] text-[var(--text-h)] sm:text-5xl lg:text-6xl">
                Transformando sorrisos com excelência e tecnologia
              </h1>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="https://wa.me/5511991691705" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-[var(--accent-dark)] bg-[var(--accent-dark)] px-6 py-3 font-semibold text-white shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--text-h)]">
                  <FaWhatsapp /> Agendar Consulta
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }} className="relative">
              <div className="absolute inset-0 rounded-[2rem]" />
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80" alt="Ambiente moderno da clínica odontológica" className="h-[500px] w-full rounded-[2rem] border border-white/80 object-cover shadow-[var(--shadow-hover)]" />
            </motion.div>
          </div>
        </section>

        <section id="estrutura" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center ">
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Nossa Estrutura</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--text-h)] sm:text-4xl">Um ambiente planejado para acolher, cuidar e surpreender</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm font-medium text-[var(--text)] shadow-sm transition hover:-translate-y-1 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow)]">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="doutor" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
              <img src="../src/assets/doutor2.jpg" alt="Dentista especialista" className="h-[480px] w-full rounded-[2rem] border border-[var(--border)] object-cover shadow-[var(--shadow)]" />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Sobre o Doutor</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--text-h)] sm:text-4xl">Dr. James Roque Moreira Júnior</h2>
              <p className="mt-5 text-lg leading-8 text-[var(--text-muted)]">Cirurgião-Dentista formado pela UNIP, Dr. James Moreira está em constante aprimoramento profissional, atualmente cursando especialização em <b>Endodontia pela São Leopoldo Mandic</b>, uma das instituições de referência na área. A Endodontia, dedicada ao tratamento e preservação dos dentes, é uma de suas principais áreas de interesse e aperfeiçoamento.

              Atua em <b>Dentística, Prótese, Periodontia, Cirurgia Oral Menor e Endodontia</b>, buscando sempre oferecer tratamentos modernos, seguros e individualizados. Com uma trajetória marcada pela dedicação ao aprendizado contínuo, o Dr. James valoriza um <b>atendimento atencioso, humanizado e personalizado</b>, proporcionando cuidado e confiança em cada etapa do tratamento.</p>
            </motion.div>
          </div>
        </section>

        <section id="tratamentos" className="bg-[var(--surface-soft)] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Tratamentos</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--text-h)] sm:text-4xl">Soluções completas para um sorriso saudável e sofisticado</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {treatments.map((treatment, index) => (
                <motion.article key={treatment.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08 }} className="rounded-[1.75rem] border border-[var(--border)] bg-white p-7 shadow-[var(--shadow)] transition hover:-translate-y-2 hover:border-[var(--accent-border)] hover:shadow-[var(--shadow-hover)]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent-dark)]">{treatment.icon}</div>
                  <h3 className="text-xl font-semibold text-[var(--text-h)]">{treatment.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{treatment.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Avaliações</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--text-h)] sm:text-4xl">Experiências reais de pacientes que confiam no nosso cuidado</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {reviews.map((review) => (
              <motion.article key={review.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[1.75rem] border border-[var(--border)] bg-white p-7 shadow-[var(--shadow)]">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] text-lg font-semibold text-[var(--accent-dark)]">{review.name.charAt(0)}</div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-h)]">{review.name}</h3>
                    <p className="text-sm text-slate-500">{review.role}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-1 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <FaStar key={idx} />
                  ))}
                </div>
                <p className="mt-4 text-base leading-8 text-[var(--text-muted)]">“{review.comment}”</p>
              </motion.article>
            ))}
          </div>
          {/* <GoogleReviews /> */}
        </section>

        <section id="localizacao" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-8">
            <div className="mb-6 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">Localização</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--text-h)] sm:text-4xl">Estamos aqui</h2>
              <p className="mt-4 text-lg text-[var(--text-muted)]">Rua Cap. Alberto Mendes, São Paulo - SP</p>
            </div>
            <iframe
              title="Mapa da clínica"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3659.362888798889!2d-46.617475799999994!3d-23.4834352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cef64732c90421%3A0xd2367a3d032a093!2sR.%20Cap.%20Alberto%20Mendes%20J%C3%BAnior%2C%20441%20-%20Jardim%20S%C3%A3o%20Paulo%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2002335-011!5e0!3m2!1spt-BR!2sbr!4v1786884197780!5m2!1spt-BR!2sbr"
              className="h-[450px] w-full rounded-[1.5rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer id="contato" className="border-t border-[var(--border)] bg-[#202a38] py-16 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#eef2f7] to-[#aeb8c7] text-[#3d4c61] shadow-md">
                <FaTooth />
              </div>
              <div>
                <p className="text-lg font-semibold text-white">Dr. James Moreira Jr.</p>
                <p className="text-sm text-slate-400">Cirurgião-Dentista</p>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <a href="https://wa.me/5511991691705" target="_blank" rel="noreferrer" className="flex items-center gap-3 text-sm transition hover:text-white"><FaWhatsapp /> WhatsApp </a>
            <a href="mailto:doutorjamesmoreira@gmail.com" className="flex items-center gap-3 text-sm transition hover:text-white"><FaEnvelope /> doutorjamesmoreira@gmail.com</a>
            <div className="flex items-center gap-3 text-sm"><FaMapMarkerAlt /> Rua Cap. Alberto Mendes, São Paulo - SP</div>
          </div>
        </div>
        <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-6 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Dr. James Moreira Jr. Todos os direitos reservados.</p>
          <button onClick={() => scrollToSection('home')} className="text-left font-medium text-slate-300 transition hover:text-white">Voltar ao topo</button>
        </div>
      </footer>

      <a href="https://wa.me/5511991691705" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-105">
        <FaWhatsapp className="text-2xl" />
      </a>
    </div>
  );
}

export default App;
