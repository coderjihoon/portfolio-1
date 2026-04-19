import type {
  CompanyLogo,
  ContactConfig,
  HeroContent,
  HighlightItem,
  NavItem,
  SocialLink,
  WorkCard,
  WorkSection,
} from "@/types/site";

export const navItems: NavItem[] = [
  { label: "Jiho Han", href: "/" },
  { label: "주요 성과", href: "#Highlights" },
  { label: "프로젝트", href: "/work" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jonnyczar/",
    external: true,
  },
  { label: "문의하기", href: "#Contact" },
];

export const heroContent: HeroContent = {
  headline: "브랜드의 성장을\n시각화하는\n마케팅 기반 웹디자이너.",
  subcopy: "12년차 디자이너로, 서울을 기반으로 활동하고 있습니다.",
  imageSrc: "/assets/jonnyczar/hero/korean-hero-2.png",
  imageAlt: "지호 한 인물 사진",
};

export const socialLinks: SocialLink[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jonnyczar/",
    iconSrc: "/assets/jonnyczar/social/linkedin.svg",
  },
  {
    name: "Behance",
    href: "https://www.behance.net/jonnyczar",
    iconSrc: "/assets/jonnyczar/social/behance.svg",
  },
  {
    name: "Medium",
    href: "https://medium.com/@jonnyczar",
    iconSrc: "/assets/jonnyczar/social/medium.svg",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/jonnyczar",
    iconSrc: "/assets/jonnyczar/social/twitter.svg",
  },
];

export const companyLogos: CompanyLogo[] = [
  {
    name: "ContentSquare",
    href: "https://contentsquare.com/",
    logoSrc: "/assets/jonnyczar/logos/contentsquare.svg",
  },
  {
    name: "Hotjar",
    href: "https://www.hotjar.com/pt-BR/",
    logoSrc: "/assets/jonnyczar/logos/hotjar.svg",
  },
  {
    name: "N26",
    href: "https://n26.com/en-de",
    logoSrc: "/assets/jonnyczar/logos/n26.svg",
  },
  {
    name: "Itaú",
    href: "https://www.itau.com.br/",
    logoSrc: "/assets/jonnyczar/logos/itau.webp",
    logoWidth: 44,
  },
  {
    name: "Solo",
    href: "https://www.solopropaganda.com.br/",
    logoSrc: "/assets/jonnyczar/logos/solo.svg",
  },
  {
    name: "Pepper",
    href: "https://pepper.com/",
    logoSrc: "/assets/jonnyczar/logos/pepper.svg",
  },
];

