// 프로젝트를 추가하거나 수정할 때는 이 파일만 편집하세요.
// thumbnail: "assets/images/파일명.webp"처럼 이미지 경로를 지정합니다.
// placeholder를 false로 바꾸고 title, description, href를 채우면 공개 카드가 됩니다.
window.CONFERENCE_EXPERIMENT = {
  id: "decision-experiment",
  title: "HAI 2026 · 에이전트 정보 탐색 실험",
  subtitle: "How Task Complexity Shapes Information Search Patterns",
  description: "HAI 2026 포스터 논문의 실험 구현입니다. 아파트 선택 과제의 선택지 2·4·8·12개와 정보 차원 4·8·12개를 조합한 12개 조건에서 AI 에이전트의 정보 탐색 패턴을 분석합니다.",
  category: "HAI 2026 · EXPERIMENT",
  pdf: "assets/papers/agent-usability-poster.pdf",
  pdfLabel: "HAI 포스터 PDF",
  // 실험 수행일이 아니라 이 아카이브에 처음 등록한 날짜입니다.
  date: "2026-10-27",
  dateLabel: "등록",
  thumbnail: "assets/images/task-complexity-overview.png",
  thumbnailFit: "contain",
  thumbnailAlt: "Task-Complexity 저장소의 아파트 선택 과제와 에이전트 정보 탐색 실험 개요",
  href: "http://203.253.84.41:38002/lsj/",
  linkLabel: "실험 화면 열기",
  code: "https://github.com/sincerelsj/Task-Complexity",
  placeholder: false,
  tone: "sage"
};

