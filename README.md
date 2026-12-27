# Inittech — site institucional

Site institucional da Inittech, empresa de desenvolvimento de aplicativos. Feito com Next.js, TypeScript e Tailwind CSS.

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento em http://localhost:3000
npm run build   # build de produção
npm start       # servidor de produção
npm run lint
```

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
