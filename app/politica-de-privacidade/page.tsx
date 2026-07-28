import type { Metadata } from "next";
import { InstitutionalPage } from "../../components/SiteChrome";
import { companyData, PUBLIC_SITE_URL, sitePath } from "../../lib/site";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description: "Política de privacidade e tratamento de dados da Zeta Consultoria.",
  alternates: {
    canonical: new URL("politica-de-privacidade/", PUBLIC_SITE_URL).toString(),
  },
};

export default function PrivacyPage() {
  return (
    <InstitutionalPage
      eyebrow="Documento institucional"
      title="Política de privacidade"
      intro="Esta página descreve como a Zeta Consultoria trata informações pessoais recebidas em seus canais de atendimento."
    >
      <p className="document-update">Última atualização: 28 de julho de 2026.</p>

      <h2>1. Identificação</h2>
      <p>
        Esta política é disponibilizada por <strong>{companyData.razaoSocial}</strong>,
        inscrita no CNPJ sob o nº <strong>{companyData.cnpj}</strong>, identificada neste
        documento como Zeta Consultoria.
      </p>

      <h2>2. Dados que podem ser tratados</h2>
      <p>
        Podemos receber dados informados voluntariamente por você, como nome, telefone,
        e-mail, empresa, cargo, conteúdo de mensagens e informações necessárias para
        compreender uma solicitação comercial ou prestar atendimento.
      </p>

      <h2>3. Finalidades</h2>
      <p>
        Os dados podem ser utilizados para responder contatos, compreender necessidades,
        elaborar estudos solicitados, manter o relacionamento comercial, cumprir obrigações
        legais e proteger nossos canais contra uso indevido.
      </p>

      <h2>4. WhatsApp e plataformas de terceiros</h2>
      <p>
        Quando o contato ocorre pelo WhatsApp, o tratamento também está sujeito aos termos
        e políticas da plataforma. Links para sites externos são disponibilizados por
        conveniência e possuem políticas próprias.
      </p>

      <h2>5. Compartilhamento</h2>
      <p>
        Informações poderão ser compartilhadas quando necessário para atender a solicitação,
        viabilizar uma solução, cumprir obrigação legal ou proteger direitos. Em projetos
        abrangidos pela parceria comercial, isso pode incluir a United Class e fornecedores
        envolvidos, observadas a necessidade e a finalidade do atendimento.
      </p>

      <h2>6. Conservação e segurança</h2>
      <p>
        Adotamos medidas razoáveis para proteger as informações e as conservamos pelo tempo
        necessário às finalidades descritas ou ao cumprimento de obrigações aplicáveis.
      </p>

      <h2>7. Direitos do titular</h2>
      <p>
        O titular pode solicitar informações, correção, atualização ou exclusão de dados,
        quando aplicável. Consulte também a nossa{" "}
        <a href={sitePath("exclusao-de-dados")}>página de exclusão de dados</a>.
      </p>

      <h2>8. Contato</h2>
      <p>
        Solicitações relacionadas à privacidade podem ser enviadas para{" "}
        <strong>{companyData.email}</strong>. Consulte os demais canais na{" "}
        <a href={sitePath("contato")}>página de contato</a>.
      </p>
    </InstitutionalPage>
  );
}
