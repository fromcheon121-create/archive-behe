---
title: Astro Content Collections로 글과 이미지를 한 폴더에서 관리하기
date: 2026-12-20
project: Studio Archive
role: Architecture
type: Web
status: released
summary: 개발일지와 스크린샷이 흩어지지 않도록 폴더 단위 코로케이션과 Astro image() 자동 최적화 파이프라인을 구성했습니다.
thumbnail: ./screen-01.png
thumbnailAlt: 글과 이미지를 한 폴더에 함께 두는 Content Collections 구조 다이어그램
---

## 폴더 단위 코로케이션(Co-location)

모든 포트폴리오와 개발일지가 자기만의 폴더를 갖도록 구조를 통일했습니다.

```text
src/content/
├── portfolio/<슬러그>/
│   ├── index.md
│   ├── thumb.png
│   └── preview.png
└── devlog/<날짜-슬러그>/
    ├── index.md
    └── screen-01.png
```

## 빌드 시 자동 최적화

`src/content.config.ts`에서 `schema: ({ image }) => z.object(...)`를 사용하면 프론트매터의 `./thumb.png`, `./preview.png`는 물론 본문 마크다운의 `./screen-01.png`까지 빌드 시 WebP로 최적화되고 해시 URL로 변환됩니다.

![Astro 빌드 시 상대 경로 이미지 최적화 흐름](./screen-01.png)
