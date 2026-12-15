export const profile = {
  name: '오성준',
  role: '모바일 앱 개발자',
  total: '4년 2개월',
  email: 'tiger8708@gmail.com',
  github: 'https://github.com/sunujun',
  velog: 'https://velog.io/@sunujun/posts',
  resume: '/seongjun-oh-resume.pdf',
}

export type Project = {
  id: string
  title: string
  label: string
  period: string
  headline: string
  summary: string
  work: string
  result: string
  tags: string[]
  preview?: { src: string; alt: string; width: number; height: number }
  links?: { primary: { label: string; href: string }; source: string }
}

export const webProjects: Project[] = [
  {
    id: 'fold',
    title: 'Fold',
    label: '실시간 협업 도구',
    period: '2026.12',
    headline: '팀원과 칸반 보드를 공유하고 회의 노트를 동시에 편집할 수 있습니다.',
    summary:
      '같은 작업을 보드, 목록, 타임라인으로 볼 수 있습니다. 협업 체험에서는 두 팀원의 화면이 나란히 열립니다. 한쪽에서 작업을 ‘검토 중’으로 바꾸면 다른 쪽 목록에도 바로 반영됩니다.',
    work: '작업 변경은 SSE로 전달하고, 여러 사람이 동시에 입력한 문서는 Yjs로 병합했습니다. 칸반 보드에는 카드마다 높이를 측정하는 가상 스크롤을 적용해 화면 주변의 카드만 렌더링했습니다.',
    result:
      '작업 1,000개가 있는 보드에서 처음 그리는 카드를 1,000개에서 35개로 줄였습니다. 로컬 데스크톱에서 5회 측정한 결과, 첫 콘텐츠 표시 시간의 중앙값이 208ms에서 88ms로 줄었습니다.',
    tags: ['Next.js', 'React', 'TypeScript', 'TanStack Query', 'SSE', 'Yjs', 'SQLite'],
    preview: {
      src: '/fold-board.jpg',
      alt: 'Fold에서 Orbit 앱 리뉴얼 작업을 할 일, 진행 중, 검토 중, 완료로 나눈 칸반 보드',
      width: 1440,
      height: 900,
    },
    links: {
      primary: {
        label: '성능 개선 기록',
        href: 'https://github.com/sunujun/fold-workspace/blob/main/docs/debugging.md',
      },
      source: 'https://github.com/sunujun/fold-workspace',
    },
  },
  {
    id: 'conference',
    title: '컨퍼런스 세션 플래너',
    label: '개인 학습 프로젝트',
    period: '2026.12',
    headline: 'React와 TypeScript로 만든 시간표에서 세션을 골라 캘린더에 저장해 보세요.',
    summary:
      '컨퍼런스 사이트를 재구성하면서 시간표에서 고른 세션이 장바구니에도 바로 반영되도록 했습니다. 아래 데모에서 시간이 겹치는 세션을 선택해 보세요.',
    work: 'React와 TypeScript로 세션을 관리하고, 두 발표의 시작과 종료 시각을 비교하는 로직을 화면에서 분리했습니다. 상세 링크를 직접 열거나 뒤로 가도 사용자가 보던 발표로 돌아오도록 구현했습니다.',
    result:
      '일부 시간만 겹치는 경우와 한 강연이 끝나자마자 다음 강연이 시작하는 경우를 나눠 테스트했습니다. 한국 시간을 UTC로 바꾸고 한글 제목이 잘리지 않도록 UTF-8 바이트 단위로 캘린더 파일을 생성합니다.',
    tags: ['React', 'TypeScript', 'Vite', 'Vitest', 'iCalendar'],
  },
]

