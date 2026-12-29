export type Skill = {
  category: string
  items: string[]
}

export type Education = {
  name: string
  period: string
  description: string
}

export type Certification = {
  name: string
  date: string
}

export const skills: Skill[] = [
  {
    category: 'Languages',
    items: ['Python', 'SQL'],
  },
  {
    category: 'Machine Learning',
    items: ['scikit-learn', 'Random Forest', 'SHAP', 'DiCE'],
  },
  {
    category: 'Deep Learning',
    items: ['PyTorch', 'TensorFlow', 'Keras'],
  },
  {
    category: 'Computer Vision',
    items: ['OpenCV', 'YOLO', 'ByteTrack', 'PaddleOCR'],
  },
  {
    category: 'NLP',
    items: ['Hugging Face Transformers', 'T5', 'KE-T5'],
  },
  {
    category: 'Data Analysis',
    items: ['NumPy', 'pandas'],
  },
  {
    category: 'Deployment',
    items: ['ONNX', 'TensorRT', 'NVIDIA Jetson', 'Flask'],
  },
  {
    category: 'Database',
    items: ['MySQL'],
  },
]

export const education: Education[] = [
  {
    name: 'UNIST AI 노바투스 아카데미아',
    period: '2024.07 – 2024.12',
    description: 'AI 교육 및 프로젝트 참여',
  },
  {
    name: '광주인공지능사관학교 언어지능 과정',
    period: '2023.02 – 2023.12',
    description: '자연어 처리 및 머신러닝·딥러닝 모델링 과정 수료',
  },
]

export const certifications: Certification[] = [
  {
    name: '빅데이터분석기사',
    date: '2024.12',
  },
  {
    name: 'SQL 개발자(SQLD)',
    date: '2024.04',
  },
  {
    name: 'Microsoft Azure AI Fundamentals (AI-900)',
    date: '2023.11',
  },
]