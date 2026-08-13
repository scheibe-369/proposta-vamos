import {
  Bot,
  Building2,
  Route,
  BarChart3,
  Target,
  Rocket,
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Clock,
  CheckCircle2,
  Radio,
} from "lucide-react";
import logo from "@/assets/logo-safe.png";
import type { PropostaConfig } from "../types";

/**
 * FONTE ÚNICA DE CONTEÚDO DA PROPOSTA.
 *
 * Proposta comercial: Safe Group para o Grupo Vamos.
 * Hub central de inteligência comercial para os leads da OLX, com IA
 * pré-vendedora, jornada mapeada e integração com marketing.
 */

const IAMockup = () => (
  <div className="glass-dark rounded-3xl border border-primary/20 shadow-premium overflow-hidden p-6 sm:p-8">
    <div className="flex items-center gap-2 mb-6">
      <div className="w-2 h-2 rounded-full bg-red-500/80" />
      <div className="w-2 h-2 rounded-full bg-yellow-500/80" />
      <div className="w-2 h-2 rounded-full bg-green-500/80" />
      <p className="ml-3 text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
        IA pré-vendedora
      </p>
    </div>
    <div className="space-y-3">
      <div className="rounded-2xl rounded-tl-sm bg-white/5 border border-white/10 p-3 max-w-[85%]">
        <p className="text-xs text-foreground/75">Vi o Hilux 2022 no anúncio, ainda está disponível?</p>
      </div>
      <div className="rounded-2xl rounded-tr-sm bg-primary/10 border border-primary/30 p-3 max-w-[90%] ml-auto">
        <p className="text-xs text-foreground/90 leading-relaxed">
          Está disponível sim! Você tem veículo pra dar de entrada ou vai só financiar?
        </p>
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-white/5 border border-white/10 p-3 max-w-[85%]">
        <p className="text-xs text-foreground/75">Tenho uma S10 2018 pra troca</p>
      </div>
    </div>
    <div className="mt-4 rounded-xl bg-primary/10 border border-primary/30 p-4">
      <p className="text-[9px] uppercase tracking-widest text-primary mb-2">Lead qualificado</p>
      <div className="space-y-1.5 text-[11px] text-foreground/85">
        <p><span className="text-muted-foreground">Veículo:</span> Hilux 2022</p>
        <p><span className="text-muted-foreground">Pagamento:</span> Financiamento + troca</p>
        <p><span className="text-muted-foreground">Troca:</span> S10 2018</p>
        <p><span className="text-muted-foreground">Status:</span> Encaminhado ao vendedor</p>
      </div>
    </div>
  </div>
);

const CentralizacaoMockup = () => (
  <div className="glass-dark rounded-3xl border border-primary/20 shadow-premium overflow-hidden p-6 sm:p-8">
    <div className="flex items-center gap-2 mb-6">
      <Building2 className="w-4 h-4 text-primary/70" />
      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
        Hub Grupo Vamos
      </p>
    </div>
    <div className="mb-4 rounded-xl bg-primary/10 border border-primary/30 p-4 text-center">
      <p className="text-lg font-bold text-primary">330 leads</p>
      <p className="text-[9px] uppercase tracking-widest text-primary/80 mt-1">4 operações · 1 hub central</p>
    </div>
    <div className="space-y-2.5">
      {[
        { operacao: "Vamos Veículos · SP", leads: "128" },
        { operacao: "Vamos Veículos · MG", leads: "94" },
        { operacao: "Vamos Caminhões · RS", leads: "61" },
        { operacao: "Vamos Veículos · BA", leads: "47" },
      ].map((linha) => (
        <div key={linha.operacao} className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-2.5">
          <span className="text-xs text-foreground/80">{linha.operacao}</span>
          <span className="text-sm font-bold text-foreground">{linha.leads}</span>
        </div>
      ))}
    </div>
  </div>
);

