export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  orientation: 'horizontal' | 'vertical';
  image: string;
  alt: string;
  technique: string;
  year: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  occasion: string;
  serviceDate: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'estudio', label: 'O Estúdio', href: '#estudio' },
  { id: 'galeria', label: 'Galeria', href: '#galeria' },
  { id: 'bia', label: 'Sobre a Bia', href: '#bia' },
  { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
];

export const FOOTER_LINKS: NavLinkItem[] = [
  { id: 'inicio', label: 'Início', href: '#inicio' },
  { id: 'estudio', label: 'O Estúdio', href: '#estudio' },
  { id: 'galeria', label: 'Galeria', href: '#galeria' },
  { id: 'bia', label: 'Sobre a Bia', href: '#bia' },
  { id: 'depoimentos', label: 'Depoimentos', href: '#depoimentos' },
  { id: 'noivas', label: 'Noivas', href: '#noivas' },
  { id: 'contato', label: 'Contato', href: '#contato' },
];

export const HERO_CONTENT = {
  kicker: 'Atendimento Privativo · Jardins, São Paulo',
  headline: 'Beleza atemporal desenhada sob medida para a sua luz.',
  subcopy:
    'No Atelier Bia, cada produção nasce da leitura minuciosa dos seus traços, da textura real da pele e da ocasião que pede presença inesquecível — sem excessos, sem máscaras, com acabamento impecável até o último brinde.',
  primaryCta: 'Agendar Horário',
  secondaryCta: 'Explorar Galeria',
  image: '/assets/aistudio/image_db8a49bd.png',
  imageAlt:
    'Noiva com pele iluminada, olhos esfumados em tons acetinados, lábios rosewood e buquê floral no Atelier Bia',
  highlights: [
    { label: 'Noivas & Madrinhas', detail: 'Teste personalizado e protocolo de longa duração' },
    { label: 'Gala & Tapete Vermelho', detail: 'Acabamento fotográfico resistente à luz de flash' },
    { label: 'Editorial & Campanhas', detail: 'Direção de beleza sob medida para imagem e vídeo' },
  ],
};

export const ABOUT_CONTENT = {
  kicker: 'O Estúdio',
  title: 'Um refúgio silencioso onde técnica apurada encontra sofisticação natural.',
  paragraphs: [
    'Idealizado pela maquiadora Bia, o Atelier Bia nasceu com um propósito claro: substituir produções padronizadas por uma experiência íntima, calma e profundamente personalizada.',
    'Em nossa sala reservada nos Jardins, trabalhamos sob iluminação natural calibrada e curadoria rigorosa de fórmulas internacionais de alta performance. O resultado é uma pele viva, respirável e luminosa que respeita quem você é — e permanece intacta por mais de dezesseis horas.',
  ],
  image: '/src/assets/images/studio_atelier_interior_vertical_1795812817896.jpg',
  imageAlt:
    'Interior arquitetônico do Atelier Bia com bancada em travertino, espelho com moldura em latão e luz natural suave',
  pillars: [
    {
      index: '01',
      title: 'Visagismo & Luz Natural',
      description: 'Leitura anatômica do rosto e subtom antes da escolha de cada pigmento.',
    },
    {
      index: '02',
      title: 'Curadoria de Alta Costura',
      description: 'Séruns, texturas cremosas e pigmentos selecionados para conforto e fixação.',
    },
    {
      index: '03',
      title: 'Reserva Exclusiva',
      description: 'Um atendimento por vez, sem pressa, com ambiente climatizado e privativo.',
    },
  ],
};

export const BIA_CONTENT = {
  kicker: 'A Fundadora',
  title: 'Conheça a Bia: sensibilidade artística e atendimento VIP em cada detalhe.',
  paragraphs: [
    'Casada com o empresário Guilherme, Bia construiu sua trajetória unindo disciplina técnica, olhar apurado para proporções e uma paixão genuína por revelar a beleza autêntica de cada mulher.',
    'À frente do Atelier Bia, ela conduz cada atendimento pessoalmente com o rigor de quem domina tanto a preparação de pele quanto a durabilidade sob luz real e flashes. Mais do que maquiar, Bia oferece um atendimento verdadeiramente VIP: horário reservado exclusivamente para você, escuta atenta, consultoria de estilo e um cuidado acolhedor que transforma a produção em um momento de tranquilidade e confiança.',
  ],
  image: '/assets/aistudio/image_58b88df5.png',
  imageAlt: 'Bia ao lado do marido Guilherme em momento descontraído ao ar livre',
  highlights: [
    {
      title: 'Profissionalismo & Precisão',
      description:
        'Domínio técnico em pele natural de longa duração, visagismo e acabamento fotográfico sem peso.',
    },
    {
      title: 'Experiência VIP Exclusiva',
      description:
        'Acompanhamento próximo desde o primeiro contato, com recepção privativa e atenção integral.',
    },
  ],
};

