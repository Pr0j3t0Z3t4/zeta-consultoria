# Zeta Consultoria — site institucional

Site institucional estático da Zeta Consultoria, preparado para URLs públicas exigidas em integrações com Meta e WhatsApp Business.

URL pública esperada:

`https://pr0j3t0z3t4.github.io/zeta-consultoria/`

## Páginas públicas

- Página inicial: `/zeta-consultoria/`
- Política de privacidade: `/zeta-consultoria/politica-de-privacidade/`
- Termos de uso: `/zeta-consultoria/termos-de-uso/`
- Exclusão de dados: `/zeta-consultoria/exclusao-de-dados/`
- Contato: `/zeta-consultoria/contato/`

O projeto usa exportação estática do Next.js, não exige servidor ou banco de dados e funciona no subdiretório `/zeta-consultoria/`.

## Dados que precisam ser preenchidos

Antes da publicação definitiva, substitua em `lib/site.ts`:

- `RAZAO_SOCIAL`
- `CNPJ`
- `EMAIL_COMERCIAL`
- `TELEFONE`
- `CIDADE_ESTADO`
- `SITE_URL`

O endereço canônico usa por padrão a URL esperada do GitHub Pages. Para compilar com outro domínio, defina `NEXT_PUBLIC_SITE_URL` com uma URL absoluta terminada em `/`.

## Desenvolvimento no PowerShell

```powershell
npm.cmd install
npm.cmd run dev
```

Abra `http://localhost:3000/zeta-consultoria/`.

## Build estático

```powershell
npm.cmd run build
```

O build gera o diretório temporário `out` e copia os arquivos públicos para a raiz do repositório. Isso permite usar o modo `Deploy from a branch` com a pasta `/root`.

## Enviar ao GitHub

Execute estes comandos dentro da pasta `zeta-site`:

```powershell
git init
git add .
git commit -m "Publica site institucional da Zeta Consultoria"
git branch -M main
git remote add origin https://github.com/Pr0j3t0Z3t4/zeta-consultoria.git
git push -u origin main
```

Se o repositório já possuir um remoto chamado `origin`, confirme-o com `git remote -v` antes de adicionar ou alterar o endereço.

## Ativar o GitHub Pages

No repositório do GitHub, acesse:

`GitHub → Settings → Pages → Build and deployment → Deploy from a branch → main → /root → Save`

Depois da publicação, aguarde o GitHub concluir o primeiro deploy e confirme as cinco URLs públicas listadas acima.

## Observações

- O WhatsApp utiliza o número `5521984009372` e uma mensagem inicial codificada.
- A United Class é apresentada somente como parceira comercial, sem exclusividade ou vínculo societário.
- A identidade é exclusivamente textual, com um símbolo “Z” criado em CSS.
- Nenhuma informação empresarial foi inventada; os placeholders permanecem visíveis até o preenchimento.
