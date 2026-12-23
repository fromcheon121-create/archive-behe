---
title: Focus Timer
subtitle: 방해 요소 없이 집중 세션에만 몰입하도록 만든 미니멀 iOS 타이머 앱
client: Personal
clientKind: personal
role: Design & iOS Dev
type: App
year: 2026
status: released
order: 1
thumb: ./thumb.png
preview: ./preview.png
previewAlt: Focus Timer 대표 프리뷰 — 1990년대 스위스 그리드 스타일 타이머 화면
supportAnchor: focus-timer
---

## 프로젝트 개요

**Focus Timer**는 불필요한 소셜 기능, 복잡한 통계 대시보드, 광고를 모두 덜어내고 오직 **시작·집중·휴식**의 단순한 리듬에 집중한 iOS 타이머입니다.

- **계정 없이 즉시 실행**: 로그인, 추적, 클라우드 동기화 없이 오프라인에서 바로 동작합니다.
- **고정폭 숫자 타이포그래피**: 1초마다 숫자가 흔들리지 않도록 `.monospacedDigit()`을 적용했습니다.
- **로컬 전용 기록**: 모든 세션 기록은 기기 내부에만 저장됩니다.

## 실행 화면

![Focus Timer 타이머 실행 화면](./screen-01.png)

## 기술 스택

| 항목 | 구성 |
| --- | --- |
| 언어 / UI | Swift 6, SwiftUI |
| 알림 | UserNotifications (로컬 스케줄링) |
| 저장소 | SwiftData / UserDefaults |
| 최소 지원 OS | iOS 17.0 이상 |
