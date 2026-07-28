import type { Metadata } from "next";
import { InstitutionalPage } from "../../components/SiteChrome";
import { companyData, PUBLIC_SITE_URL, WHATSAPP_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Informações de contato e identificação empresarial da Zeta Consultoria.",
  alternates: {
    canonical: new URL("contato/", PUBLIC_SITE_URL).toString(),
  },
};

export default function ContactPage() {
  return (
    <InstitutionalPage
      eyebrow="Atendimento"
      title="Contato e identificação"
      intro="Fale com a Zeta Consultoria ou consulte os dados institucionais da empresa."
    >
      <div className="contact-panel">
        <div>
          <h2>Fale pelo WhatsApp</h2>
          <p>
            Inicie uma conversa para explicar o contexto e as necessidades da sua empresa.
          </p>
          <a className="button button-primary" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Conversar com a Zeta
          </a>
        </div>
        <dl className="company-data">
          <div><dt>Nome público</dt><dd>Zeta Consultoria</dd></div>
          <div><dt>Razão social</dt><dd>{companyData.razaoSocial}</dd></div>
          <div><dt>CNPJ</dt><dd>{companyData.cnpj}</dd></div>
          <div><dt>E-mail comercial</dt><dd>{companyData.email}</dd></div>
          <div><dt>Telefone</dt><dd>{companyData.telefone}</dd></div>
          <div><dt>Cidade/Estado</dt><dd>{companyData.localidade}</dd></div>
          <div><dt>Site</dt><dd>{companyData.site}</dd></div>
        </dl>
      </div>
    </InstitutionalPage>
  );
}
