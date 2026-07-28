import type { Metadata } from "next";
import { InstitutionalPage } from "../../components/SiteChrome";
import { companyData, PUBLIC_SITE_URL, sitePath } from "../../lib/site";

export const metadata: Metadata = {
  title: "Exclusão de dados",
  description: "Instruções para solicitar a exclusão de dados pessoais à Zeta Consultoria.",
  alternates: {
    canonical: new URL("exclusao-de-dados/", PUBLIC_SITE_URL).toString(),
  },
};

export default function DataDeletionPage() {
  return (
    <InstitutionalPage
      eyebrow="Privacidade"
      title="Exclusão de dados"
      intro="Você pode solicitar a exclusão dos dados pessoais enviados aos canais da Zeta Consultoria."
    >
      <h2>Como solicitar</h2>
      <ol>
        <li>
          Envie uma mensagem para <strong>{companyData.email}</strong> com o assunto
          “Solicitação de exclusão de dados”.
        </li>
        <li>
          Informe o nome e o canal utilizado no contato com a Zeta Consultoria, além dos
          dados necessários para localizar o atendimento.
        </li>
        <li>
          Poderemos solicitar uma confirmação razoável de identidade para evitar a exclusão
          indevida de informações de terceiros.
        </li>
      </ol>

      <h2>O que acontece depois</h2>
      <p>
        A solicitação será analisada e os dados elegíveis serão excluídos ou anonimizados.
        Informações que precisem ser mantidas para cumprimento de obrigação legal, exercício
        regular de direitos, prevenção a fraudes ou outra hipótese permitida poderão ser
        conservadas pelo período necessário.
      </p>

      <h2>Dados mantidos por terceiros</h2>
      <p>
        A solicitação feita à Zeta Consultoria abrange os dados sob sua responsabilidade.
        Para excluir informações mantidas diretamente por plataformas como WhatsApp ou Meta,
        o titular também poderá precisar utilizar os canais disponibilizados por essas empresas.
      </p>

      <h2>Outros direitos</h2>
      <p>
        Para conhecer as demais informações sobre tratamento de dados, consulte a{" "}
        <a href={sitePath("politica-de-privacidade")}>Política de privacidade</a>.
      </p>
    </InstitutionalPage>
  );
}