// Column 1 pairs [Horizontal 4:3] + [Vertical 3:4]
// Column 2 pairs [Vertical 3:4] + [Horizontal 4:3]
// Mathematically identical column heights with intentional asymmetric split line.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'noiva-luz-dourada',
    title: 'Pele Translúcida & Brilho de Seda',
    category: 'Noivas',
    orientation: 'horizontal',
    image: '/src/assets/images/gallery_bridal_editorial_1795812233096.jpg',
    alt: 'Maquiagem de noiva com pele acetinada luminosa e olhos em tom champanhe suave',
    technique: 'Hidratação em camadas, véu de base mineral e iluminação champanhe nos olhos.',
    year: '2026',
  },
  {
    id: 'veludo-bordeaux',
    title: 'Veludo Bordeaux & Contorno Esculpido',
    category: 'Gala & Noite',
    orientation: 'vertical',
    image: '/src/assets/images/gallery_burgundy_glam_1795812233799.jpg',
    alt: 'Retrato vertical de beleza com batom vinho profundo aveludado e pele acetinada',
    technique: 'Pele cetim de alta resistência combinada a lábios burgundy de precisão arquitetônica.',
    year: '2026',
  },
  {
    id: 'precisao-backstage',
    title: 'Acabamento de Ateliê em Movimento',
    category: 'Editorial',
    orientation: 'vertical',
    image: '/src/assets/images/gallery_editorial_backstage_1795812234330.jpg',
    alt: 'Maquiadora aplicando iluminador perolado com pincel fino de cerdas naturais',
    technique: 'Construção progressiva com pincéis artesanais para zero acúmulo em câmera 4K.',
    year: '2026',
  },
  {
    id: 'curadoria-pigmentos',
    title: 'Ritual de Texturas & Pigmentos',
    category: 'Bastidores',
    orientation: 'horizontal',
    image: '/src/assets/images/gallery_clean_beauty_flatlay_1795812234661.jpg',
    alt: 'Composição minimalista de pincéis artesanais, sérum facial e pigmentos vinho e taupe sobre travertino',
    technique: 'Harmonização personalizada de pigmentos cremosos e séruns botânicos antes da aplicação.',
    year: '2026',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'camila-monteiro',
    quote:
      'Eu tinha receio de me olhar no espelho no dia do meu casamento e não me reconhecer. A Bia criou uma pele tão leve e radiante que chorei na cerimônia, dancei até de madrugada e a maquiagem seguiu impecável nas fotos.',
    author: 'Camila Monteiro',
    occasion: 'Noiva · Cerimônia ao ar livre',
    serviceDate: 'Outubro de 2026',
  },
  {
    id: 'beatriz-almeida',
    quote:
      'O silêncio do estúdio e a precisão no atendimento VIP fazem toda a diferença. Para o jantar de gala da nossa fundação, pedi elegância sem exageros: recebi elogios discretos a noite inteira e nenhuma marcação nas linhas de expressão.',
    author: 'Beatriz Almeida Prado',
    occasion: 'Gala Beneficente · Diretora Cultural',
    serviceDate: 'Setembro de 2026',
  },
  {
    id: 'larissa-ferraz',
    quote:
      'Contratamos o Atelier Bia para nossa campanha de joalheria. O domínio de luz e textura em close-up reduziu nosso tempo de pós-produção pela metade, mantendo a naturalidade absoluta da pele das modelos.',
    author: 'Larissa Ferraz',
    occasion: 'Diretora de Arte · Produção Editorial',
    serviceDate: 'Agosto de 2026',
  },
];

export const BRIDAL_VIDEO_CONTENT = {
  kicker: 'Produção de Noivas',
  title: 'A arte de preparar uma noiva para brilhar em cada registro.',
  paragraphs: [
    'Do primeiro traço ao acabamento final, a maquiagem de noiva assinada pela Bia é construída para resistir à emoção da cerimônia, aos abraços e às horas de festa com leveza e naturalidade absoluta.',
    'Unindo preparação profunda de pele, pontos de luz estratégicos e produtos de alta fixação, cada produção respeita a identidade da noiva e entrega um visual sofisticado tanto ao vivo quanto sob as lentes.',
  ],
  ctaLabel: 'Reservar Atendimento de Noiva',
  videoTitle: 'Produção de maquiagem para noiva por Bia — Atelier Bia',
  videoSrc: '/assets/aistudio/bia-maquiadora-noiva_8b9b5699.mp4',
};

export const SERVICE_OPTIONS = [
  'Maquiagem de Noiva & Teste Exclusivo',
  'Produção Social / Evento de Gala',
  'Editorial, Campanha ou Ensaio',
  'Consultoria Privativa de Automaquiagem',
];
