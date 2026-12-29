export type ProjectLink = {
  type: 'github' | 'huggingface' | 'spaces'
  url: string
}

export type Project = {
  id: string
  title: string
  summary: string
  period?: string
  featured: boolean
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    id: 'parking-monitoring',

    title: '장애인전용주차구역 AI 영상 관제 시스템',

    summary:
      'CCTV 영상에서 차량의 주차 상태와 이상 상황을 감지하고 차량번호를 인식하는 실시간 영상 관제 시스템 개발',

    period: '2025.06 - 2025.11',

    featured: true,
  },

  {
    id: 'crop-dryer',

    title: '농산물 열풍건조기 운전 데이터 분석 및 건조 시간 예측',

    summary:
      '온습도 및 전력 데이터를 활용한 건조 공정 분석과 수분 배출 특성 기반 건조 시간 예측 모델 개발',

    period: '2025.09 - 2025.11',
    
    featured: false,
  },

  {
    id: 'gaia-x',

    title: 'GAIA-X — 도로 영역 분할 및 노면 균열 탐지',

    summary:
      '도로 영상에서 주행 영역을 추출하고 Semantic Segmentation 기반의 노면 균열 탐지 모델 및 앙상블 알고리즘 개발',

    period: '2025.01 - 2025.04',

    links: [
      {
        type: 'huggingface',
        url: 'https://huggingface.co/onebeans/segformer_crack_detection',
      },
    ],

    featured: false,
  },

  {
    id: 'safety-factory',

    title: 'Safety Factory — 스마트팩토리 작업자 안전 모니터링',

    summary:
      '산업 현장 CCTV 기반 작업자 낙상, 화재, 안전장비 미착용 탐지 및 작업 차량과의 충돌 위험 분석',

    period: '2024.08 - 2025.03',

    links: [
      {
        type: 'huggingface',
        url: 'https://huggingface.co/onebeans/YOLO_safetyfactory',
      },
    ],

    featured: true,
  },

  {
    id: 'newsbrief',

    title: 'NewsBrief — 한국어 뉴스 기사 요약 및 제목 생성',

    summary:
      '한국어 뉴스 기사 본문 또는 URL을 입력하면 핵심 내용을 요약하고 제목을 생성하는 웹 서비스 개발',

    period: '2024.10 - 2024.12',

    links: [
      {
        type: 'spaces',
        url: 'https://huggingface.co/spaces/onebeans/NewsBrief',
      },
    ],

    featured: true,
  },

  {
    id: '3d-printer',

    title: '3D 프린터 적층 공정 모니터링 시스템',

    summary:
      '열화상 및 가시광 영상 기반 적층 공정 분석과 프린터 헤드 추적을 통한 실시간 모니터링 시스템 개발',

    period: '2024.06 - 2024.12',

    featured: false,
  },

  {
    id: 'quality-prediction',

    title: '스마트팩토리 공정 품질 예측 시스템',

    summary:
      '제조 공정 데이터 기반 제품 품질 예측 및 설명 가능한 AI(XAI)를 활용한 예측 근거 분석과 공정 조건 조정안 생성',

    period: '2024.06 - 2024.07',

    featured: false,

    links: [
      {
        type: 'github',
        url: 'https://github.com/onebeans49/TLOI',
      },
    ],
  },
]