const DashboardMockup = () => (
  <div className="glass-dark rounded-3xl border border-primary/20 shadow-premium overflow-hidden p-6 sm:p-8">
    <div className="flex items-center gap-2 mb-6">
      <BarChart3 className="w-4 h-4 text-primary/70" />
      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
        Painel de métricas
      </p>
    </div>
    <div className="grid grid-cols-3 gap-3 mb-4">
      <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
        <p className="text-lg font-bold text-foreground">330</p>
        <p className="text-[8px] uppercase tracking-widest text-muted-foreground mt-1">Recebidos</p>
      </div>
      <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
        <p className="text-lg font-bold text-foreground">210</p>
        <p className="text-[8px] uppercase tracking-widest text-muted-foreground mt-1">Qualificados</p>
      </div>
      <div className="rounded-xl bg-primary/10 border border-primary/30 p-3 text-center">
        <p className="text-lg font-bold text-primary">168</p>
        <p className="text-[8px] uppercase tracking-widest text-primary/80 mt-1">Encaminhados</p>
      </div>
    </div>
    <div className="space-y-1.5 text-[11px] text-foreground/80 mb-4">
      <p><span className="text-muted-foreground">Veículo mais buscado:</span> Hilux</p>
      <p><span className="text-muted-foreground">Pagamento predominante:</span> Financiamento com troca</p>
    </div>
    <div className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.3em] text-primary/70">
      <Clock className="w-3 h-3" />
      <span>Atualizado em tempo real</span>
    </div>
  </div>
);

const JornadaMockup = () => (
  <div className="glass-dark rounded-3xl border border-primary/20 shadow-premium overflow-hidden p-6 sm:p-8">
    <div className="flex items-center gap-2 mb-6">
      <Route className="w-4 h-4 text-primary/70" />
      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
        Jornada do lead
      </p>
    </div>
    <div className="space-y-2.5">
      {[
        { etapa: "Lead entrou", valor: 330, largura: "100%" },
        { etapa: "Iniciou conversa", valor: 298, largura: "90%" },
        { etapa: "Informou veículo", valor: 240, largura: "73%" },
        { etapa: "Informou pagamento", valor: 210, largura: "64%" },
        { etapa: "Qualificado", valor: 168, largura: "51%" },
        { etapa: "Encaminhado ao vendedor", valor: 150, largura: "45%" },
      ].map((linha) => (
        <div key={linha.etapa}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-foreground/75">{linha.etapa}</span>
            <span className="text-[10px] font-bold text-foreground/90">{linha.valor}</span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full bg-primary/70" style={{ width: linha.largura }} />
          </div>
        </div>
      ))}
    </div>
    <div className="mt-5 rounded-xl bg-primary/10 border border-primary/30 p-3">
      <p className="text-[10px] text-foreground/85">
        Maior queda entre <span className="text-primary font-medium">informar veículo</span> e
        {" "}<span className="text-primary font-medium">informar pagamento</span>: ponto prioritário de melhoria.
      </p>
    </div>
  </div>
);

