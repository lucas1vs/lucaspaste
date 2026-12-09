/* ==========================================================================
   Portfólio Lucas Domingos
   Conteúdo editável fica no topo (CONFIG, ARCH_MAPS, TECH_GROUPS e PROJECTS).
   O restante do arquivo só monta a página e cuida das interações.
   ========================================================================== */
'use strict';

/* ---------- Conteúdo ---------- */

const CONFIG = {
  github: 'https://github.com/lucas1vs',
  linkedin: 'https://www.linkedin.com/in/lucasdomingosdev/',
  whatsapp: { number: '5561999900128', display: '(61) 99990-0128' },
  // Preencha para exibir o e-mail na seção de contato, ex.: 'lucas@exemplo.com'
  email: '',
};

// Mapa de arquitetura do painel do topo, montado a partir da estrutura real de cada repositório.
// status: 'done' (implementado), 'planned' (planejado/conceitual) ou 'actor' (quem usa o sistema).
// chips marcados com '~' no início aparecem tracejados (planejados).
const ARCH_MAPS = {
  clinicagent: {
    label: 'ClinicAgent',
    repo: 'https://github.com/lucas1vs/ClinicAgent',
    system: 'ClinicAgent.sln · .NET 10',
    entry: [
      { icon: 'user', name: 'Paciente', sub: 'ou familiar autorizado', status: 'actor', tag: 'ator',
        info: 'Quem inicia o fluxo: o paciente, ou um familiar autorizado, quer marcar, remarcar ou cancelar uma consulta.' },
      { icon: 'chat', name: 'WhatsApp / Agente de IA', sub: 'interpreta a intenção da mensagem', status: 'planned', tag: 'em desenvolvimento',
        info: 'Em desenvolvimento: o agente vai entender a mensagem e chamar a API. A IA interpreta; quem valida e grava é o sistema.' },
    ],
    layers: [
      { icon: 'api', name: 'ASP.NET Core API', sub: 'entrada e processamento das requisições', chips: ['Controllers', 'DTOs', 'Swagger'],
        info: 'Recebe as requisições de clínica, serviços, profissionais, agenda, pacientes e consultas, e converte erros em respostas HTTP.' },
      { icon: 'flow', name: 'Application', sub: 'casos de uso', chips: ['Agendar', 'Remarcar', 'Cancelar', 'Validadores'],
        info: 'Orquestra cada caso de uso (agendar, remarcar, cancelar, confirmar) e valida a entrada com FluentValidation.' },
      { icon: 'core', name: 'Domain', sub: 'entidades, políticas e regras de negócio', chips: ['Appointment', 'Patient', 'SchedulingPolicy', 'Cpf'], core: true,
        info: 'O centro do sistema: entidades e políticas como antecedência mínima, reserva de 30 minutos e prazo de 4 horas para mudanças.' },
      { icon: 'plug', name: 'Infrastructure', sub: 'persistência e integrações externas', chips: ['EF Core', 'Repositórios', 'Google Agenda', 'E-mail', 'Jobs'],
        info: 'Implementa o acesso a dados com EF Core, a integração com o Google Agenda, o envio de e-mail e as tarefas agendadas.' },
    ],
    externals: [
      { icon: 'db', name: 'SQL Server', sub: 'dados e migrations', status: 'done', tag: 'implementado',
        info: 'Banco relacional com migrations. Um índice único impede duas consultas ativas no mesmo horário para o mesmo profissional.' },
      { icon: 'calendar', name: 'Google Calendar', sub: 'agenda de cada profissional', status: 'done', tag: 'implementado',
        info: 'Fonte da verdade dos horários ocupados. Consultas marcadas viram eventos e cancelamentos removem o evento.' },
    ],
  },
  pfm: {
    label: 'PFM',
    repo: 'https://github.com/lucas1vs/PFM',
    system: 'PFM.slnx · .NET 11',
    entry: [
      { icon: 'wallet', name: 'Registro financeiro', sub: 'receita, despesa ou transferência', status: 'planned', tag: 'planejado',
        info: 'Planejado: os lançamentos financeiros ainda não têm endpoints. Hoje a API expõe a autenticação.' },
    ],
    layers: [
      { icon: 'api', name: 'ASP.NET Core API', sub: 'entrada e processamento das requisições', chips: ['Autenticação', 'Erros HTTP', '~Lançamentos'],
        info: 'Hoje expõe a autenticação (cadastro, login com código por e-mail, CSRF e limite de requisições). Os endpoints financeiros estão planejados.' },
      { icon: 'flow', name: 'Application', sub: 'casos de uso', chips: ['Regras de autenticação', 'Validadores', '~Casos de uso financeiros'],
        info: 'Concentra os contratos e regras de autenticação. Os casos de uso de fontes, categorias e lançamentos são as próximas etapas.' },
      { icon: 'core', name: 'Domain', sub: 'conceitos do domínio financeiro', chips: ['Fontes de saldo', 'Categorias', 'Arquivar, nunca apagar', '~Receitas e despesas', '~Recorrentes e parceladas'], core: true,
        info: 'Fontes de saldo e categorias de receita e despesa já estão modeladas, com suas regras. Lançamentos, recorrências e parcelas estão planejados.' },
      { icon: 'plug', name: 'Infrastructure', sub: 'persistência e serviços', chips: ['EF Core', 'Identity', 'E-mail', 'Filtro por usuário'],
        info: 'EF Core com filtro global por usuário, ASP.NET Core Identity e envio de e-mail por SMTP.' },
    ],
    externals: [
      { icon: 'db', name: 'SQL Server', sub: 'dados em decimal(18,2)', status: 'done', tag: 'implementado',
        info: 'Banco relacional em Docker, com migrations e testes de integração contra um SQL Server real.' },
    ],
  },
};

