# Changelog

## 0.0.4 — 2026-08-24

- 생성자 자동완성(`cons`) 기능 추가: 커서 위 클래스의 `final` 필드를 스캔해서
  `const ClassName({...})` 생성자(`super.key` + 필드별 `required this.field`)를 제안.
  정적 스니펫이 아니라 `extension.js`의 completion provider로 동작.
- `package.json`에 `main`/`activationEvents` 추가 (익스텐션 진입점 등록).
- `repository.url`을 실제 저장소로 수정.
- README에 `cons` 기능 설명 추가.

## 0.0.3 — 2026-08-03

- Freezed / sealed class 스니펫 추가: `frf`, `sealed1`, `sealed2`, `json`, `fromjson`, `when`
- 화면/상태관리 스니펫 추가: `scaffold`, `vmstate`, `cnp`, `stream1`, `stream2`
- DI 부트스트랩 스니펫 추가: `disetup`
- README 한국어로 정리

> 0.0.3 이전 버전은 이 repo의 커밋 히스토리에 남아있지 않습니다.