export const highlights: HighlightItem[] = [
  {
    id: "apple-editors-choice",
    title: "Apple Editors' Choice",
    description:
      "Worldpackers는 Apple이 선정한 브라질 대표 혁신 앱 중 하나로 소개되며, App Store 전 세계 에디토리얼에 피처드되었습니다.",
    href: "/project/worldpackers-app",
    iconSrc: "/assets/jonnyczar/highlights/apple.svg",
  },
  {
    id: "app-of-the-day",
    title: "App of the Day — App Store",
    description:
      "Worldpackers는 뛰어난 사용자 경험과 커뮤니티 중심 기능을 바탕으로 App Store 여행 카테고리에서 주목받았습니다.",
    href: "/project/worldpackers-app",
    iconSrc: "/assets/jonnyczar/highlights/app-store.svg",
  },
  {
    id: "ux-collective",
    title: "Featured in UX Collective — Essential Portfolios",
    description:
      "구조, 명확성, 그리고 제품 스토리텔링 측면에서 모범적인 포트폴리오로 소개되었습니다.",
    href: "https://uxdesign.cc/50-essential-ux-portfolios-2019-edition-38d87fccd998",
    iconSrc: "/assets/jonnyczar/highlights/ux-collective.svg",
    external: true,
  },
  {
    id: "n26",
    title: "Pushing Europe's banking further",
    description:
      "N26에서 Home과 Transactions 영역을 담당한 Senior Product Designer로 일했습니다.",
    href: "/project/n26-transactions",
    iconSrc: "/assets/jonnyczar/highlights/n26.png",
  },
  {
    id: "podcast",
    title: "Speaker — Produto Pelo Mundo Podcast",
    description:
      "해외에서 제품을 만드는 브라질 디자이너로서의 경험과 도전에 대해 이야기했습니다.",
    href: "http://tun.in/tkXeMC",
    iconSrc: "/assets/jonnyczar/highlights/podcast.svg",
    external: true,
  },
  {
    id: "ila",
    title: "Speaker — Interaction Latin America",
    description:
      "250명 이상의 디자이너와 함께 브라질 최대 은행 중 하나의 서비스를 설계한 경험을 공유했습니다.",
    href: "https://www.interactionlatinamerica.com/",
    iconSrc: "/assets/jonnyczar/highlights/ila.svg",
    external: true,
  },
  {
    id: "ux-speed-dating",
    title: "Host & Speaker — UX Speed Dating",
    description:
      "100명 이상의 참가자와 함께 3시간 동안 워크숍과 사용성 세션을 진행했습니다.",
    href: "/project/ux-speed-dating",
    iconSrc: "/assets/jonnyczar/highlights/uxsd.svg",
  },
  {
    id: "brand-assets",
    title: "Brand Asset Management",
    description:
      "10만 명 규모의 임직원이 Itaú 브랜드 자산에 접근하는 방식을 처음부터 다시 설계했습니다.",
    href: "/project/itau-brand-assets",
    iconSrc: "/assets/jonnyczar/cards/itau-app.png",
  },
];

export const workSections: WorkSection[] = [
  { id: "case-studies", title: "케이스 스터디", category: "case-study" },
  { id: "articles", title: "아티클", category: "article" },
  { id: "side-projects", title: "사이드 프로젝트", category: "side-project" },
  { id: "events", title: "강연 및 활동", category: "event" },
];