// Tecnologias por área. "note" diz onde ou como aparece, sem indicar nível de domínio.
const TECH_GROUPS = [
  {
    title: 'Backend',
    icon: 'server',
    items: [
      { name: 'C#', note: 'linguagem principal' },
      { name: '.NET', note: 'versões 10 e 11' },
      { name: 'ASP.NET Core', note: 'Web APIs' },
      { name: 'APIs REST', note: 'rotas versionadas' },
    ],
  },
  {
    title: 'Banco de dados',
    icon: 'database',
    items: [
      { name: 'SQL Server', note: 'modelagem relacional' },
      { name: 'Entity Framework Core', note: 'Code First e migrations' },
    ],
  },
  {
    title: 'Ferramentas e qualidade',
    icon: 'tool',
    items: [
      { name: 'Git', note: 'versionamento' },
      { name: 'GitHub', note: 'pull requests e Actions' },
      { name: 'Docker', note: 'ambiente local' },
      { name: 'xUnit', note: 'testes automatizados' },
    ],
  },
];

// Para adicionar uma captura de tela, salve em assets/img/ e preencha "image".
const PROJECTS = [
  {
    id: 'clinicagent',
    name: 'ClinicAgent',
    kicker: 'Automação de agendamentos',
    status: 'Em desenvolvimento',
    statusKind: 'active',
    description: 'Sistema de automação de agendamentos para clínicas utilizando inteligência artificial e WhatsApp.',
    visual: 'flow',
    image: '',
    highlights: [
      ['C# e .NET', 'com ASP.NET Core Web API para clínica, serviços, profissionais, agenda e consultas.'],
      ['SQL Server e Entity Framework Core', 'com migrations e restrições no banco, como impedir duas consultas no mesmo horário.'],
      ['Regras de negócio para agendamentos:', 'antecedência mínima, reserva temporária, prazo para cancelar e limite de remarcações.'],
      ['Integrações externas:', 'Google Agenda de cada profissional e envio de e-mail.'],
      ['Segurança e privacidade:', 'CPF guardado criptografado e respostas que não revelam se alguém já tem cadastro.'],
    ],
    done: [
      'API com os casos de uso de agendamento',
      'Regras de agendamento e remarcação',
      'Integração com o Google Agenda',
      'Cadastro com confirmação de e-mail',
      'Testes automatizados com xUnit',
    ],
    next: ['Integração com o WhatsApp', 'Interpretação das mensagens com IA'],
    stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Docker', 'xUnit'],
    repo: 'https://github.com/lucas1vs/ClinicAgent',
  },
  {
    id: 'pfm',
    name: 'PFM',
    kicker: 'Personal Finance Manager',
    status: 'Em estruturação',
    statusKind: 'early',
    description: 'Projeto de gerenciamento financeiro pessoal, com foco na organização de receitas, despesas e acompanhamento financeiro.',
    visual: 'domain',
    image: '',
    highlights: [
      ['C# e .NET', 'com ASP.NET Core Web API e arquitetura em camadas.'],
      ['Entity Framework Core e SQL Server', 'com Fluent API, migrations e filtro por usuário em todas as consultas.'],
      ['Modelagem de domínio:', 'fontes financeiras e categorias com invariantes protegidas nas próprias entidades.'],
      ['Regras de negócio financeiras:', 'dinheiro em decimal, saldo calculado pelo histórico e nada apagado, só arquivado ou estornado.'],
    ],
    done: [
      'Estrutura em camadas',
      'Modelo de fontes e categorias',
      'Autenticação com Identity',
      'Isolamento de dados por usuário',
      'Testes e CI no GitHub Actions',
    ],
    next: ['Receitas, despesas e transferências', 'Despesas recorrentes e parceladas', 'Saldo e resumo mensal', 'Relatórios financeiros'],
    stack: ['C#', '.NET 11', 'ASP.NET Core', 'EF Core', 'SQL Server', 'Identity', 'xUnit', 'Testcontainers'],
    repo: 'https://github.com/lucas1vs/PFM',
  },
];

