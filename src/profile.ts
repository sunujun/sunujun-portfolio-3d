export const profile = {
  name: '오성준',
  role: '모바일·웹 개발자',
  total: '4년 2개월',
  email: 'tiger8708@gmail.com',
  github: 'https://github.com/sunujun',
  velog: 'https://velog.io/@sunujun/posts',
  resume: '/seongjun-oh-resume.pdf',
}

// Android 14 emulator, a single text message appended to 100. Two runs of 30 per version.
export const chatRender = {
  before: '27.16ms',
  after: '17.31ms',
  reduction: 36,
} as const

export type Project = {
  id: string
  title: string
  label: string
  period: string
  headline: string
  summary: string
  workLabel?: string
  work: string
  readCounts?: { messages: number; before: number; after: number }[]
  resultLabel?: string
  result: string
  tags: string[]
  service?: string
  operation?: { title: string; text: string }
  preview?: { src: string; alt: string; width: number; height: number }
  links?: { primary: { label: string; href: string }; source: string }
}

export const webProjects: Project[] = [
  {
    id: 'framepick',
    title: 'Framepick',
    label: '로컬 AI 화면 분석 도구',
    preview: {
      src: '/framepick.png',
      width: 2004,
      height: 1278,
      alt: '음반 검색 화면과 AI가 목록으로 분류한 근거를 함께 보여 주는 Framepick',
    },
    period: '개인 프로젝트 · 2026.12',
    headline: '웹사이트 50곳에서 Qwen 호출을 17회에서 9회로 줄여 평균 분류 시간을 31.7% 단축했습니다.',
    summary:
      '개발할 때 모아 둔 스크린샷을 화면 속 문구로 찾고, 구현한 웹페이지의 수정 전후를 비교하는 Mac용 도구를 만들었습니다. AI가 집중 타이머를 대시보드로 잘못 분류한 게 개선의 출발점이었습니다. 누적 기록 카드가 눈에 띄지만, 정작 사용자가 누르는 건 타이머 옆의 재생 버튼입니다.',
    workLabel: '이 버튼을 누르면 어디가 바뀔까?',
    work: 'Playwright로 버튼과 결과 영역의 위치를 기록하고, 눌렀을 때 실제로 바뀐 영역을 따로 표시했습니다. 검색 범위처럼 하나만 고르는 선택지는 한 묶음으로 처리했습니다. 817개 도메인에서 수집한 이 정보와 SigLIP 이미지 특징으로 화면 유형과 조작 목적을 학습시켰습니다. 도메인별로 5겹 교차 검증을 거친 뒤, 새 분류기와 기존 분류기의 답과 점수 차를 보고 Qwen에 다시 물을 화면을 골랐습니다.',
    resultLabel: '더 빨라진 v8을 기본값으로 바꾸지 않은 이유',
    result:
      'v6.2와 v8 모두 대표 유형을 39곳에서 맞혔습니다. 설정 기능을 잘못 제안한 경우는 8건에서 7건으로 줄었지만, 세 버전 모두 실제 설정 7곳 중 2곳만 검토 후보로 제안했습니다. 놓친 5곳에서는 링크로 만든 필터나 스위치, 다이얼이 입력 목록에서 빠져 있었습니다. v6.2를 기본으로 유지하고 v8과 v8.1은 실험용으로 남겼습니다.',
    tags: ['Python', 'FastAPI', 'Playwright', 'Qwen3-VL', 'SigLIP', 'MLflow'],
    links: {
      primary: {
        label: '개선 과정과 실험 기록',
        href: 'https://github.com/sunujun/framepick/blob/main/docs/decisions.md',
      },
      source: 'https://github.com/sunujun/framepick',
    },
  },
  {
    id: 'proofrun',
    title: 'Proofrun',
    label: 'AI 코드 검증 도구',
    period: '개인 프로젝트 · 2026.12',
    headline: '코딩 에이전트가 고친 코드를 테스트하고, 로컬 AI가 다음 점검 항목을 추천합니다.',
    summary:
      '테스트가 전부 통과해도 어제보다 하나가 줄었다면 확인이 필요합니다. 최근 커밋과 작업 폴더에서 테스트를 각각 실행해 새로 실패한 항목과 사라진 항목을 구분했습니다. 에이전트가 문제를 재현할 수 있게 실행 명령과 비교 결과를 한 문서에 담았습니다.',
    workLabel: '로컬 AI에 맡긴 역할',
    work: '통과 여부는 Python 코드로 판정하고, 다음 점검 항목은 Qwen3가 고르도록 했습니다. 기능 테스트가 실패하면 성능 경고는 빼고 실패 정보만 전달합니다. 선택지 순서가 추천에 미치는 영향을 줄이기 위해 네 후보의 순서를 바꿔 네 번 채점하고 평균을 냈습니다.',
    resultLabel: 'Fold 초기 버전에 오류를 넣어 본 결과',
    result:
      'Fold의 임시 사본에서 가상 스크롤 설정을 바꿔 카드 55개가 한꺼번에 그려지게 했습니다. 당시 테스트 137개 중 ‘렌더링한 카드가 40개 미만인지’ 확인하는 한 건이 실패했습니다. 설정을 되돌리자 137개 모두 통과했습니다.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Qwen3', 'MLX', 'Playwright'],
    links: {
      primary: { label: '실행 화면 보기', href: '/proofrun.png' },
      source: 'https://github.com/sunujun/proofrun',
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
  {
    id: 'fold',
    title: 'Fold',
    label: '실시간 협업 도구',
    period: '개인 프로젝트 · 2026.12',
    headline: '두 AI 에이전트와 병렬로 개발한 협업 도구입니다. 4Mbps 환경에서 모바일 LCP를 73.5% 줄였습니다.',
    summary:
      '칸반 보드에서 작업을 나누고 회의 노트를 함께 편집하는 Fold를 만들었습니다. 두 창에서 같은 작업을 열고 제목을 바꿔 보니, 다른 창에는 ‘실시간 동기화’가 떠 있는데도 예전 제목이 남았습니다. 변경 알림은 도착했지만 최신 작업을 가져오는 요청이 실패한 상태였습니다.',
    workLabel: '두 에이전트에 맡긴 일과 직접 확인한 일',
    work: 'Orca에서 Git 워크트리 세 개를 열었습니다. 두 Codex 에이전트에 검색과 목록 개선을 각각 맡기고, 저는 조회 실패를 재현해 재시도 기능을 추가했습니다. 직접 만든 Proofrun으로 각 작업을 따로 검사한 뒤, 세 변경을 임시로 합쳐 테스트를 다시 돌렸습니다. 동료가 작업을 추가하면 읽던 위치가 유지되고, 내가 필터를 바꾸면 첫 행으로 돌아오는지도 확인했습니다.',
    operation: {
      title: '동료가 여섯 번 수정하면 몇 번 읽어야 할까?',
      text: '알림이 올 때마다 진행 중인 조회를 취소해 처음부터 다시 읽고 있었습니다. 첫 응답의 버전이 최신 알림보다 낮을 때만 다시 읽도록 바꿨습니다. 응답을 420ms 늦춘 실험에서 조회는 6회에서 2회로, 취소는 5회에서 0회로 줄었습니다. 상대 화면에 마지막 제목이 표시되는 것도 확인했습니다.',
    },
    resultLabel: '휴대폰에서 직접 확인한 결과',
    result:
      '열마다 스크롤 위치를 따로 기억하도록 바꾸고 키보드가 올라오면 검색창을 보이는 영역 안에 배치했습니다. Android Chrome에서 스와이프 3회 중 카드가 끌려간 경우는 없었습니다. 한글 입력 중 화면 높이가 662px에서 363px로 줄어도 검색창과 첫 결과가 모두 보였습니다.',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'TanStack Query',
      'SSE',
      'Yjs',
      'SQLite',
      'Orca',
      'Codex',
      'Proofrun',
    ],
    preview: {
      src: '/fold-board.jpg',
      alt: 'Fold에서 Orbit 앱 리뉴얼 작업을 할 일, 진행 중, 검토 중, 완료로 나눈 칸반 보드',
      width: 1440,
      height: 900,
    },
    links: {
      primary: {
        label: '성능 개선 기록',
        href: 'https://github.com/sunujun/fold-workspace/blob/main/docs/mobile-and-sync.md',
      },
      source: 'https://github.com/sunujun/fold-workspace',
    },
  },
]

