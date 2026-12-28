# Inittech — site institucional

Site institucional da Inittech, empresa de desenvolvimento de aplicativos. Feito com Next.js, TypeScript e Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento em http://localhost:3000
npm run build   # gera o site estático em ./out
npm start       # pré-visualiza ./out localmente com o Wrangler
npm run lint
```

## Publicação na Cloudflare

O site é gerado como exportação estática do Next.js e servido como arquivos estáticos na Cloudflare. A configuração do Worker `inittech` fica em `wrangler.jsonc`.

| Configuração | Valor |
| --- | --- |
| Comando de build | `npm run build` |
| Diretório de saída | `out` |
| Comando de deploy (Workers) | `npx wrangler deploy` |

Defina `NEXT_PUBLIC_SITE_URL` como variável de build na Cloudflare (ou preencha `siteUrl` em `src/config/company.ts`) com o endereço público do site. Sem esse valor, o sitemap fica vazio e a imagem de compartilhamento aponta para `http://localhost:3000`.

O arquivo `public/_headers` garante que a imagem de compartilhamento seja entregue como PNG.

## Dados da empresa

Edite `src/config/company.ts` para preencher as informações da empresa:

- `siteUrl`: endereço público do site (usado em SEO, sitemap e compartilhamento). Também pode ser definido pela variável `NEXT_PUBLIC_SITE_URL` no momento do build.
- `legalName` e `cnpj`: razão social e CNPJ exibidos no rodapé
- `privacyPolicyUrl`: link da política de privacidade
- `about`: texto da seção "Sobre"
- `contact.email`, `contact.phone`, `contact.whatsapp`, `contact.address`, `contact.businessHours`
- `contact.formEndpoint`: URL que recebe o formulário via POST em JSON
- `social`: links das redes sociais

Campos com `null` ficam ocultos no site.

### Formulário de contato

1. Com `formEndpoint`, o formulário envia os dados para essa URL.
2. Sem endpoint, mas com `email`, o formulário abre uma mensagem no aplicativo de e-mail do visitante.
3. Sem os anteriores, mas com `whatsapp`, abre a mensagem no WhatsApp.
4. Sem nenhum canal configurado, o formulário funciona como demonstração e avisa que nada foi enviado.

Os demais textos (serviços, processo, conceitos e dúvidas) ficam em `src/content/site.ts`.
