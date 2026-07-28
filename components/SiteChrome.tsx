import { companyData, sitePath, WHATSAPP_URL } from "../lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href={sitePath()} aria-label="Zeta Consultoria — página inicial">
        <span className="brand-mark" aria-hidden="true">Z</span>
        <span>Zeta Consultoria</span>
      </a>

      <nav className="desktop-nav" aria-label="Navegação principal">
        <a href={`${sitePath()}#sobre`}>Sobre</a>
        <a href={`${sitePath()}#solucoes`}>Soluções</a>
        <a href={`${sitePath()}#parceria`}>Parceria</a>
        <a href={sitePath("contato")}>Contato</a>
        <a className="nav-cta" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </nav>

      <details className="mobile-menu">
        <summary aria-label="Abrir menu de navegação">Menu</summary>
        <nav aria-label="Navegação para celular">
          <a href={sitePath()}>Início</a>
          <a href={`${sitePath()}#solucoes`}>Soluções</a>
          <a href={`${sitePath()}#parceria`}>Parceria</a>
          <a href={sitePath("contato")}>Contato</a>
          <a href={sitePath("politica-de-privacidade")}>Privacidade</a>
          <a href={sitePath("termos-de-uso")}>Termos</a>
          <a href={sitePath("exclusao-de-dados")}>Exclusão de dados</a>
        </nav>
      </details>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark" aria-hidden="true">Z</span>
            <span>Zeta Consultoria</span>
          </div>
          <p>Consultoria B2B e soluções corporativas.</p>
        </div>
        <address>
          <strong>{companyData.razaoSocial}</strong>
          <span>CNPJ: {companyData.cnpj}</span>
          <span>{companyData.email}</span>
          <span>{companyData.telefone}</span>
          <span>{companyData.localidade}</span>
        </address>
      </div>
      <nav className="footer-links" aria-label="Links institucionais">
        <a href={sitePath()}>Início</a>
        <a href={sitePath("contato")}>Contato</a>
        <a href={sitePath("politica-de-privacidade")}>Política de privacidade</a>
        <a href={sitePath("termos-de-uso")}>Termos de uso</a>
        <a href={sitePath("exclusao-de-dados")}>Exclusão de dados</a>
      </nav>
      <p className="copyright">
        © {new Date().getFullYear()} Zeta Consultoria. Todos os direitos reservados.
      </p>
    </footer>
  );
}

export function InstitutionalPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="legal-hero">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </section>
        <article className="legal-content">{children}</article>
      </main>
      <SiteFooter />
    </>
  );
}