export const workProjects: Project[] = [
  {
    id: 'works',
    title: 'DoubleUWorks',
    label: '협업 메신저',
    period: '2025.12 — 2026.03',
    headline: '채팅 렌더링 시간을 20ms에서 8ms로 줄였습니다.',
    summary:
      '새 메시지가 올 때마다 대화창의 기존 말풍선까지 다시 그려졌습니다. React Profiler로 메시지 수신 전후를 비교해 각 말풍선이 필요 이상의 상태를 구독하는 지점을 찾았습니다.',
    work: 'Zustand에서 각 말풍선이 구독하는 상태를 나누고, 부모가 전달하는 함수의 참조를 고정했습니다. 앱을 완전히 종료한 뒤 알림을 눌러도 올바른 대화방이 열리도록 화면 전환 시점도 조정했습니다.',
    result:
      '같은 기기와 빌드, 같은 메시지 데이터에서 평균 렌더링 시간이 60% 줄었습니다. 메시지 수정·삭제·읽음 표시가 필요한 순간에만 다시 그려지는지 확인했습니다.',
    tags: ['React Native', 'Zustand', 'Socket.IO', 'FCM', 'Jest'],
  },
  {
    id: 'beacon',
    title: '자동 근태 관리 앱',
    label: '위치 기반 서비스',
    period: '2025.01 — 2025.06',
    headline: '약 20명이 1년간 사용한 자동 출퇴근 기록에서 누락과 오탐이 없었습니다.',
    summary:
      '건물 주변에 도착한 사람과 실제로 사무실에 들어온 사람을 구분해야 했습니다. 앱이 백그라운드에 있을 때도 직원이 출퇴근 버튼을 누를 필요가 없어야 했습니다.',
    work: '지오펜싱으로 건물 출입 시점을 확인하고 BLE 비콘으로 실내 위치를 판정했습니다. Android는 스캔과 재시작을 처리하는 네이티브 모듈 5개를 작성하고 iOS는 Core Location으로 구현했습니다.',
    result:
      '약 20명의 1년간 기록을 실제 출퇴근과 전수 대조한 결과 누락과 오탐은 0건이었습니다. 백그라운드 작업의 실패도 추적할 수 있도록 Sentry와 회귀 테스트를 도입했습니다.',
    tags: ['BLE', 'Geofencing', 'Kotlin', 'Core Location', 'Sentry'],
  },
  {
    id: 'haimdall',
    title: '헤임달',
    label: '산업 안전보건',
    period: '2025.07 — 2025.11',
    headline: '텍스트·음성·카메라 입력으로 15개 언어를 지원합니다.',
    summary:
      '산업 현장에서 일하는 외국인 근로자가 익숙한 언어로 안전 교육을 들을 수 있어야 했습니다. 키보드 입력이 어려운 상황과 운영체제마다 다른 음성 인식 품질도 고려했습니다.',
    work: '텍스트 번역과 음성 인식, 카메라 문자 인식을 한 화면에서 쓸 수 있게 연결했습니다. iOS와 Android에 음성 인식 및 PDF 모듈을 구현하고, 실제로 재생한 구간을 기록해 교육을 이어 볼 수 있게 했습니다.',
    result:
      '세 가지 입력 방식 모두 15개 언어를 지원합니다. 개발·검증·운영 환경과 두 운영체제를 조합한 6가지 빌드의 배포를 맡았습니다.',
    tags: ['Swift', 'Kotlin', 'ML Kit', 'Papago', 'i18next'],
  },
  {
    id: 'jikgu',
    title: 'JikguRound',
    label: 'B2B 커머스',
    period: '2026.02 — 2026.06',
    headline: '구매자와 공급자가 하나의 앱에서 견적을 주고받습니다.',
    summary:
      '구매자는 요청서를 작성하고 공급자는 제안서를 보냅니다. 각자 다른 화면에서 출발해도 같은 거래의 채팅방과 진행 상태로 이어져야 했습니다.',
    work: '요청과 제안, 매칭, 채팅의 상태를 나누고 거래에 진입한 경로를 공통 형식으로 정리했습니다. 구매자가 로그인 후 하려던 행동을 이어갈 수 있게 하고, 공급사 단위로 결제하는 장바구니도 구현했습니다.',
    result:
      '두 회원 유형을 하나의 코드베이스로 운영했습니다. 공통 디자인 시스템을 설계하고 디자이너와 함께 OKLCH 색상 규칙을 정해 라이트·다크 모드의 명도를 맞췄습니다.',
    tags: ['React Native', 'TypeScript', 'OKLCH', 'WebView'],
  },
  {
    id: 'moji',
    title: 'Moji',
    label: '소셜 앱',
    period: '2024.08 — 2024.12',
    headline: '사용자 탐색부터 매칭, 채팅까지 이어지는 기능을 개발했습니다.',
    summary:
      '이미 운영 중인 앱에서 사용자가 상대의 정보를 확인하고 원하는 조건으로 탐색한 다음 대화를 시작하는 흐름을 다듬었습니다.',
    work: '사용자 정보 보기와 조건 필터, 매치메이킹 기능을 구현했습니다. 채팅 기능을 확장하면서 기존 오류를 수정하고 코드를 정리했습니다.',
    result:
      'iOS와 Android의 빌드 관리와 스토어 배포를 담당했습니다. 팀의 코드·커밋 규칙을 문서화하고 코드 리뷰 절차도 도입했습니다.',
    tags: ['iOS', 'Android', 'Code Review'],
  },
  {
    id: 'mecute',
    title: 'MeCute',
    label: '소셜 앱',
    period: '2020.01 — 2022.03',
    headline: '초기 기획부터 참여해 iOS와 Android 스토어에 출시했습니다.',
    summary:
      '프로필을 넘겨 보며 상대를 탐색하는 소셜 앱입니다. 콩스튜디오코리아와 콩랩스에서 같은 제품의 초기 기획과 개발, 출시를 함께했습니다.',
    work: '앱의 전반적인 UI와 내비게이션을 구현했습니다. 손가락 움직임에 맞춰 프로필이 넘어가도록 제스처와 애니메이션을 연결하고 사용자 심사 화면을 만들었습니다.',
    result: '다국어 환경을 적용하고 Jenkins와 GitLab으로 빌드를 자동화해 양대 스토어 출시까지 이어갔습니다.',
    tags: ['React Native', 'Reanimated', 'Gesture Handler', 'Jenkins'],
  },
  {
    id: 'agents',
    title: 'AI 코딩 워크플로우',
    label: '개발 환경',
    period: '2025.08 — 2026.06',
    headline: '팀원 8명이 함께 쓰는 AI 코드 작성·검증 절차를 만들었습니다.',
    summary:
      '개발자마다 AI에 전달하는 프로젝트 설명과 작업 규칙이 달라서 같은 기능을 요청해도 결과가 제각각이었습니다.',
    work: '프로젝트 구조와 코드 작성 규칙을 공통 문서로 정리했습니다. 요구사항 분석, 구현, 테스트와 리뷰를 나누고 Git Worktree에서 병렬로 작업하게 했습니다. 타입 검사나 테스트에 실패한 코드는 수정 단계로 돌아가도록 구성했습니다.',
    result:
      '팀원 8명이 실무에 도입했습니다. 도입 후 코드 리뷰에서 컨벤션 위반 지적은 0회였고, 개발팀 간담회에서 우수 사례로 선정됐습니다.',
    tags: ['Claude Code', 'Git Worktree', 'TypeScript', 'ESLint'],
  },
]

