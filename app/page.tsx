const whatsappUrl =
  "https://wa.me/WHATSAPP_NUMBER?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20com%20a%20Zeta%20Consultoria.";

const ArrowIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

const CheckIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
    <path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Zeta Consultoria — início">
          <span className="brand-mark" aria-hidden="true">Z</span>
          <span>Zeta <b>Consultoria</b></span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#solucoes">Soluções</a>
          <a href="#parceria">Parceria</a>
          <a className="nav-cta" href={whatsappUrl}>Fale conosco</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">Consultoria empresarial</p>
            <h1>Decisões mais claras para uma empresa mais preparada.</h1>
            <p className="hero-lead">
              A Zeta aproxima estratégia, necessidades reais e soluções corporativas
              para apoiar empresas e seus colaboradores.
            </p>
            <div className="button-row">
              <a className="button button-primary" href={whatsappUrl}>
                Falar com a Zeta <ArrowIcon />
              </a>
              <a className="button button-secondary" href="#solucoes">
                Conhecer soluções
              </a>
            </div>
          </div>
          <div className="hero-panel" aria-label="Princípios da Zeta Consultoria">
            <div className="hero-monogram" aria-hidden="true">Z</div>
            <p>Estratégia que começa pela escuta.</p>
            <div className="principles">
              <span>Visão consultiva</span>
              <span>Análise personalizada</span>
              <span>Acompanhamento próximo</span>
            </div>
          </div>
        </section>

        <section className="section intro" id="sobre">
          <div>
            <p className="eyebrow">Sobre a Zeta</p>
            <h2>Consultoria com contexto, critério e proximidade.</h2>
          </div>
          <div className="intro-copy">
            <p>
              Cada empresa tem uma realidade própria. Por isso, nosso trabalho começa
              pelo entendimento do cenário, das pessoas e dos objetivos da operação.
            </p>
            <p>
              Organizamos informações, apoiamos a análise de alternativas e conectamos
              as necessidades do negócio a soluções corporativas adequadas ao seu perfil.
            </p>
          </div>
        </section>

        <section className="section solutions" id="solucoes">
          <div className="section-heading">
            <p className="eyebrow">Áreas de atuação</p>
            <h2>Soluções que acompanham as necessidades da sua empresa.</h2>
            <p>Uma atuação consultiva para apoiar escolhas consistentes e processos bem conduzidos.</p>
          </div>
          <div className="solution-grid">
            {[
              ["01", "Planos de saúde empresariais", "Estudos considerando perfil, região, elegibilidade e necessidades dos colaboradores."],
              ["02", "Benefícios corporativos", "Apoio na análise de soluções voltadas à empresa e às pessoas que fazem parte dela."],
              ["03", "Seguros", "Orientação e organização das informações para avaliar alternativas conforme cada contexto."],
              ["04", "Soluções para empresas", "Atendimento estruturado para demandas corporativas e diferentes momentos da operação."],
            ].map(([number, title, text]) => (
              <article className="solution-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href={whatsappUrl}>Conversar sobre esta solução <ArrowIcon /></a>
              </article>
            ))}
          </div>
        </section>

        <section className="section method">
          <div className="section-heading compact">
            <p className="eyebrow">Como trabalhamos</p>
            <h2>Um processo simples, conduzido com atenção.</h2>
          </div>
          <ol className="method-grid">
            <li><span>1</span><div><h3>Entendimento</h3><p>Ouvimos o cenário, as necessidades e os objetivos da empresa.</p></div></li>
            <li><span>2</span><div><h3>Análise</h3><p>Organizamos informações e critérios relevantes para o estudo.</p></div></li>
            <li><span>3</span><div><h3>Alternativas</h3><p>Apresentamos possibilidades de acordo com o perfil identificado.</p></div></li>
            <li><span>4</span><div><h3>Acompanhamento</h3><p>Apoiamos as etapas e mantemos a comunicação durante o processo.</p></div></li>
          </ol>
        </section>

        <section className="partnership" id="parceria">
          <div className="partnership-inner">
            <div className="partnership-copy">
              <p className="eyebrow light">Parceria estratégica</p>
              <h2>Zeta Consultoria <span>+</span> United Class</h2>
              <p>
                A Zeta Consultoria mantém uma parceria comercial com a United Class para
                projetos relacionados a planos de saúde, seguros e benefícios empresariais.
              </p>
              <p>
                Essa parceria une o atendimento consultivo da Zeta à estrutura comercial
                e operacional da United Class, permitindo desenvolver estudos de acordo
                com o perfil da empresa, dos colaboradores e dos objetivos de cada operação.
              </p>
              <p className="partnership-note">
                O trabalho é conduzido de forma personalizada, respeitando região, perfil,
                elegibilidade, necessidades da empresa e regras das operadoras.
              </p>
              <div className="button-row">
                <a className="button button-gold" href={whatsappUrl}>Falar com a Zeta <ArrowIcon /></a>
                <a
                  className="button button-outline"
                  href="https://unitedclass.com.br/planos/planos-de-saude-rj"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Conhecer a United Class <ArrowIcon />
                </a>
              </div>
            </div>

            <div className="partnership-visual">
              <div className="logo-row" aria-label="Empresas parceiras">
                {/* Substituir este bloco pelo arquivo oficial em /images/logo-zeta.* quando disponível. */}
                <div className="logo-placeholder"><b>Zeta</b><span>Consultoria</span></div>
                <span className="plus" aria-hidden="true">+</span>
                {/* Substituir este bloco pelo arquivo oficial em /images/logo-united-class.* quando disponível. */}
                <div className="logo-placeholder united"><b>United</b><span>Class</span></div>
              </div>
              <div className="flow" aria-label="Fluxo da parceria: Empresa, Zeta Consultoria, United Class e Soluções e operadoras">
                {["Empresa", "Zeta Consultoria", "United Class", "Soluções e operadoras"].map((item, index) => (
                  <div className="flow-item" key={item}>
                    <span><CheckIcon /></span>
                    <b>{item}</b>
                    {index < 3 && <i aria-hidden="true">↓</i>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="benefit-grid">
            {[
              ["Atendimento consultivo", "Entendimento do cenário, das necessidades e dos objetivos da empresa."],
              ["Estrutura especializada", "Apoio comercial e operacional da United Class em soluções corporativas."],
              ["Estudo personalizado", "Análise construída conforme o perfil da empresa e de seus colaboradores."],
              ["Continuidade no atendimento", "Acompanhamento das etapas, organização das informações e suporte durante o processo."],
            ].map(([title, text]) => (
              <article key={title}><CheckIcon /><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>

          <p className="legal-note">
            A Zeta Consultoria atua de forma independente e mantém parceria comercial com a
            United Class para determinados projetos e soluções. A disponibilidade de produtos,
            condições, valores, coberturas e contratação depende de análise e das regras das operadoras.
          </p>
        </section>

        <section className="section contact">
          <div>
            <p className="eyebrow">Vamos conversar?</p>
            <h2>Sua empresa merece uma análise feita para a realidade dela.</h2>
          </div>
          <div>
            <p>Conte um pouco sobre o que sua empresa precisa. A Zeta ajuda a organizar o próximo passo.</p>
            <a className="button button-primary" href={whatsappUrl}>Iniciar conversa <ArrowIcon /></a>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark" aria-hidden="true">Z</span>
          <span>Zeta <b>Consultoria</b></span>
        </div>
        <p>Consultoria B2B e soluções corporativas.</p>
        <div className="footer-links">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#solucoes">Soluções</a>
          <a href="#parceria">Parceria</a>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Zeta Consultoria. Todos os direitos reservados.</p>
      </footer>
    </>
  );
}
