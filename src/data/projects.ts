export type Project = {
  id: string
  title: string
  summary: string
  category: string
  technologies: string[]
  featured: boolean
}

export const projects: Project[] = [
  {
    id: 'parking-monitoring',

    title: '장애인전용주차구역 AI 영상 관제 시스템',

    summary:
      'CCTV 영상 기반 주차 위반 및 이상 상황 감지, 차량번호 인식 모델 개발',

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
      '제조 공정 데이터 기반 제품 품질 예측 및 주요 영향 요인 분석',

    category: 'Machine Learning · Explainable AI',

    technologies: [
      'Python',
      'Pandas',
      'Scikit-learn',
    ],

    featured: true,
  },

  {
    id: 'newsbrief',

    title: 'NewsBrief',

    summary:
      '한국어 뉴스 기사 요약 및 제목 생성을 위한 자연어처리 모델 개발',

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