/* ---------- Ícones ---------- */

const svg = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
const ICONS = {
  server: svg('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>'),
  database: svg('<ellipse cx="12" cy="5.5" rx="8" ry="2.5"/><path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5"/>'),
  tool: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>'),
  spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'),
  code: svg('<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>'),
  calendar: svg('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3"/>'),
  chat: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h6M9 14h4"/>'),
  api: svg('<path d="M4 7h16M4 12h16M4 17h10"/><circle cx="18" cy="17" r="2"/>'),
  flow: svg('<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M6.5 10v4a3 3 0 0 0 3 3H14"/>'),
  core: svg('<path d="M12 2l8.5 5v10L12 22l-8.5-5V7z"/><path d="M12 22V12M20.5 7L12 12 3.5 7"/>'),
  plug: svg('<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>'),
  db: svg('<ellipse cx="12" cy="5.5" rx="8" ry="2.5"/><path d="M4 5.5v13c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-13M4 12c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5"/>'),
  wallet: svg('<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2M7 3h10"/>'),
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.4V17h16V7.4l-8 5.3-8-5.3zM5.6 7l6.4 4.3L18.4 7H5.6z"/></svg>',
};

/* ---------- Utilitários ---------- */

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const list = (items, render) => items.map(render).join('');
const externalAttrs = 'target="_blank" rel="noopener noreferrer"';

/* ---------- Componentes ---------- */

const ArchNode = (node, layer = false) => {
  const status = layer ? 'done' : node.status;
  const cls = ['arch-node', status === 'planned' ? 'arch-node--planned' : '', status === 'actor' ? 'arch-node--actor' : '', node.core ? 'arch-node--core' : ''].join(' ').trim();
  const chips = node.chips
    ? `<span class="arch-chips">${list(node.chips, (c) => c.startsWith('~') ? `<span class="is-planned">${esc(c.slice(1))}</span>` : `<span>${esc(c)}</span>`)}</span>`
    : '';
  return `<button type="button" class="${cls}" data-info="${esc(node.info)}" data-name="${esc(node.name)}">
      <span class="arch-ico">${ICONS[node.icon]}</span>
      <span><span class="arch-name">${esc(node.name)}</span><span class="arch-sub">${esc(node.sub)}</span></span>
      ${node.tag ? `<span class="arch-tag">${esc(node.tag)}</span>` : ''}
      ${chips}
    </button>`;
};

const ArchLink = (planned = false, split = false) =>
  `<div class="arch-link${planned ? ' arch-link--planned' : ''}${split ? ' arch-link--split' : ''}" aria-hidden="true"></div>`;

const ArchMap = (map) => {
  const entryPlanned = map.entry.some((n) => n.status === 'planned');
  const entry = map.entry.length > 1
    ? `<div class="arch-row">${map.entry.map((n) => ArchNode(n)).join('<span class="arch-hlink" aria-hidden="true"></span>')}</div>${ArchLink(entryPlanned)}`
    : ArchNode(map.entry[0]) + ArchLink(entryPlanned);
  const layers = map.layers.map((n, i) => ArchNode(n, true) + (i < map.layers.length - 1 ? ArchLink() : '')).join('');
  return `
    ${entry}
    <div class="arch-system">
      <span class="arch-system-label">${esc(map.system)}</span>
      ${layers}
    </div>
    ${ArchLink(false, map.externals.length > 1)}
    <div class="arch-ext${map.externals.length > 1 ? ' arch-ext--multi' : ''}" style="--cols:${map.externals.length}">${list(map.externals, (n) => ArchNode(n))}</div>`;
};

const TechGroup = (group, i) => `
  <div class="card stack-group reveal" style="--delay:${i * 0.08}s">
    <header><span class="icon">${ICONS[group.icon]}</span><h3>${esc(group.title)}</h3></header>
    <ul class="stack-list">${list(group.items, (t) => `<li><b>${esc(t.name)}</b><span>${esc(t.note)}</span></li>`)}</ul>
  </div>`;

