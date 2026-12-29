## Overview

뉴스 기사 본문 또는 URL을 입력하면 기사의 핵심 내용을 요약하고
제목을 생성하는 한국어 자연어처리 웹 서비스입니다.

한국어 생성형 언어 모델의 데이터 전처리부터 학습, 추론,
웹 서비스 배포까지 전 과정을 직접 구현하기 위해 진행한 개인 프로젝트입니다.

## Background

뉴스 기사에서 핵심 내용을 파악하고 이를 간결한 문장으로 생성하는
과정을 직접 구현하고자 했습니다.

개인 PC의 GPU 메모리 제약을 고려하여 상대적으로 작은 모델을 활용한
제목 생성 기능을 먼저 개발하고, 이후 본문 요약 기능으로 확장했습니다.

## Dataset

AI Hub의 문서요약 텍스트 데이터셋 중 신문기사 데이터를 활용했습니다.

동일한 기사 데이터를 활용하되 학습 목적에 따라 정답 데이터를
다르게 구성했습니다.

| 구분 | 입력 데이터 | 정답 데이터 |
| --- | --- | --- |
| 제목 생성 | 기사 본문 | 원문 제목 |
| 본문 요약 | 기사 본문 | 기사 요약문 |

## Model

### 1. 제목 생성 모델

한국어 사전학습 모델인 Ke-T5-small을 활용하여
기사 본문으로부터 제목을 생성하도록 Fine-tuning했습니다.

### 2. 본문 요약 모델

한국어 문서 요약에 특화된 T5-base 모델을 활용하여
신문기사 데이터에 대한 추가 학습을 진행했습니다.

| 구분 | Base Model |
| --- | --- |
| 제목 생성 | Ke-T5-small |
| 본문 요약 | lcw99/t5-base-korean-text-summary |

## Training

개인 PC의 GPU 메모리 제약을 고려하여 FP16 혼합 정밀도
학습을 적용했으며, 매 Epoch 종료 시 체크포인트를 저장하고
검증 손실의 변화 추이를 비교했습니다.

### 학습 환경 및 하이퍼파라미터

| Parameter | Value |
| --- | --- |
| GPU | NVIDIA GeForce RTX 3070 8GB |
| Learning Rate | 5e-5 |
| Batch Size | 16 |
| Epochs | 3 |
| Weight Decay | 0.01 |
| Warmup Steps | 1,000 |
| Mixed Precision | FP16 |

### 본문 요약 모델 학습 결과

| Epoch | Training Loss | Validation Loss |
| --- | ---: | ---: |
| 1 | 0.604000 | 0.566043 |
| 2 | 0.577400 | 0.559071 |
| 3 | 0.553500 | 0.555571 |

3 Epoch 동안 Training Loss와 Validation Loss가 모두 감소했으며,
Validation Loss는 0.566043에서 0.555571로 감소했습니다.

## Application

사용자가 직접 입력한 기사 본문과 URL에서 추출한 기사 본문을
동일한 추론 과정으로 처리하도록 구현했습니다.

각 모델이 생성한 제목과 요약문을 한 화면에서 확인할 수 있도록
웹 인터페이스를 구성했습니다.

학습한 모델은 Hugging Face Hub에 공개하고
Hugging Face Spaces를 활용하여 웹 서비스를 구축했습니다.

## Model

### 1. 제목 생성 모델

한국어 사전학습 모델인 Ke-T5-small을 활용하여
기사 본문으로부터 제목을 생성하도록 Fine-tuning했습니다.

### 2. 본문 요약 모델

한국어 문서 요약에 특화된 T5-base 모델을 활용하여
신문기사 데이터에 대한 추가 학습을 진행했습니다.

학습을 완료한 두 모델은 Hugging Face Hub에 공개했습니다.

| 구분 | Base Model | Hugging Face |
| --- | --- | --- |
| 제목 생성 | Ke-T5-small | [keT5-news-title-gen](https://huggingface.co/onebeans/keT5-news-title-gen) |
| 본문 요약 | T5-base-korean-text-summary | [keT5-news-summarizer](https://huggingface.co/onebeans/keT5-news-summarizer) |

## Links

- [Hugging Face — 제목 생성 모델](https://huggingface.co/onebeans/keT5-news-title-gen)
- [Hugging Face — 본문 요약 모델](https://huggingface.co/onebeans/keT5-news-summarizer)
- [Source Code](https://huggingface.co/spaces/onebeans/NewsBrief/tree/main)


- [Live Demo — NewsBrief](https://huggingface.co/spaces/onebeans/NewsBrief)