export const appProjects: Project[] = [
  {
    id: 'haimdall',
    title: '헤임달',
    label: '산업안전 교육',
    period: '2025.07 — 2025.11',
    headline: '텍스트·음성·사진 번역을 15개 언어로 지원했습니다.',
    summary:
      '현장에서는 낯선 언어를 키보드로 입력하기 어려웠습니다. 말하거나 안내문을 촬영해 번역할 수 있도록 Papago API와 ML Kit 문자 인식을 연결했습니다.',
    work: '운영체제마다 음성 인식률이 달라 iOS용 브리지를 Swift로 직접 작성하고 Android 모듈을 개선했습니다. 기기 언어를 자동으로 감지하되, 사용자가 앱에서 바꾼 언어를 우선하도록 했습니다.',
    operation: {
      title: '영상 이어 보기와 교육 이수',
      text: '이어 보기에는 마지막 재생 위치가 필요하지만, 교육 이수에는 실제로 본 구간이 중요했습니다. 시청 구간을 따로 기록해 서버가 이수 여부를 판정하도록 하고, 아직 보지 않은 구간으로 건너뛰는 동작을 제한했습니다.',
    },
    resultLabel: '빌드 자동화와 배포',
    result:
      '개발·검증·운영 환경별로 설정을 분리하고 빌드를 자동화했습니다. iOS와 Android 각 3종씩, 총 6종의 빌드와 배포를 혼자 맡았습니다.',
    tags: ['React Native', 'Swift', 'Kotlin', 'ML Kit', 'Papago', 'i18next'],
    service: 'https://www.doublt.com/solution/haimdall/service',
  },
  {
    id: 'works',
    title: 'DoubleUWorks',
    label: '모바일 그룹웨어',
    period: '2025.12 — 2026.03',
    headline: '전자결재·근태·메일·인사 기능과 실시간 채팅을 개발했습니다.',
    summary:
      '전자결재와 일정 화면에서 자주 쓰는 날짜·시간 선택기를 iOS와 Android에 각각 직접 구현했습니다. iOS 다크 모드의 색상 문제와 Android의 화면 여백 차이를 네이티브 모듈에서 처리해 React Native에서는 같은 방식으로 사용할 수 있게 했습니다.',
    workLabel: '새 메시지가 오면 기존 말풍선까지 다시 그려졌습니다',
    work: '텍스트 한 줄이 올 때마다 대화방의 사진과 영상 목록을 다시 만들고 있었습니다. 이 목록을 참조하는 함수까지 바뀌면서 React.memo를 적용한 말풍선도 다시 그려졌습니다. 사진과 영상 목록은 사용자가 미디어를 누를 때 만들고, 메시지 묶음 정보는 ref로 읽어 renderItem을 재사용하도록 바꿨습니다.',
    readCounts: [
      { messages: 1, before: 1, after: 1 },
      { messages: 10, before: 10, after: 1 },
      { messages: 50, before: 50, after: 1 },
    ],
    operation: {
      title: '앱이 꺼진 상태에서 알림을 눌렀을 때',
      text: 'FCM 알림을 누르면 간혹 대화방이 열리지 않았습니다. 로그를 대조해 보니 화면 이동 요청이 내비게이션 초기화보다 빨랐습니다. 채팅방 ID를 MMKV에 저장했다가 초기화가 끝나면 해당 대화방을 한 번만 열도록 고쳤습니다.',
    },
    resultLabel: '테스트와 문서 자동화',
    result:
      '전자결재·일정·채팅 화면에 단위·통합 테스트를 작성했습니다. 테스트를 실행할 때마다 명세 문서도 자동으로 갱신되도록 했습니다.',
    tags: ['React Native', 'Zustand', 'Socket.IO', 'FCM', 'MMKV', 'Jest'],
    service: 'https://www.doublt.com/solution/doublt-works/service',
  },
  {
    id: 'beacon',
    title: '자동 근태 관리 앱',
    label: '실내 위치 시각화',
    period: '초기 개발 2025.01 — 2025.06 · 장애 관련 코드 수정 2026.03 — 04',
    headline: '출퇴근을 자동으로 기록하고 실내 위치를 웹과 앱에서 3D로 시각화했습니다.',
    summary:
      '앱을 열지 않아도 출퇴근을 기록할 수 있도록 설계부터 운영까지 단독으로 맡았습니다. 지오펜싱으로 회사 반경 100m 진입과 이탈을 감지하고, 건물 안에서는 BLE 비콘 신호 세기로 위치를 추정했습니다.',
    work: '재부팅 직후와 절전 모드에도 스캔이 이어지도록 Android 네이티브 모듈 5개를 작성하고 iOS에서는 Core Location을 활용했습니다. 실내 위치는 Three.js로 시각화했습니다. 웹은 Docker 설정을 작성해 빌드하고 서버에 직접 배포해 동작을 확인했습니다.',
    operation: {
      title: '감지한 출입 이벤트가 서버에 도착하지 않은 이유',
      text: '인증 오류로 사용자 정보가 비워진 상태에서 비콘 이벤트가 들어오면, 백그라운드 작업이 로그를 만들다가 중단됐습니다. 서버에 요청을 보내기 전이었습니다. 이 조건을 재현해 사용자 정보 처리 방식을 고치고 Sentry에 실패한 단계를 남겼습니다.',
    },
    resultLabel: '검증 범위',
    result:
      '지오펜스 처리에서도 비슷한 문제가 있어 로그인 여부와 진입·이탈을 조합한 회귀 테스트 4건을 추가했습니다. 모의 환경에서 각 경우에 예외 없이 로그 전송 함수를 호출하는지 확인했습니다. 실제 출퇴근 내역과 최종 근태 기록은 별도로 대조했습니다.',
    tags: ['BLE', 'Kotlin', 'Core Location', 'Sentry', 'Three.js', 'Docker'],
  },
  {
    id: 'jikgu',
    title: 'JikguRound',
    label: 'B2B 커머스',
    period: '2026.02 — 2026.06',
    headline: '구매자의 요청서와 공급자의 제안서를 같은 거래의 채팅방으로 연결했습니다.',
    summary:
      '거래에 참여한 두 사람이 서로 다른 화면에서 대화를 시작해도 같은 채팅방과 진행 상태를 볼 수 있어야 했습니다. 요청서와 제안서의 유형과 ID를 공통 형식으로 전달하도록 정리했습니다.',
    work: '로그인이 필요한 경우 인증 직후 사용자가 하려던 작업을 이어서 실행하도록 했습니다. 토큰이 만료돼 요청이 한꺼번에 몰릴 때는 대기열을 두고 한 번만 갱신했습니다.',
    result:
      '구매자와 공급자 화면을 한 앱에서 운영했습니다. 공통 디자인 시스템을 설계하고 디자이너와 OKLCH 색상 규칙을 정해 라이트·다크 모드의 밝기를 맞췄습니다.',
    tags: ['React Native', 'TypeScript', 'OKLCH', 'WebView'],
    service: 'https://www.doublt.com/solution/jikguround/service',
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
]

export const aiProject = {
  id: 'agents',
  title: 'AI 코드 검증 자동화',
  period: '2025.08 — 2026.06',
  headline: '팀원 8명이 도입한 AI 코드 검증 절차',
  summary:
    'Claude Code로 작업할 때마다 팀원들이 프로젝트 구조와 코딩 규칙을 다시 설명하고 있었습니다. 공통 지침을 CLAUDE.md에 정리하고, 생성된 코드가 팀의 기준을 따르는지 자동으로 검사하도록 했습니다.',
  steps: [
    {
      title: '작업 분리',
      text: '요구사항을 작은 작업으로 나눴습니다. 에이전트들이 각자 코드를 수정할 수 있도록 Git Worktree로 작업 공간을 분리했습니다.',
    },
    {
      title: '코드 검사와 재시도',
      text: '타입 검사, ESLint, 테스트 중 하나라도 실패하면 구현 에이전트가 코드를 고친 뒤 다시 검사합니다. 같은 오류로 수정이 무한히 반복되지 않게 재시도 횟수를 제한했습니다.',
    },
    {
      title: '코드 리뷰',
      text: '구현과 리뷰를 서로 다른 에이전트에 맡겼습니다. 팀원들이 바로 적용해 볼 수 있도록 실제 작업 예시와 사용 가이드를 공유했습니다.',
    },
  ],
  result: '개발팀 간담회 우수 사례 선정',
}
export const workProjects = [...appProjects, aiProject]
export const projects = [...workProjects, ...webProjects]
export const companies = [
  {
    name: '더블티',
    position: '모바일 개발자 · 연구원',
    dates: '2025.01 — 2026.06',
    duration: '1년 6개월',
    description:
      '그룹웨어 앱 더블유웍스에서 전자결재·근태·메일·인사와 실시간 채팅을 개발했습니다. 산업안전 교육과 B2B 커머스 앱도 맡았고, Three.js로 웹과 앱에 실내 위치를 시각화했습니다. 팀원 8명이 도입한 AI 코드 검증 절차를 설계했습니다.',
    projects: ['haimdall', 'works', 'beacon', 'jikgu', 'agents'],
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
  ['개발 자동화', 'Claude Code', 'Codex', 'Orca', 'Git Worktree', 'Proofrun', 'ESLint'],
  ['AI 도구 개발', 'Python', 'FastAPI', 'PostgreSQL', 'Qwen3', 'MLX'],
  ['화면 분석', 'Playwright', 'SigLIP', 'Qwen3-VL', 'MLflow'],
  ['챗봇 설계', 'Gemini API', 'Claude API', 'OpenAI API'],
  ['웹', 'React', 'Next.js', 'TypeScript', 'Three.js', 'Docker'],
]
export function projectFromHash(hash: string) {
  return projects.find((item) => hash === '#project-' + item.id)
}
