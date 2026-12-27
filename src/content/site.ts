import { company } from "@/config/company";

export const navigation = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#processo", label: "Processo" },
  { href: "#solucoes", label: "Soluções" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
] as const;

export type ServiceId = "mobile" | "web" | "design" | "manutencao";

export const services: {
  id: ServiceId;
  title: string;
  description: string;
  items: string[];
}[] = [
  {
    id: "mobile",
    title: "Aplicativos mobile",
    description:
      "Apps para Android e iOS com navegação fluida, desempenho consistente e integração com os recursos do aparelho.",
    items: ["Apps para Android e iOS", "Notificações e recursos nativos", "Publicação nas lojas"],
  },
  {
    id: "web",
    title: "Aplicações web",
    description:
      "Sistemas, portais e plataformas que funcionam no navegador, com interfaces responsivas e uma base preparada para crescer.",
    items: ["Sistemas e painéis de gestão", "Portais e plataformas", "Integrações com APIs"],
  },
  {
    id: "design",
    title: "UI/UX Design",
    description:
      "Interfaces claras e acessíveis, desenhadas a partir da jornada de quem usa o produto e validadas antes do desenvolvimento.",
    items: ["Jornadas e fluxos de uso", "Protótipos navegáveis", "Design systems"],
  },
  {
    id: "manutencao",
    title: "Manutenção e evolução",
    description:
      "Acompanhamento contínuo para manter o aplicativo estável, atualizado e alinhado às mudanças do seu negócio.",
    items: ["Correções e atualizações", "Melhorias de desempenho", "Novas funcionalidades"],
  },
];

export const principles = [
  {
    title: "Clareza",
    description: "Escopo, prioridades e próximos passos combinados de forma transparente.",
  },
  {
    title: "Qualidade",
    description: "Código organizado, testes e atenção aos detalhes da experiência.",
  },
  {
    title: "Colaboração",
    description: "Entregas frequentes para que você acompanhe e participe das decisões.",
  },
  {
    title: "Evolução",
    description: "Soluções planejadas para receber melhorias ao longo do tempo.",
  },
];

export const processSteps = [
  {
    title: "Descoberta",
    description: "Entendemos o objetivo do negócio, o público e os requisitos do projeto.",
  },
  {
    title: "Planejamento",
    description: "Definimos o escopo, as prioridades e a arquitetura da solução.",
  },
  {
    title: "Design",
    description: "Criamos fluxos e protótipos para validar a experiência antes do código.",
  },
  {
    title: "Desenvolvimento",
    description: "Construímos o aplicativo em etapas, com entregas que podem ser acompanhadas.",
  },
  {
    title: "Testes e lançamento",
    description: "Verificamos qualidade, desempenho e segurança antes de colocar o produto no ar.",
  },
  {
    title: "Acompanhamento",
    description: "Seguimos com ajustes, correções e novas funcionalidades após o lançamento.",
  },
];

export type SolutionKind = "agenda" | "pedidos" | "painel";

export const solutions: {
  kind: SolutionKind;
  category: string;
  title: string;
  description: string;
  features: string[];
  service: ServiceId;
}[] = [
  {
    kind: "agenda",
    category: "Aplicativo mobile",
    title: "Agendamento de serviços",
    description:
      "Um app para o cliente escolher um serviço, reservar um horário e receber lembretes.",
    features: ["Agenda online", "Lembretes", "Histórico de atendimentos"],
    service: "mobile",
  },
  {
    kind: "pedidos",
    category: "Aplicativo mobile e web",
    title: "Pedidos e entregas",
    description:
      "Uma solução para montar pedidos, acompanhar o andamento e organizar a operação de entrega.",
    features: ["Catálogo de produtos", "Carrinho", "Status do pedido"],
    service: "mobile",
  },
  {
    kind: "painel",
    category: "Aplicação web",
    title: "Painel de gestão",
    description:
      "Um sistema web para centralizar tarefas, equipes e informações da rotina operacional.",
    features: ["Visão geral", "Controle de tarefas", "Permissões de acesso"],
    service: "web",
  },
];

export const faqs = [
  {
    question: "Que tipos de aplicativo a " + company.name + " desenvolve?",
    answer:
      "Desenvolvemos aplicativos mobile para Android e iOS e aplicações web, como sistemas internos, portais e plataformas digitais. Também cuidamos do design de interface e da manutenção.",
  },
  {
    question: "Preciso ter o projeto todo definido para começar?",
    answer:
      "Não. Você pode chegar apenas com uma ideia ou um problema a resolver. Na etapa de descoberta, ajudamos a organizar objetivos, funcionalidades e prioridades.",
  },
  {
    question: "Quanto custa desenvolver um aplicativo?",
    answer:
      "O investimento depende do escopo, das plataformas e das integrações necessárias. Depois de entender o projeto, apresentamos uma proposta de acordo com essas necessidades.",
  },
  {
    question: "Quanto tempo leva para lançar um aplicativo?",
    answer:
      "O prazo varia conforme a complexidade e o tamanho do escopo. O cronograma é definido no planejamento e pode ser dividido em etapas, começando pelas funcionalidades essenciais.",
  },
  {
    question: "Vocês fazem manutenção de um aplicativo que já existe?",
    answer:
      "Sim. Podemos avaliar o estado atual do aplicativo e propor um plano de correções, atualizações e melhorias.",
  },
  {
    question: "Como acompanho o andamento do projeto?",
    answer:
      "O trabalho é organizado em etapas com entregas parciais, para que você possa revisar o que foi feito e dar retorno ao longo do desenvolvimento.",
  },
];
