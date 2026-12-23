---
title: 픽셀 글라이더 히트박스와 활강 곡선 튜닝
date: 2026-12-15
project: Pixel Glider
role: Gameplay Eng
type: Game
status: in-progress
summary: 스프라이트 외곽보다 2px 안쪽으로 충돌 박스를 줄여 억울한 피격감을 없애고, 중력 가속도를 조정한 테스트 기록입니다.
thumbnail: ./screen-01.png
thumbnailAlt: Pixel Glider 스프라이트 대비 히트박스 및 활강 궤적 다이어그램
---

## 충돌 판정 보정

스프라이트 크기 그대로 AABB 충돌 검사를 돌리면 날개 끝의 빈 픽셀에 스쳐도 피격 처리되어 플레이어가 답답함을 느꼈습니다.

- 시각적 스프라이트: `24 × 16px`
- 실제 코어 히트박스: 중앙 `14 × 10px` (`#E02F28` 디버그 사각형)
- 코요테 타임과 상승 감쇠 곡선을 60fps 고정 타임스텝으로 통일했습니다.

![Pixel Glider 히트박스 및 활강 궤적 비교](./screen-01.png)
