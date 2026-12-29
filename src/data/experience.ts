export type Experience = {
  id: string
  company: string
  position: string
  period: string
  responsibilities: string[]
}

export const experiences: Experience[] = [
  {
    id: 'gilab',
    company: '주식회사 지아이랩',
    position: 'AI Research Engineer · 연구원',
    period: '2025.06 – 2025.11',
    responsibilities: [
      'CCTV 기반 실시간 영상 분석 및 객체 추적 모델 개발',
      '차량번호 인식 OCR 모델 학습 및 성능 개선',
      'NVIDIA Jetson 기반 AI 모델 최적화 및 배포',
    ],
  },
  {
    id: 'abh',
    company: '주식회사 에이비에이치',
    position: 'AI Research Engineer · 개발팀 연구원',
    period: '2024.06 – 2025.06',
    responsibilities: [
      '이미지 및 텍스트 데이터 전처리와 AI 모델 개발',
      '제조 공정 데이터 기반 품질 예측 모델 개발',
      '도로 이미지 기반 균열 탐지 및 영역 분할 모델 연구',
    ],
  },
]