export const workCards: WorkCard[] = [
  {
    id: "n26-transactions",
    sectionId: "case-studies",
    category: "case-study",
    title: "N26 Transactions",
    subtitle: "유럽 핵심 금융 여정 중 하나를 다시 설계한 프로젝트",
    description:
      "계좌 개요와 거래 흐름을 재설계해 이해도를 높이고 일상 사용성을 강화했습니다.",
    href: "/project/n26-transactions",
    imageSrc: "/assets/jonnyczar/highlights/ui1.jpeg",
    theme: "dark",
    stats: [
      { label: "영향 사용자", value: "+8M" },
      { label: "과업 완료율", value: "+19%" },
    ],
  },
  {
    id: "worldpackers",
    sectionId: "case-studies",
    category: "case-study",
    title: "Worldpackers App",
    subtitle: "커뮤니티 중심의 여행 UX를 확장하다",
    description:
      "온보딩부터 전환까지, 여행자의 신뢰와 행동 전환을 높이는 경험을 설계했습니다.",
    href: "/project/worldpackers-app",
    imageSrc: "/assets/jonnyczar/highlights/ui3.jpeg",
    theme: "default",
    stats: [
      { label: "스토어 성과", value: "App of the Day" },
      { label: "디자인 기간", value: "6개월" },
    ],
  },
  {
    id: "bookify",
    sectionId: "case-studies",
    category: "case-study",
    title: "Bookify",
    subtitle: "탐색 경험과 결제 전환을 개선한 설계",
    description:
      "탐색부터 예약까지의 여정을 전면 개편하고 추천 경험을 강화했습니다.",
    href: "/project/bookify",
    imageSrc: "/assets/jonnyczar/highlights/ui2.jpeg",
    theme: "blue",
    stats: [
      { label: "고객 수", value: "+12M" },
      { label: "월 방문자 수", value: "+51M" },
    ],
  },
  {
    id: "pepper",
    sectionId: "case-studies",
    category: "case-study",
    title: "Pepper deals",
    subtitle: "더 현명한 소비를 돕는 경험",
    description:
      "세계 최대 규모의 쇼핑 커뮤니티 중 하나를 위해 메인 리스트 경험을 재설계했습니다.",
    href: "/project/pepper",
    imageSrc: "/assets/jonnyczar/highlights/ui4.jpeg",
    theme: "white",
    stats: [
      { label: "고객 수", value: "+25M" },
      { label: "월 방문자 수", value: "+80M" },
    ],
  },
  {
    id: "power-of-visual",
    sectionId: "articles",
    category: "article",
    title: "제품 디자인에서 비주얼의 힘",
    subtitle: "비주얼이 인지와 기억에 미치는 영향",
    description:
      "시각적 위계가 제품 이해도에 어떤 영향을 주는지 다룬 장문의 아티클입니다.",
    href: "/project/power-of-visual",
    imageSrc: "/assets/jonnyczar/highlights/ui5.jpg",
    theme: "blue",
  },
  {
    id: "design-critique",
    sectionId: "articles",
    category: "article",
    title: "디자인 크리틱 제대로 하기",
    subtitle: "더 나은 제품을 만드는 팀 크리틱 방식",
    description:
      "60명 이상의 디자이너와 진행한 크리틱 세션에서 얻은 체크리스트와 운영 방법을 담았습니다.",
    href: "/project/design-critique",
    imageSrc: "/assets/jonnyczar/cards/design-critique.png",
    theme: "default",
  },
  {
    id: "design-event",
    sectionId: "articles",
    category: "article",
    title: "디자인 이벤트를 제대로 활용하는 방법",
    subtitle: "행사 전, 중, 후를 잇는 실전 운영 모델",
    description:
      "컨퍼런스와 밋업에서 실질적인 성과를 얻기 위한 실전 프레임워크입니다.",
    href: "/project/design-event",
    imageSrc: "/assets/jonnyczar/cards/design-event.jpg",
    theme: "green",
  },
  {
    id: "ux-speed-dating-event",
    sectionId: "events",
    category: "event",
    title: "UX Speed Dating",
    subtitle: "Host & Speaker — 사람들이 좋아하는 제품 만들기",
    description:
      "워크숍, 사용자 테스트, 디자인 네트워킹을 하나로 묶은 이벤트 형식입니다.",
    href: "/project/ux-speed-dating",
    imageSrc: "/assets/jonnyczar/highlights/ui6.jpeg",
    theme: "dark",
    stats: [
      { label: "참가자", value: "+100" },
      { label: "실습 세션", value: "3시간" },
    ],
  },
  {
    id: "whiteboard",
    sectionId: "side-projects",
    category: "side-project",
    title: "화이트보드 과제 완전 정복",
    subtitle: "다음 UX 면접을 더 잘 준비하는 방법",
    description:
      "면접 준비를 위한 10개의 예제 풀이, 재사용 가능한 템플릿, 와이어프레임 라이브러리를 담았습니다.",
    href: "/project/whiteboard-challenges",
    imageSrc: "/assets/jonnyczar/cards/whiteboard.png",
    theme: "white",
  },
  {
    id: "casa-janga",
    sectionId: "side-projects",
    category: "side-project",
    title: "Casa Janga",
    subtitle: "Janga's house를 소개합니다",
    description:
      "명확한 예약 경험과 신뢰를 높이는 사회적 증거 설계에 집중한 호스피탈리티 사이드 프로젝트입니다.",
    href: "/project/casa-janga",
    imageSrc: "/assets/jonnyczar/cards/casa-janga.jpg",
    theme: "green",
  },
];

export const contactConfig: ContactConfig = {
  title: "함께 이야기 나눠볼까요?",
  subtitle:
    "무엇을 만들고 계신지, 그리고 현재 디자인에서 어떤 부분이 막혀 있는지 알려주세요.\n영업일 기준 1일 이내에 답변드리겠습니다.",
};
