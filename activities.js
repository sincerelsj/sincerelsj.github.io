// Each entry has a category, start, end, ko/en text, links and a published flag.
window.ACTIVITIES = [
  {
    id: "midi-korea", category: "reimplementation", start: "2026-12", published: true,
    ko: {
      title: "MIDI-Korea · 한국어 관용어 이해 평가",
      summary: "MIDI(ACL 2026)를 한국어로 재구현했습니다. ‘발이 넓다’ 등 관용어 300개가 쓰인 문장과 대화 1,200건에서 세 언어 모델이 문자적 의미와 관용적 의미를 구별하는지 평가했습니다.",
      linkLabel: "원 논문"
    },
    en: {
      title: "MIDI-Korea · Evaluating Korean Idiom Comprehension",
      summary: "I reimplemented the MIDI evaluation protocol (ACL 2026) for Korean. Using 1,200 sentence and dialogue contexts covering 300 idioms, I tested whether three language models could distinguish literal from figurative meanings.",
      linkLabel: "Original paper"
    },
    href: "https://aclanthology.org/2026.acl-long.564/",
    code: "https://github.com/sincerelsj/midi-korea"
  },
  {
    id: "xr-patent-2026", category: "patent", start: "2026-10-29", published: true,
    ko: {
      title: "검색증강생성 기반의 확장현실 콘텐츠 사용자경험 해설 및 사용자 반응 예측 시스템 및 그 방법",
      role: "공동발명자"
    },
    en: {
      title: "A System and Method for Explaining User Experience and Predicting User Responses to XR Content Using Retrieval-Augmented Generation",
      role: "Co-inventor"
    }
  },
  {
    id: "lg-aimers-9", category: "hackathon", start: "2026-06-22", end: "2026-09-02", published: true,
    ko: {
      title: "LG Aimers 9기 투구 제구 예측 해커톤",
      role: "팀원",
      summary: "11주간의 교육 과정에서 매주 팀원들과 만나 투수의 제구를 예측하는 프로젝트를 진행했습니다.",
      result: "Phase 1·2 수료"
    },
    en: {
      title: "LG Aimers Cohort 9 Hackathon: Predicting Pitch Command in Baseball",
      role: "Team member",
      summary: "Our team met weekly during the 11-week program to work on predicting pitchers’ command.",
      result: "Completed Phases 1 and 2"
    },
    code: "https://github.com/whdpdms2004-bot/LA9elephantmiracle"
  },
  {
    id: "ax-2026", category: "competition", start: "2026-07", published: true,
    ko: {
      title: "AX 인재전쟁 1기 ‘AI 인재’ 선정",
      organization: "조코딩AX파트너스",
      summary: "운영팀 집계 기준 예선 참가자 약 5,300명 중 상위 약 10%에 들었습니다."
    },
    en: {
      title: "AX Talent Competition, Cohort 1: AI Talent Selection",
      organization: "Jocoding AX Partners",
      summary: "Ranked in approximately the top 10% of 5,300 preliminary-round participants, according to the organizers."
    }
  },
  {
    id: "hanium-stage-safety", category: "club", start: "2025-04-01", end: "2025-10-31", published: true,
    ko: {
      title: "이동식 공연장 안전관리 최적화를 위한 AI-XR 기반 실시간 위험 탐지 시스템 개발",
      organization: "정보통신기획평가원(IITP)",
      team: "한이음 프로젝트",
      summary: "인공지능과 확장현실(XR)을 결합해 이동식 공연장의 위험 요소를 실시간으로 탐지하는 시스템 개발에 참여했습니다."
    },
    en: {
      title: "Development of a Real-Time AI and XR Risk Detection System for Mobile Stage Safety",
      organization: "Institute of Information & Communications Technology Planning & Evaluation (IITP)",
      team: "Hanium Project",
      summary: "I contributed to a system that combines AI and extended reality (XR) to detect hazards at mobile performance venues in real time."
    }
  },
  {
    id: "gdg-hufs-2024", category: "club", start: "2024", end: "2025", published: true,
    ko: { title: "GDG on Campus HUFS", role: "일반 멤버", result: "2024–2025년 한국외국어대학교 챕터 활동 수료" },
    en: { title: "GDG on Campus HUFS", role: "General member", result: "Completed the 2024–2025 term at the Hankuk University of Foreign Studies chapter." }
  }
];
