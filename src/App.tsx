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
       <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#eef2f6] to-[#dfe5ec] px-4 py-20 sm:px-6 lg:px-8 lg:py-12">
        {/* Luzes de fundo */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-8%] top-[-15%] h-72 w-72 rounded-full bg-white/80 blur-3xl" />
          <div className="absolute right-[-8%] top-[20%] h-96 w-96 rounded-full bg-white/50 blur-3xl" />
          <div className="absolute bottom-[-20%] left-[20%] h-80 w-80 rounded-full bg-[#aeb8c7]/30 blur-3xl" />
        </div>

        {/* Logo em marca d'água */}
        <div className="pointer-events-none absolute right-[-80px] top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 opacity-[0.035] lg:block">
          <img
            src="/logo.png"
            alt=""
            className="h-full w-full object-contain"
          />
        </div>

        {/* Elemento decorativo */}
        <div className="pointer-events-none absolute left-[8%] top-1/2 hidden h-px w-20 bg-[var(--accent-dark)] opacity-20 lg:block" />

        <div className="relative mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="mb-5 inline-flex rounded-full border border-[var(--accent-border)] bg-white/70 px-4 py-2 text-sm font-semibold tracking-wide text-[var(--accent-dark)] shadow-sm backdrop-blur-sm">
              Cirurgião-Dentista
            </p>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--text-h)] sm:text-5xl lg:text-6xl">
              Odontologia que une{' '}
              <span className="text-[var(--accent-dark)]">
                precisão, tecnologia e confiança
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--text)] sm:text-xl">
              Atendimento personalizado para cuidar da saúde e da estética do seu
              sorriso, com atenção em cada etapa do tratamento.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/5511991691705"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-[var(--accent-dark)] bg-[var(--accent-dark)] px-7 py-3.5 font-semibold text-white shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:bg-[var(--text-h)]"
              >
                <FaWhatsapp />
                Agendar Consulta
              </a>
            </div>

            {/* Especialidades */}
            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-[var(--text)]">
              <span>Endodontia</span>
              <span className="text-[var(--accent-dark)] opacity-50">•</span>
              <span>Prótese</span>
              <span className="text-[var(--accent-dark)] opacity-50">•</span>
              <span>Implantes</span>
            </div>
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

        {/* <section id="avaliacoes" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          
          <GoogleReviews />
        </section> */}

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

      <footer
        id="contato"
        className="relative overflow-hidden border-t border-[var(--border)] bg-gradient-to-br from-[#e8edf3] via-[#dde4ec] to-[#d2dbe5] py-16 text-[var(--text)]"
      >
        {/* Elementos decorativos */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-[-120px] left-[-80px] h-72 w-72 rounded-full bg-white/50 blur-3xl" />
          <div className="absolute right-[-100px] top-[-120px] h-80 w-80 rounded-full bg-white/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            {/* Identidade */}
            <div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/80 text-[var(--accent-dark)] shadow-sm">
                  <FaTooth className="text-xl" />
                </div>

                <div>
                  <p className="text-xl font-semibold tracking-tight text-[var(--text-h)]">
                    Dr. James Moreira Jr.
                  </p>

                  <p className="mt-0.5 text-sm text-[var(--text)]/70">
                    Cirurgião-Dentista
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--text)]/75">
                Odontologia que une precisão, tecnologia e confiança,
                com atendimento personalizado e cuidado em cada detalhe.
              </p>

              {/* Registro profissional */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-dark)]/70">
                  Registro profissional
                </p>

                <p className="mt-1 text-sm text-[var(--text)]/75">
                  CRO-SP 176-792
                </p>
              </div>
            </div>

            {/* Contato */}
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
                Entre em contato
              </p>

              <div className="space-y-4">
                <a
                  href="https://wa.me/5511991691705"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-sm text-[var(--text)] transition hover:text-[var(--accent-dark)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 shadow-sm transition group-hover:bg-white">
                    <FaWhatsapp />
                  </span>

                  WhatsApp
                </a>

                <a
                  href="mailto:doutorjamesmoreira@gmail.com"
                  className="group flex items-center gap-3 text-sm text-[var(--text)] transition hover:text-[var(--accent-dark)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 shadow-sm transition group-hover:bg-white">
                    <FaEnvelope />
                  </span>

                  doutorjamesmoreira@gmail.com
                </a>

                <div className="flex items-center gap-3 text-sm text-[var(--text)]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 shadow-sm">
                    <FaMapMarkerAlt />
                  </span>

                  Rua Cap. Alberto Mendes, São Paulo - SP
                </div>
              </div>
            </div>
          </div>

          {/* Rodapé inferior */}
          <div className="mt-12 flex flex-col gap-4 border-t border-[var(--accent-dark)]/10 pt-6 text-xs text-[var(--text)]/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 Dr. James Moreira Jr. Todos os direitos reservados.
            </p>

            <button
              onClick={() => scrollToSection('home')}
              className="text-left font-semibold text-[var(--accent-dark)] transition hover:text-[var(--text-h)]"
            >
              Voltar ao topo ↑
            </button>
          </div>
        </div>
      </footer>

      <a href="https://wa.me/5511991691705" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition hover:scale-105">
        <FaWhatsapp className="text-2xl" />
      </a>
    </div>
  );
}

export default App;
