# 배포 가이드

이 익스텐션은 두 개의 마켓플레이스에 따로 배포해야 VS Code, Cursor 둘 다 커버됩니다.
두 마켓플레이스는 서로 다른 인증 체계를 쓰기 때문에 **계정 식별자가 다릅니다** — 이게 이 문서의 핵심 함정입니다.

| | VS Code Marketplace | Open VSX Registry |
|---|---|---|
| 대상 에디터 | VS Code | Cursor, VSCodium, Theia 등 |
| 배후 인증 | Azure DevOps (PAT) | Eclipse Foundation 계정 (GitHub OAuth) |
| CLI | `vsce` (`npx vsce`) | `ovsx` (`npx ovsx`) |
| `package.json`의 `publisher` 값 | **`kenbugless`** | **`cleanwash`** |

`publisher` 필드가 두 마켓플레이스에서 서로 다릅니다 (같은 사람이지만 계정 식별자가 다름).
**배포 직전에 이 필드를 대상에 맞게 바꾸고, 끝나면 원래 값(`cleanwash`, git에 커밋된 상태)으로 되돌려야 합니다.**

## 배포 순서

### 1. 버전 올리고 커밋/푸시

```bash
cd /Users/jay/Desktop/study/flutter/jay-flutter-snippets
# package.json의 "version" 올리기
# CHANGELOG.md에 변경 내용 추가
git add -A
git commit -m "..."   # 한국어로, AI 트레일러 없이
git push origin main
```

### 2. VS Code Marketplace (`vsce`)

```bash
# package.json의 "publisher"를 "kenbugless"로 바꾼 뒤:
npx vsce publish -p <Azure DevOps PAT>
```

- 토큰은 dev.azure.com → User settings → Personal Access Tokens 에서 발급 (Marketplace 권한).
- 성공 로그: `DONE  Published kenbugless.jay-flutter-snippets vX.X.X.`
- 확인: https://marketplace.visualstudio.com/items?itemName=kenbugless.jay-flutter-snippets

### 3. Open VSX (`ovsx`) — Cursor용

```bash
# package.json의 "publisher"를 다시 "cleanwash"로 되돌린 뒤:
npx ovsx publish -p <Open VSX Access Token>
```

- 토큰은 open-vsx.org 로그인(Eclipse Foundation 계정) → 설정 → Access Tokens 에서 발급.
- `-p` 없이 실행하면 대화형 프롬프트가 뜨는데, 비대화형 셸에서는 씹힐 수 있으니 `-p`로 바로 넘기는 걸 추천.
- 성공하면 `Publishing 'cleanwash.jay-flutter-snippets vX.X.X'...` 다음에 `DONE`까지 떠야 진짜 완료.
  (그 앞의 `DONE Packaged: ...vsix` 줄은 로컬 패키징 완료일 뿐, 아직 업로드 전 단계.)
- 확인: https://open-vsx.org/extension/cleanwash/jay-flutter-snippets

### 4. `publisher` 필드 원복

```bash
git checkout -- package.json   # 커밋된 "cleanwash" 상태로 복귀
git status --short             # clean 확인
```

## 체크리스트

- [ ] 터미널이 `jay-flutter-snippets` 폴더에 있는지 확인 (`cd` 먼저)
- [ ] 명령은 한 줄씩, 한 번에 하나만 실행 (여러 명령을 한 줄에 붙이면 뒤 명령이 앞 명령의 인자로 잘못 들어감)
- [ ] 토큰(PAT)은 채팅/로그에 절대 붙여넣지 않기 — `-p` 뒤에 직접 붙여서 터미널에서만 사용
- [ ] 배포 후 API로 실제 반영 확인 (마켓플레이스 로그의 "성공 메시지"만 믿지 말고):
  ```bash
  # VS Code Marketplace
  curl -s -X POST "https://marketplace.visualstudio.com/_apis/public/gallery/extensionquery" \
    -H "Content-Type: application/json" -H "Accept: application/json;api-version=3.0-preview.1" \
    -d '{"filters":[{"criteria":[{"filterType":7,"value":"kenbugless.jay-flutter-snippets"}]}],"flags":914}'

  # Open VSX
  curl -s "https://open-vsx.org/api/cleanwash/jay-flutter-snippets/versions"
  ```
- [ ] 배포 끝나면 `package.json`의 `publisher`를 `cleanwash`(커밋 상태)로 원복

## 참고

- Open VSX 확장 페이지에 뜨는 "not a verified publisher of the namespace" 경고는
  publish 성공 여부와 무관한 별개 안내입니다 (namespace 소유권 인증 여부 표시일 뿐, 안 고쳐도 배포엔 지장 없음).
