# 심새날 · 포트폴리오 컨셉 랩

같은 이력서에 **프로젝트 섹션만 세 가지 컨셉**으로 바꿔 본 비교용 사본입니다.
나머지 섹션(히어로·지표·About·Process·Career·Education·Contact)은 루트의 원본 사이트와 같습니다.

- 비교 페이지: https://mugwort-hub.github.io/portfolio/lab/
- A · 프로젝트 선반: https://mugwort-hub.github.io/portfolio/lab/a/
- B · 아카이브 서랍: https://mugwort-hub.github.io/portfolio/lab/b/
- C · 탑승권 타임라인: https://mugwort-hub.github.io/portfolio/lab/c/
- 원본(라이브): https://mugwort-hub.github.io/portfolio/

## 구조

```
lab/index.html      세 벌 비교 페이지
lab/a lab/b lab/c   각 컨셉 사본 (index.html, styles.css, script.js, concept.js, assets, fonts, resume.pdf)
lab/shots           데스크톱·모바일 전체 스크롤 스크린샷과 썸네일
lab/fonts           비교 페이지용 Pretendard 서브셋
```

정적 HTML/CSS/JS이고 빌드 과정이 없습니다. 모든 경로가 상대경로라 `/portfolio/lab/` 하위에서 그대로 열립니다.
프로젝트 섹션은 자바스크립트 없이도 내용을 볼 수 있게 만들었고(CSS 라디오 탭, `<details>`),
모션은 `prefers-reduced-motion`을 따릅니다. 이 폴더는 통째로 지우면 원래 사이트로 돌아갑니다(`git rm -r lab`).
