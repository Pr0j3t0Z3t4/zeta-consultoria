export const BASE_PATH = "/zeta-consultoria";
export const PUBLIC_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://pr0j3t0z3t4.github.io/zeta-consultoria/";

export const WHATSAPP_URL =
  "https://wa.me/5521984009372?text=Ol%C3%A1%2C%20gostaria%20de%20entender%20melhor%20como%20funciona%20o%20trabalho%20da%20Zeta%20Consultoria.";

export const UNITED_CLASS_URL =
  "https://unitedclass.com.br/planos/planos-de-saude-rj";

export const companyData = {
  razaoSocial: "RAZAO_SOCIAL",
  cnpj: "CNPJ",
  email: "EMAIL_COMERCIAL",
  telefone: "TELEFONE",
  localidade: "CIDADE_ESTADO",
  site: "SITE_URL",
} as const;

export function sitePath(path = "") {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  return normalized ? `${BASE_PATH}/${normalized}/` : `${BASE_PATH}/`;
}
