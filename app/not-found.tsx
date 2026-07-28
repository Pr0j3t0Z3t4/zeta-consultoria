import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { sitePath } from "../lib/site";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="not-found">
        <p className="eyebrow">Erro 404</p>
        <h1>Página não encontrada</h1>
        <p>O endereço acessado não existe ou foi alterado.</p>
        <a className="button button-primary" href={sitePath()}>Voltar para o início</a>
      </main>
      <SiteFooter />
    </>
  );
}
