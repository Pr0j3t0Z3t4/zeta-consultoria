import type { Metadata } from "next";
import { InstitutionalPage } from "../../components/SiteChrome";
import { companyData, PUBLIC_SITE_URL, sitePath } from "../../lib/site";

export const metadata: Metadata = {
  title: "Termos de uso",
  description: "Termos de uso do site institucional da Zeta Consultoria.",
  alternates: {
    canonical: new URL("termos-de-uso/", PUBLIC_SITE_URL).toString(),
  },
};

export default function TermsPage() {
  return (
    <InstitutionalPage
      eyebrow="Documento institucional"
      title="Termos de uso"
      intro="Ao acessar este site, você declara estar ciente das condições abaixo."
    >
      <p className="document-update">Última atualização: 28 de julho de 2026.</p>

      <h2>1. Finalidade do site</h2>
      <p>
        Este é o site institucional da Zeta Consultoria, mantido por{" "}
        <strong>{companyData.razaoSocial}</strong>, CNPJ <strong>{companyData.cnpj}</strong>.
        Seu conteúdo apresenta áreas de atuação, formas de contato e informações institucionais.
      </p>

      <h2>2. Natureza das informações</h2>
      <p>
        O conteúdo tem caráter informativo e não constitui proposta, garantia de contratação,
        promessa de economia ou recomendação automática. Soluções, condições, coberturas,
        disponibilidade e valores dependem de análise e das regras dos respectivos fornecedores.
      </p>

      <h2>3. Uso adequado</h2>
      <p>
        O usuário compromete-se a utilizar o site de forma lícita, sem tentar comprometer sua
        segurança, disponibilidade ou integridade e sem fornecer informações falsas nos canais
        de atendimento.
      </p>

      <h2>4. Links externos</h2>
      <p>
        O site pode apresentar links para serviços de terceiros, como WhatsApp e United Class.
        Esses ambientes são administrados por seus responsáveis e possuem termos e políticas
        próprios.
      </p>

      <h2>5. Parceria comercial</h2>
      <p>
        A Zeta Consultoria atua de forma independente e mantém parceria comercial com a United
        Class para determinados projetos e soluções. A parceria não caracteriza controle
        societário, filial, subsidiária ou exclusividade.
      </p>

      <h2>6. Atualizações</h2>
      <p>
        Estes termos poderão ser atualizados para refletir mudanças no site, nos canais de
        atendimento ou em requisitos aplicáveis. A versão vigente será sempre a publicada
        nesta página.
      </p>

      <h2>7. Contato</h2>
      <p>
        Dúvidas podem ser encaminhadas por meio da{" "}
        <a href={sitePath("contato")}>página de contato</a>.
      </p>
    </InstitutionalPage>
  );
}