// Visual do ClinicAgent: conversa de exemplo passando pelo agente e pelas regras do sistema
const FlowVisual = () => {
  const step = (done, icon, title, tag, body) => `
    <li class="flow-step${done ? ' is-done' : ''}">
      <span class="flow-node">${ICONS[icon]}</span>
      <div>
        <div class="flow-head"><b>${title}</b><span class="flow-tag">${tag}</span></div>
        ${body}
      </div>
    </li>`;
  return `
    <ol class="flow">
      ${step(false, 'user', 'Paciente', 'WhatsApp, em desenvolvimento', '<span class="bubble">Oi! Quero remarcar minha consulta para quinta às 14h.</span>')}
      ${step(false, 'spark', 'Agente de IA', 'em desenvolvimento', '<span class="intent">intenção: remarcar · novo horário: quinta 14:00</span>')}
      ${step(true, 'code', 'Sistema .NET', 'implementado', `<ul class="rules">
          <li>Faltam mais de 4 horas para a consulta atual</li>
          <li>Novo horário com 5 horas de antecedência</li>
          <li>Limite de 2 remarcações no dia respeitado</li>
          <li>Horário livre no expediente e na agenda</li>
        </ul>`)}
      ${step(true, 'calendar', 'Google Agenda', 'implementado', '<span class="bubble bubble--out">Consulta remarcada para quinta, 14h. O evento foi atualizado na agenda.</span>')}
    </ol>
    <p class="visual-caption">Conversa de exemplo. O sistema já aplica as regras e sincroniza a agenda; WhatsApp e IA estão em desenvolvimento.</p>`;
};

// Visual do PFM: modelo de domínio já implementado + prévia do painel planejado
const DomainVisual = () => `
  <div class="domain">
    <div class="entity">
      <div class="entity-head">FinancialSource<span>fonte</span></div>
      <ul><li>Conta bancária</li><li>Carteira</li><li>Vale-refeição e vale-alimentação</li><li>Vale-transporte</li><li>Outras</li></ul>
    </div>
    <div class="entity">
      <div class="entity-head">Category<span>2 níveis</span></div>
      <ul>
        <li>Salário <span class="kind kind--in">receita</span></li>
        <li>Alimentação <span class="kind kind--out">despesa</span></li>
        <li class="sub">Mercado</li>
        <li>Moradia <span class="kind kind--out">despesa</span></li>
        <li class="sub">Aluguel</li>
      </ul>
    </div>
    <div class="entity entity--wide">
      <div class="entity-head">Regras do domínio<span>implementadas</span></div>
      <ul>
        <li>Nome único por nível, sem diferenciar maiúsculas</li>
        <li>Fontes e categorias são arquivadas, nunca apagadas</li>
        <li>Cada registro pertence a um usuário</li>
      </ul>
    </div>
  </div>
  <div class="preview" aria-label="Prévia do resumo mensal planejado">
    <div class="preview-head"><b>Resumo mensal</b><span class="status status--early">planejado</span></div>
    <div class="bars">
      <div class="bar">Moradia<i style="--w:78%"></i></div>
      <div class="bar">Alimentação<i style="--w:54%"></i></div>
      <div class="bar">Transporte<i style="--w:31%"></i></div>
      <div class="bar">Lazer<i style="--w:18%"></i></div>
    </div>
  </div>
  <p class="visual-caption">Fontes e categorias já existem no domínio (as categorias acima são exemplos). O resumo mensal é uma prévia do que está planejado, com valores ilustrativos.</p>`;

const VISUALS = { flow: FlowVisual, domain: DomainVisual };

const ProjectCase = (p) => `
  <article class="case reveal" id="projeto-${esc(p.id)}">
    <header class="case-head">
      <div>
        <div class="case-kicker">${esc(p.kicker)}</div>
        <div class="case-title"><h3>${esc(p.name)}</h3><span class="status${p.statusKind === 'early' ? ' status--early' : ''}">${esc(p.status)}</span></div>
        <p class="case-desc">${esc(p.description)}</p>
      </div>
      <a class="btn" href="${esc(p.repo)}" ${externalAttrs}>${ICONS.github}Repositório</a>
    </header>
    <div class="case-body">
      <div class="case-visual">
        ${VISUALS[p.visual]()}
        ${p.image ? `<figure class="shot"><img src="${esc(p.image)}" alt="Tela do ${esc(p.name)}" loading="lazy"></figure>` : ''}
      </div>
      <div class="case-info">
        <h4>Destaques</h4>
        <ul class="points">${list(p.highlights, ([title, text]) => `<li><b>${esc(title)}</b> ${esc(text)}</li>`)}</ul>
        <h4>Estágio atual</h4>
        <div class="progress-cols">
          <div><span class="progress-label">Já implementado</span><ul class="check check--done">${list(p.done, (i) => `<li>${esc(i)}</li>`)}</ul></div>
          <div><span class="progress-label progress-label--next">Próximas etapas</span><ul class="check check--next">${list(p.next, (i) => `<li>${esc(i)}</li>`)}</ul></div>
        </div>
        <div class="case-foot">
          <ul class="tags">${list(p.stack, (t) => `<li>${esc(t)}</li>`)}</ul>
        </div>
      </div>
    </div>
  </article>`;

