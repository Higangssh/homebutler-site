# homebutler Landing Page — Design Brief

## 프로젝트 정보
- **제품**: homebutler — single-binary homelab management CLI + MCP server
- **GitHub**: https://github.com/Higangssh/homebutler
- **현재**: 무엇을 하는 제품인지는 제품 저장소의 README와 docs가 말한다. MCP 도구는 읽기/쓰기/파괴 등급이다.
- **주의**: 이 문서에 수치를 적으면 낡는다. 스타 수처럼 매일 바뀌는 값은 적지 않는다.
- **대상**: 셀프호스팅 개발자, 홈랩 운영자, DevOps

## 핵심 메시지
- **한 줄**: "Only the changes worth mentioning."
- **서브**: 지난번과 무엇이 달라졌는지, 그중 무엇이 중요한지. 데몬도 DB도 없는 Go 단일 바이너리.
- **차별점**: 
  - Single binary, zero dependencies
  - AI-native (MCP built-in)
  - 에이전트에게 일을 맡겨도 되게 한다: 등급으로 제한하고, 채팅에서는 사람이 승인하고, 한 일을 적는다
  - Backup drill (prove your backups work)

## 디자인 원칙 (Evil Martians 100 dev tool 연구 기반)

### Hero Section
- 중앙 정렬 레이아웃
- 큰 타이틀 + 서브 카피
- **터미널 시뮬레이션 애니메이션** — homebutler 명령어가 실시간으로 실행되는 것처럼 보이는 가짜 터미널
  - `homebutler status` → 서버 상태 출력
  - `homebutler backup drill --all` → drill 결과 출력
  - 이런 것들이 순차적으로 재생되는 시뮬레이션
- CTA 2개: "Install" (primary) + "View on GitHub" (secondary)

### Trust Block
- GitHub 스타 수 뱃지
- "Works with" 로고: Claude, ChatGPT, Cursor, Terminal

### Feature Blocks (4~6개)
1. **승인하는 재시작** — "죽은 이유와 바뀐 것을 알려 주고, 사람이 승인해야 재시작한다"
   - 텔레그램 채팅: 알림 → Restart → Approve
   - prune이나 스스로 고치는 에이전트는 제품에 없다. 사이트에도 쓰지 않는다

2. **Backup Drill** — "백업이 진짜 되는지 증명"
   - drill 출력 예시 (✅ DRILL PASSED)
   - 격리 환경 다이어그램

3. **One-Command Install** — "앱을 한 줄로 설치"
   - `homebutler install uptime-kuma` 시뮬레이션
   - 지원 앱 아이콘 그리드

4. **AI-Native (MCP)** — "채팅으로 서버 관리"
   - Claude/ChatGPT에서 homebutler 쓰는 스크린샷
   - MCP 연동 다이어그램

5. **Multi-Server** — "SSH로 여러 서버 동시 관리"
   - `homebutler status --all` 출력

6. **Web + TUI Dashboard** — "브라우저와 터미널 둘 다"
   - 웹 대시보드 스크린샷
   - TUI 스크린샷

### Architecture Section
- 3-layer 다이어그램 (Chat → AI Agent → homebutler)
- "homebutler is Layer 1" 설명

### Install Section
```bash
curl -fsSL https://raw.githubusercontent.com/Higangssh/homebutler/main/install.sh | sh
```
- Homebrew, npm, go install 대안도 표시

### Footer
- GitHub, License (MIT), Star 버튼

## 기술 스택
- **정적 사이트**: HTML + CSS + JS (프레임워크 없이 가볍게)
- **호스팅**: GitHub Pages
- **도메인**: 추후 homebutler.dev 연결
- **애니메이션**: CSS + 가벼운 JS (터미널 타이핑 효과)

## 레퍼런스 사이트
1. **beszel.dev** — 깔끔한 dev tool 랜딩 (같은 카테고리)
2. **k9scli.io** — CLI 도구 랜딩 (K8s TUI)
3. **Linear.app** — 세련된 제품 페이지 (애니메이션 참고)
4. **Coolify.io** — 셀프호스팅 도구 랜딩
5. **Waveterm.dev** — 터미널 도구 (GitHub 트렌딩)

## 색상 팔레트
- **Primary**: #00ADD8 (Go blue) 또는 진한 네이비
- **배경**: 다크 테마 (#0a0a0a ~ #1a1a1a)
- **액센트**: 밝은 그린 (#10b981) — 성공/건강
- **경고**: 앰버 (#f59e0b) — 알림
- **위험**: 레드 (#ef4444) — 에러

## 보안 주의
- 개인정보 포함 금지 (이메일, IP, 전화번호 등)
- 스크린샷에 민감한 데이터 없어야 함
- 모든 데모 데이터는 가짜