const MarketingMockup = () => (
  <div className="glass-dark rounded-3xl border border-primary/20 shadow-premium overflow-hidden p-6 sm:p-8">
    <div className="flex items-center gap-2 mb-6">
      <Target className="w-4 h-4 text-primary/70" />
      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
        Sinal para o marketing
      </p>
    </div>
    <div className="flex flex-col gap-3">
      {[
        { label: "Lead qualificado pela IA", status: "Confirmado" },
        { label: "Evento enviado para a Meta", status: "Enviado" },
        { label: "Campanha otimizada por qualidade de lead", status: "Em curso" },
      ].map((linha, i, arr) => (
        <div key={linha.label} className="flex flex-col items-center">
          <div className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs text-foreground/80">{linha.label}</span>
            <span className="text-[9px] font-bold uppercase tracking-widest text-primary/80">{linha.status}</span>
          </div>
          {i < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-primary/50 my-1.5 rotate-90" />}
        </div>
      ))}
    </div>
  </div>
);

const ExpansaoMockup = () => (
  <div className="glass-dark rounded-3xl border border-primary/20 shadow-premium overflow-hidden p-6 sm:p-8">
    <div className="flex items-center gap-2 mb-6">
      <Radio className="w-4 h-4 text-primary/70" />
      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-primary/60">
        Canais do hub
      </p>
    </div>
    <div className="space-y-2.5">
      {[
        { canal: "OLX", status: "Ativo", cor: "text-primary", check: true },
        { canal: "WhatsApp", status: "Próxima etapa", cor: "text-foreground/70", check: false },
        { canal: "Outros canais comerciais", status: "Roadmap", cor: "text-muted-foreground", check: false },
        { canal: "Novos módulos do hub", status: "Roadmap", cor: "text-muted-foreground", check: false },
      ].map((linha) => (
        <div key={linha.canal} className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            {linha.check && <CheckCircle2 className="w-3.5 h-3.5 text-primary" />}
            <span className="text-xs text-foreground/80">{linha.canal}</span>
          </div>
          <span className={`text-[9px] font-bold uppercase tracking-widest ${linha.cor}`}>{linha.status}</span>
        </div>
      ))}
    </div>
  </div>
);

export const proposta: PropostaConfig = {
  hero: {
    badge: "PROPOSTA COMERCIAL · SAFE GROUP · GRUPO VAMOS",
    titulo: "Uma central de inteligência",
    tituloDestaque: "comercial pro Grupo Vamos",
    subtitulo:
      "Um hub proprietário reúne os leads da OLX de todas as empresas, estados e unidades do grupo. Uma IA faz a pré-venda. O time comercial entra só com o cliente já qualificado.",
    logoSrc: logo,
    logoAlt: "Safe Group",
    ctaLabel: "Ver como funciona",
    scrollTargetId: "momento-atual",
  },

  marquee: {
    items: [
      "HUB CENTRAL DE LEADS",
      "IA PRÉ-VENDEDORA",
      "MULTIEMPRESA E MULTIESTADO",
      "JORNADA MAPEADA",
      "DADOS PARA O MARKETING",
      "OLX HOJE, WHATSAPP DEPOIS",
    ],
  },

  momentoAtual: {
    eyebrow: "O CENÁRIO HOJE",
    titulo: "Operação nacional, leads espalhados",
    subtitulo:
      "O Grupo Vamos opera diferentes empresas, estados e unidades. Cada uma recebe leads da OLX do seu jeito, sem um ponto único de controle.",
    desafio: {
      titulo: "Como é hoje",
      icone: AlertTriangle,
      items: [
        "Leads distribuídos entre empresas, estados e unidades, sem visão única da operação.",
        "A pré-venda depende do vendedor: qualificar veículo, pagamento e troca consome tempo que podia ir pro fechamento.",
        "Ninguém enxerga onde o cliente abandona a jornada, entre a entrada do lead e o vendedor.",
      ],
    },
    solucao: {
      titulo: "Como passa a ser",
      icone: Lightbulb,
      items: [
        "Um hub único centraliza os leads da OLX de todas as empresas, estados e unidades do grupo.",
        "A IA pré-vendedora atende, identifica veículo, pagamento e troca, e qualifica antes de encaminhar.",
        "A jornada completa fica mapeada etapa por etapa, com os pontos exatos de abandono visíveis.",
      ],
    },
  },

  ecossistema: {
    eyebrow: "COMO O HUB FUNCIONA",
    titulo: "Cinco camadas, uma só operação",
    subtitulo:
      "Atendimento, centralização, jornada, métricas e marketing conectados dentro da mesma estrutura.",
    pilares: [
      {
        icone: Bot,
        titulo: "IA pré-vendedora",
        descricao: "Atende o lead, identifica veículo, pagamento e troca, e qualifica antes de encaminhar.",
      },
      {
        icone: Building2,
        titulo: "Centralização multiempresa",
        descricao: "Empresas, estados e unidades do grupo reunidos em uma única estrutura de operação.",
      },
      {
        icone: Route,
        titulo: "Jornada mapeada",
        descricao: "Cada etapa do cliente, da entrada do lead até o vendedor, visível e rastreável.",
      },
      {
        icone: BarChart3,
        titulo: "Dashboard de métricas",
        descricao: "Leads recebidos, qualificados e encaminhados, por origem, veículo e forma de pagamento.",
      },
      {
        icone: Target,
        titulo: "Inteligência para o marketing",
        descricao: "Dados reais de qualificação alimentam a Meta para campanhas cada vez mais assertivas.",
      },
    ],
  },

  featureTabs: {
    tabs: [
      {
        label: "IA PRÉ-VENDEDORA",
        icone: Bot,
        titulo: "Uma pré-vendedora que nunca dorme",
        descricao:
          "A IA assume a parte inicial e repetitiva da conversa. O vendedor entra depois, com o cliente já qualificado e o contexto pronto.",
        itens: [
          "Recebe e atende o lead assim que ele chega pela OLX",
          "Identifica o veículo de interesse: carro, caminhão ou outro disponível na operação",
          "Pergunta sobre veículo de troca e método de pagamento",
          "Encaminha pro vendedor responsável assim que o lead está qualificado",
        ],
        mockup: <IAMockup />,
      },
      {
        label: "CENTRALIZAÇÃO",
        icone: Building2,
        titulo: "Todas as operações, uma estrutura só",
        descricao:
          "Diferentes empresas, estados e unidades do Grupo Vamos passam a operar dentro do mesmo hub, sem perder a identidade de cada operação.",
        itens: [
          "Visão única de empresas, estados e unidades do grupo",
          "Leads organizados por origem, operação e responsável",
          "Status de cada oportunidade visível em tempo real",
          "Uma camada central de inteligência sobre uma operação distribuída",
        ],
        mockup: <CentralizacaoMockup />,
      },
      {
        label: "DASHBOARD",
        icone: BarChart3,
        titulo: "A operação inteira em um painel",
        descricao:
          "Métricas de volume, qualidade e comportamento do lead, sem depender de planilha ou de perguntar pra cada unidade.",
        itens: [
          "Quantidade de leads recebidos, atendidos, qualificados e encaminhados",
          "Origem dos leads e interesse por tipo de veículo",
          "Método de pagamento e presença de veículo na troca",
          "Taxas de avanço entre etapas da jornada",
        ],
        mockup: <DashboardMockup />,
      },
      {
        label: "JORNADA",
        icone: Route,
        titulo: "Onde o cliente avança e onde ele para",
        descricao:
          "O hub não é só um atendente de IA. É uma ferramenta de diagnóstico da operação comercial inteira.",
        itens: [
          "Mapeamento completo: entrada do lead até o encaminhamento ao vendedor",
          "Identificação exata da etapa onde mais se perde intenção de compra",
          "Comparação de performance entre operações e abordagens",
          "Base para decidir os próximos passos de otimização",
        ],
        mockup: <JornadaMockup />,
      },
      {
        label: "MARKETING",
        icone: Target,
        titulo: "Dados comerciais alimentando a campanha",
        descricao:
          "A IA identifica quem só iniciou contato e quem realmente avançou. Esse sinal vira dado de qualidade pra Meta.",
        itens: [
          "Diferencia lead que apenas conversou de lead que qualificou",
          "Envia eventos de avanço real pra Meta, não só de geração de lead",
          "Marketing deixa de otimizar só para volume e passa a otimizar para avanço comercial",
          "Ciclo fechado: campanha gera lead, IA qualifica, dado volta pro marketing",
        ],
        mockup: <MarketingMockup />,
      },
      {
        label: "EXPANSÃO",
        icone: Rocket,
        titulo: "A OLX é o ponto de partida",
        descricao:
          "Validado o hub com a OLX, a Safe expande a inteligência pra WhatsApp e outros canais comerciais viáveis pro Grupo Vamos.",
        itens: [
          "WhatsApp: IA atendendo os leads que chegam diretamente pelo canal",
          "Outros canais comerciais integráveis, conforme viabilidade técnica",
          "Novas automações a partir dos gargalos identificados na operação",
          "Novos módulos no hub, conforme os dados revelarem oportunidades",
        ],
        mockup: <ExpansaoMockup />,
      },
    ],
  },

  jornada: {
    eyebrow: "IMPLEMENTAÇÃO",
    titulo: "Cada etapa entrega algo",
    tituloDestaque: "funcionando e validado pela operação",
    subtitulo:
      "Sem grande virada de chave no fim. Só entrega validada, etapa após etapa, até o hub cobrir toda a operação.",
    etapas: [
      {
        numero: 1,
        titulo: "Imersão",
        descricao:
          "Mapeamento das empresas, estados e unidades do Grupo Vamos, e levantamento técnico da integração com a OLX.",
      },
      {
        numero: 2,
        titulo: "Fundação",
        descricao:
          "Construção do hub, estruturação das operações na plataforma e configuração da IA pré-vendedora com o catálogo de veículos.",
      },
      {
        numero: 3,
        titulo: "Piloto",
        descricao:
          "Hub e IA ativados em uma operação piloto, com os fluxos de pré-venda e qualificação ajustados a partir do uso real.",
      },
      {
        numero: 4,
        titulo: "Painel completo",
        descricao:
          "Dashboard de métricas e mapeamento da jornada entram em operação para todas as empresas e estados do grupo.",
      },
      {
        numero: 5,
        titulo: "Ativação",
        descricao:
          "Hub liberado pra toda a operação do Grupo Vamos, com a estrutura pronta pra expansão a WhatsApp e outros canais.",
      },
    ],
  },

  investimento: {
    eyebrow: "O CUSTO DE NÃO TER",
    titulo: "Antes e depois do hub",
    subtitulo:
      "A operação comercial do Grupo Vamos antes de ter centralização, IA e dados conectados, e depois.",
    cenarioAtual: {
      titulo: "Cenário Atual",
      label: "HOJE",
      destaque: "Operação distribuída, sem visibilidade",
      subtitulo: "Leads espalhados, jornada invisível",
      items: [
        "Leads distribuídos entre empresas, estados e operações, sem uma visão única",
        "Pré-venda depende do vendedor, sem padrão entre unidades",
        "Ninguém enxerga onde o cliente abandona o processo comercial",
        "Marketing otimiza campanha sem saber quais leads realmente avançam",
      ],
    },
    cenarioFuturo: {
      titulo: "Cenário Grupo Vamos",
      label: "COM O HUB SAFE",
      destaque: "Operação centralizada e mensurável",
      subtitulo: "Hub, IA e dados conectados",
      items: [
        "Todos os leads da OLX centralizados em um único hub, por empresa, estado e unidade",
        "IA pré-vendedora qualifica o cliente e encaminha o vendedor com contexto pronto",
        "Jornada completa mapeada, com pontos de abandono visíveis",
        "Dados comerciais alimentando o marketing pra campanhas mais inteligentes",
      ],
    },
  },

  precos: {
    eyebrow: "INVESTIMENTO",
    titulo: "Estrutura comercial",
    planos: [
      {
        eyebrow: "IMPLEMENTAÇÃO",
        nome: "Construção do Hub",
        descricao:
          "Construção do hub, estruturação das operações do Grupo Vamos e configuração completa da IA pré-vendedora.",
        valor: "R$ 15.000",
        periodo: "pagamento único",
        rotuloValor: "implementação completa",
        itens: [
          "Construção do hub proprietário e estruturação das operações do Grupo Vamos na plataforma",
          "Integração inicial com a OLX",
          "Desenvolvimento e configuração da IA pré-vendedora",
          "Fluxos de pré-venda e qualificação de leads",
          "Encaminhamento automático para os vendedores responsáveis",
          "Dashboard de métricas e mapeamento da jornada de compra",
          "Estrutura inicial de dados para otimização de marketing",
          "Infraestrutura preparada para futuras integrações, como WhatsApp e outros canais",
        ],
        observacao:
          "Requer acesso à conta da OLX, dados das empresas, estados e unidades do grupo, e alinhamento inicial com o time comercial.",
      },
      {
        eyebrow: "RECORRÊNCIA",
        nome: "Operação do Hub",
        descricao:
          "Tudo que mantém o hub e a IA rodando, evoluindo e conectados à operação real do Grupo Vamos.",
        valor: "R$ 7.500",
        periodo: "/mês",
        rotuloValor: "mensalidade fixa",
        destaque: true,
        itens: [
          "Operação contínua da IA pré-vendedora e da infraestrutura do hub",
          "Monitoramento e manutenção da integração com a OLX",
          "Acompanhamento das métricas e evolução do mapeamento de jornada",
          "Ajustes na IA conforme o comportamento real dos leads",
          "Suporte contínuo à operação do Grupo Vamos",
          "Estrutura pronta pra expansão a novos canais e módulos, conforme o projeto evoluir",
        ],
        observacao:
          "Cobre operação e evolução dentro do escopo entregue. Expansão para novos canais, como WhatsApp, é orçada à parte quando ativada.",
      },
    ],
  },

  cta: {
    eyebrow: "PRÓXIMO PASSO",
    titulo: "Bora centralizar a jornada",
    tituloDestaque: "comercial do Grupo Vamos?",
    descricao:
      "Proposta com validade de 15 dias. Qualquer ponto do escopo pode ser ajustado antes da assinatura, é só chamar que a gente alinha.",
    botaoLabel: "Falar no WhatsApp",
    botaoLink:
      "https://wa.me/5527999584889?text=Ol%C3%A1!%20Quero%20falar%20sobre%20a%20proposta%20do%20hub%20Safe%20para%20o%20Grupo%20Vamos.",
  },
};