const contactItems = () => {
  const items = [
    { icon: 'github', label: 'GitHub', text: 'github.com/lucas1vs', href: CONFIG.github, external: true },
    { icon: 'linkedin', label: 'LinkedIn', text: 'in/lucasdomingosdev', href: CONFIG.linkedin, external: true },
    { icon: 'whatsapp', label: 'WhatsApp', text: CONFIG.whatsapp.display, href: `https://wa.me/${CONFIG.whatsapp.number}`, external: true },
  ];
  if (CONFIG.email) items.push({ icon: 'email', label: 'E-mail', text: CONFIG.email, href: `mailto:${CONFIG.email}` });
  return items;
};

const ContactItem = (item, i) => `
  <a class="card contact-item reveal" style="--delay:${i * 0.06}s" href="${esc(item.href)}" ${item.external ? externalAttrs : ''}>
    ${ICONS[item.icon]}
    <span><small>${esc(item.label)}</small><b>${esc(item.text)}</b></span>
    <span class="arrow" aria-hidden="true">→</span>
  </a>`;

/* ---------- Renderização ---------- */

const render = () => {
  document.getElementById('stack-groups').innerHTML = list(TECH_GROUPS, TechGroup);
  document.getElementById('case-list').innerHTML = list(PROJECTS, ProjectCase);
  document.getElementById('contact-list').innerHTML = list(contactItems(), ContactItem);
  document.getElementById('year').textContent = new Date().getFullYear();
};

/* ---------- Interações ---------- */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const setupNav = () => {
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = [...document.querySelectorAll('.nav-links a')];

  const close = () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(nav.classList.toggle('is-open'))));
  links.forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Destaca no menu a seção que está no meio da tela
  const setActive = (id) => links.forEach((a) => {
    const on = a.getAttribute('href') === `#${id}`;
    a.classList.toggle('is-active', on);
    if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
  if (!('IntersectionObserver' in window)) return;
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean).forEach((s) => sectionObserver.observe(s));
};

const setupReveal = () => {
  const items = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => revealObserver.observe(el));
};

// Painel do topo: mapa de arquitetura que alterna entre ClinicAgent e PFM
const setupArchMap = () => {
  const tabs = [...document.querySelectorAll('.tree-tab')];
  const wrap = document.getElementById('arch-map');
  const info = document.getElementById('arch-info');
  const link = document.getElementById('repo-link');
  const title = document.getElementById('repo-title');
  const defaultInfo = info.innerHTML;
  let current = null;

  const describe = (btn) => {
    wrap.querySelectorAll('.arch-node').forEach((n) => n.classList.toggle('is-active', n === btn));
    info.innerHTML = btn ? `<b>${esc(btn.dataset.name)}:</b> ${esc(btn.dataset.info)}` : defaultInfo;
  };

  const paint = (key) => {
    const map = ARCH_MAPS[key];
    wrap.innerHTML = ArchMap(map);
    title.textContent = `arquitetura · ${map.label}`;
    link.href = map.repo;
    link.textContent = `Ver ${map.label} no GitHub →`;
    describe(null);
  };

  const show = (key) => {
    if (key === current) return;
    current = key;
    tabs.forEach((t) => { const on = t.dataset.repo === key; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    if (reduceMotion || !wrap.innerHTML) { paint(key); return; }
    wrap.classList.add('is-switching');
    setTimeout(() => { paint(key); wrap.classList.remove('is-switching'); }, 200);
  };

  wrap.addEventListener('mouseover', (e) => { const b = e.target.closest('.arch-node'); if (b) describe(b); });
  wrap.addEventListener('mouseleave', () => describe(null));
  wrap.addEventListener('focusin', (e) => { const b = e.target.closest('.arch-node'); if (b) describe(b); });
  wrap.addEventListener('click', (e) => { const b = e.target.closest('.arch-node'); if (b) describe(b); });

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.dataset.repo));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      show(next.dataset.repo);
    });
  });
  show('clinicagent');
};

render();
setupNav();
setupReveal();
setupArchMap();
