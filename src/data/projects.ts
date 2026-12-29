export type Project = {
  id: string
  title: string
  summary: string
  period?: string
  category: string
  technologies: string[]
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'parking-monitoring',

    title: '장애인전용주차구역 AI 영상 관제 시스템',

    summary:
      'CCTV 영상에서 차량의 주차 상태와 이상 상황을 감지하고 차량번호를 인식하는 실시간 영상 관제 시스템 개발',

    period: '2025.06 - 2025.11',

    category: 'Computer Vision · OCR · Edge AI',

    technologies: [
      'Python',
      'PyTorch',
      'YOLO',
      'ByteTrack',
      'PaddleOCR',
      'TensorRT',
      'Jetson',
    ],

    featured: true,
  },

  {
    id: 'quality-prediction',

    title: '스마트팩토리 공정 품질 예측 시스템',

    summary:
      '제조 공정 데이터 기반 제품 품질 예측 및 설명 가능한 AI(XAI)를 활용한 예측 근거 분석과 공정 조건 조정안 생성',
    period: '2024.06 - 2024.07',

    category: 'Machine Learning · Explainable AI',

    technologies: [
      'Python',
      'pandas',
      'scikit-learn',
      'Random Forest',
      'SHAP',
      'DiCE',
      'MySQL',
    ],

    featured: true,
  },

  {
    id: 'newsbrief',

    title: 'NewsBrief — 한국어 뉴스 기사 요약 및 제목 생성',

    summary:
      '한국어 뉴스 기사 본문 또는 URL을 입력하면 핵심 내용을 요약하고 제목을 생성하는 웹 서비스 개발',

    period: '2024.10 - 2024.12',

    category: 'Natural Language Processing · Transformer',

    technologies: [
      'Python',
      'PyTorch',
      'Hugging Face',
      'Transformers',
      'T5',
      'KE-T5',
    ],

    featured: true,
  },
]