export const projects = [...workProjects, ...webProjects]
export const companies = [
  {
    name: '더블티',
    position: '모바일 개발자 · 연구원',
    dates: '2025.01 — 2026.06',
    duration: '1년 6개월',
    description: '근태 관리, 산업 안전, 그룹웨어, B2B 커머스 앱을 개발하고 팀의 AI 개발 환경을 구축했습니다.',
    projects: ['works', 'beacon', 'haimdall', 'jikgu', 'agents'],
  },
  {
    name: '더블유쓰리컴퍼니',
    position: '모바일 개발',
    dates: '2024.08 — 2024.12',
    duration: '5개월',
    description: 'Moji의 탐색·매칭·채팅 기능을 개발하고 iOS와 Android 배포를 담당했습니다.',
    projects: ['moji'],
  },
  {
    name: '콩랩스',
    position: '모바일 개발',
    dates: '2022.01 — 2022.03',
    duration: '3개월',
    description: 'MeCute의 사용자 탐색 기능과 다국어 지원을 다듬고 양대 스토어에 출시했습니다.',
    projects: ['mecute'],
  },
  {
    name: '콩스튜디오코리아',
    position: '프론트엔드 개발',
    dates: '2020.01 — 2022.01',
    duration: '2년 1개월',
    description: 'MeCute의 초기 기획에 참여해 화면 구조와 내비게이션, 프로필 스와이프 동작을 구현했습니다.',
    projects: ['mecute'],
  },
]

export const skills = [
  ['모바일', 'React Native', 'iOS', 'Android'],
  ['네이티브', 'Swift', 'Kotlin', 'BLE', 'Core Location'],
  ['상태·통신', 'Zustand', 'React Query', 'Socket.IO', 'Firebase'],
  ['테스트·배포', 'Vitest', 'Jest', 'Sentry', 'Jenkins', 'Vercel'],
  ['웹', 'React', 'TypeScript', 'JavaScript', 'React Router', 'Vite'],
]
export function projectFromHash(hash: string) {
  return projects.find((item) => hash === '#project-' + item.id)
}