window.PROJECTS = [
  {
    id: "project-02",
    date: "2024-04",
    dateEnd: "2026-12",
    dateLabel: "과제",
    title: "멀티모달 XR 사용자 경험 평가",
    subtitle: "Multimodal XR UX Evaluation",
    description: "XR 콘텐츠 사용자의 리뷰와 인터뷰, 심전도 데이터를 분석하고, 논문과 사용자 리뷰를 근거로 UX 평가 점수를 해설하는 API 개발에 참여했습니다. 나인파이브는 이 해설 기능을 XR LUMINA의 UX 리포트에서 제공합니다.",
    activities: [
      { publicationId: "vr-ux-transformers", summary: "온라인 리뷰와 트랜스포머 모델을 활용해 VR 게임의 사용자 경험 차원과 경험 수준을 분석한 연구입니다." },
      {
        type: "2026 / API", date: "2026", title: "논문과 사용자 리뷰를 활용한 XR UX 평가 API",
        summary: "검색증강생성(RAG)으로 논문 84편에서 평가 지표별 근거를 찾아 점수를 해석하고 개선 방안을 제안합니다. Steam 리뷰 360,539건에서 관련 사용자 경험도 찾아볼 수 있습니다.",
        href: "http://203.253.84.41:38002/demo", linkLabel: "XR 데모 체험하기"
      },
      {
        type: "2025 / ECG", date: "2025", title: "XR 명상 실험의 심전도와 심박변이도 분석",
        summary: "XR 명상 중 기록한 심전도(ECG)에서 심박변이도(HRV) 지표를 추출하고, 합성곱 신경망(CNN)이 학습한 특징과 비교해 사용자 경험 예측에 어떤 정보가 유용한지 분석했습니다."
      },
      {
        type: "2024 / NLP", date: "2024", title: "Steam 리뷰로 살펴본 VR 게임의 유형",
        summary: "BERTopic으로 Steam VR 게임 리뷰에서 주제 1,282개를 추출했습니다. 게임별 주제 비율을 기준으로 8개 군집을 만들고 대표 태그를 선정해 XR 콘텐츠 프로필 설계에 활용했습니다."
      }
    ],
    sponsors: [
      { name: "문화체육관광부", logo: "assets/images/organizations/mcst.svg" },
      { name: "한국콘텐츠진흥원", logo: "assets/images/organizations/kocca.svg" }
    ],
    organization: "연세대학교 산학협력단",
    category: "RESEARCH",
    thumbnail: "",
    thumbnailFit: "contain",
    thumbnailAlt: "",
    href: "http://203.253.84.41:38002/demo",
    linkLabel: "XR 데모 체험하기",
    service: {
      href: "https://www.ninefive.com/project/xr-lumina-new/",
      label: "XR LUMINA 서비스 보기",
      badge: "사업화"
    },
    openInSameTab: true,
    videoEmbed: "https://www.youtube-nocookie.com/embed/PPGVysGNckg",
    placeholder: false,
    status: "연구 참여",
    tone: "sand"
  },

  {
    id: "press-industry-surveys",
    date: "2025-07",
    dateEnd: "2026-12",
    dateLabel: "과제",
    title: "미디어 산업 실태조사",
    subtitle: "Media Industry Surveys",
    description: "2025·2026 신문산업실태조사에서 선형회귀·머신러닝 기반 무응답 추정과 AI 활용 방안 자문에 참여합니다.",
    activities: [
      { type: "SURVEY", title: "2025 신문산업실태조사", date: "2025", summary: "선형회귀·머신러닝 기반 무응답 추정 및 생성형 AI 활용 방안 자문", href: "https://www.kpf.or.kr/front/research/realityDetail.do?mode=W&seq=600244&link_g_topmenu_id=676f2f0f377b4b19840685a46f69a233&link_g_submenu_id=743db6272d36422bae2ea1e9f6f35cec&link_g_homepage=F", linkLabel: "공식 보고서 보기" },
      { type: "SURVEY", title: "2026 신문산업실태조사", date: "2026", summary: "선형회귀·머신러닝 기반 무응답 추정 및 AI 에이전트 활용 방안 자문", href: "", linkLabel: "공식 보고서 보기" }
    ],
    sponsors: [{ name: "한국언론진흥재단", logo: "assets/images/organizations/kpf.png" }],
    organization: "한국언론진흥재단",
    category: "DATA & AI",
    thumbnail: "assets/images/presspatrol-banner.svg",
    thumbnailFit: "contain",
    thumbnailAlt: "PressPatrol — A digital inspector for online news",
    href: "https://github.com/sincerelsj/presspatrol",
    linkLabel: "PressPatrol GitHub 보기",
    videoEmbed: "https://www.youtube-nocookie.com/embed/pJi9BvZZ1Xk",
    placeholder: false,
    tone: "rose"
  },

  {
    id: "project-03",
    date: "2026-03",
    dateEnd: "2029-02",
    dateLabel: "과제",
    title: "AI 에이전트 기반 사용성 평가",
    subtitle: "AI Agents & Usability Evaluation",
    description: "시각-운동 행동 기반 페르소나와 AI 에이전트를 활용해 사용성을 평가합니다. 에이전트와 인간의 정합성을 검증하는 실험 설계·수행에 참여합니다.",
    activities: [
      { publicationId: "hai-2026-task-complexity", summary: "과제 복잡도에 따른 AI 에이전트의 정보 탐색 패턴 분석" },
      { type: "EXPERIMENT", title: "Task Complexity 실험", summary: "아파트 선택 과제의 조건을 선택하고 정보 탐색 과정을 직접 체험할 수 있습니다.", href: window.CONFERENCE_EXPERIMENT.href, linkLabel: "실험 화면 열기" }
    ],
    sponsors: [{ name: "한국연구재단", logo: "assets/images/organizations/nrf.svg" }],
    organization: "한국외국어대학교 연구산학협력단",
    category: "RESEARCH",
    thumbnail: "assets/images/task-complexity-overview.png",
    thumbnailFit: "contain",
    thumbnailAlt: "Task-Complexity의 에이전트 정보 탐색 실험 개요",
    href: "https://github.com/sincerelsj/Task-Complexity",
    linkLabel: "GitHub에서 보기",
    placeholder: false,
    status: "연구 참여",
    tone: "blue"
  },

  {
    id: "joseonbae",
    date: "2026-12",
    dateLabel: "출품",
    title: "전설의 조선배",
    subtitle: "2026 비 마이 에이전트(Be My Agent) 공모전",
    description: "대학생의 팀 과제를 돕는 AI 에이전트입니다. Slack에서 과제 안내문을 공유하면 조선배가 팀원에게 필요한 정보를 묻고 역할과 일정을 제안합니다. 회의에서 정한 내용과 각자의 담당 업무는 MCP 서버에 기록합니다.",
    sponsorLabel: "주관",
    sponsors: [{ name: "카카오", logo: "assets/images/organizations/kakao.svg" }],
    category: "HACKATHON",
    videoEmbed: "https://www.youtube-nocookie.com/embed/m7sV_bvQ1VM",
    videoHref: "https://youtu.be/m7sV_bvQ1VM",
    href: "https://github.com/sincerelsj/joseonbae-mcp",
    linkLabel: "GitHub에서 보기",
    eventUrl: "https://arena.aifactory.space/bemyagent",
    placeholder: false,
    tone: "sage"
  }
];
