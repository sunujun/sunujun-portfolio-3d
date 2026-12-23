# 오성준 · 모바일·웹 프론트엔드 개발자의 3D 포트폴리오

[3D 데모 열기](https://sunujun-portfolio-3d.vercel.app/) · [15초 자동 재생](https://sunujun-portfolio-3d.vercel.app/?play=1) · [경력 바로 보기](https://sunujun-portfolio-3d.vercel.app/#experience)

React Native로 만든 모바일 앱과 React, TypeScript로 구현한 웹 프로젝트를 소개합니다. 스크롤을 내리면 파란 키캡이 들리고 스프링과 회로 기판이 나타납니다.

- 두 번째 장면에서는 [헤임달](https://sunujun-portfolio-3d.vercel.app/#project-haimdall)의 15개 언어 번역 기능을 소개합니다.
- 세 번째 장면에서는 팀원 8명이 도입한 [AI 코드 검증 절차](https://sunujun-portfolio-3d.vercel.app/#project-agents)를 보여 줍니다.
- 마지막에는 [DoubleUWorks](https://sunujun-portfolio-3d.vercel.app/#project-works)의 채팅 목록 최적화와 측정 결과를 소개합니다. Android 14 에뮬레이터에서 가상 메시지 100개에 텍스트 1개를 추가할 때 채팅 목록의 평균 렌더링 시간이 27.16ms에서 17.31ms로 줄었습니다. 두 버전을 60회씩 실행해 입력별 React Profiler `actualDuration` 합계를 비교했습니다.

![코드 기호를 새긴 파란 키캡과 개발자 소개 화면](public/intro.jpg)

하단의 숫자로 장면을 선택하거나 **이력 바로 보기**로 경력과 앱 개발 실무를 확인할 수 있습니다. [웹 프로젝트](https://sunujun-portfolio-3d.vercel.app/#web)에서는 [Framepick](https://sunujun-portfolio-3d.vercel.app/#project-framepick)의 로컬 모델 메모리 실험과 [Proofrun](https://sunujun-portfolio-3d.vercel.app/#project-proofrun)의 AI 추천 검증 기록을 볼 수 있습니다. [컨퍼런스 세션 플래너](https://sunujun-portfolio-3d.vercel.app/#project-conference)와 협업 도구 [Fold](https://sunujun-portfolio-3d.vercel.app/#project-fold)도 소개합니다.

## Framepick에서 8B 모델을 한 번만 불러오는 방법

[Framepick](https://sunujun-portfolio-3d.vercel.app/#project-framepick)은 개발할 때 모아 둔 스크린샷을 문구나 화면 유형으로 찾고 웹페이지의 수정 전후를 비교하는 Mac용 도구입니다. 스크린샷의 대표 유형을 Qwen3-VL 4B로 분류하고, 유형 이름의 첫 토큰에 매긴 점수가 0.999 미만이거나 점수를 읽지 못했을 때만 8B가 같은 화면을 다시 읽습니다.

새 웹사이트 50곳에서 8B가 필요했던 화면은 15장이었습니다. 나머지 35장을 처리할 때도 8B가 메모리에 남아 있어, 두 모델을 불러오고 종료하는 순서를 바꿔 봤습니다. 같은 이미지와 질문을 같은 순서로 각 방식에서 한 번씩 실행하고 MLflow에 기록했습니다.

| 모델 실행 방식 | 최종 정답 | 8B 시작 | 최대 물리 메모리 | 초기 준비 포함 50장 처리 |
| --- | ---: | ---: | ---: | ---: |
| 두 모델을 함께 준비 | 44/50 | 1회 | 11.37GiB | 170.98초 |
| 필요할 때마다 모델 교체 | 44/50 | 15회 | 6.85GiB | 227.22초 |
| 4B로 모두 분류한 뒤 모아서 재검토 | 44/50 | 1회 | 6.87GiB | 166.30초 |

세 방식에서 화면별 최종 판정까지 같았습니다. 4B가 42장을 맞혔고, 8B가 오답 4장을 바로잡으면서 정답 2장을 오답으로 바꿨습니다. 재검토할 화면을 모으면 두 모델을 함께 준비했을 때보다 **최대 메모리가 39.6% 줄었습니다**. 대신 재검토 대상 15장은 4B 판정 후 다른 화면을 처리하는 동안 평균 76.44초 기다렸습니다. 여러 장을 한꺼번에 정리할 때는 이 방식을 쓰고, 한 장의 답이 바로 필요할 때는 그 자리에서 모델을 교체합니다.

Apple M2 Pro 32GiB에서 약 25ms마다 실행 중인 모델 서버의 물리 메모리 점유량을 합산해 최댓값을 구했습니다. 전체 처리 시간에는 모델 시작과 종료가 포함됩니다. 사이트별로 한 장씩 선별했고, 추론 전에 두 에이전트가 독립적으로 정한 기준 유형을 사용했습니다. 별도의 사람 검수는 거치지 않았습니다. 한 차례의 로컬 측정이므로 작은 속도 차이는 반복 실행 시 달라질 수 있습니다.

[로컬 측정 기록 CSV](public/framepick-benchmark.csv) · [비교 화면 열기](https://sunujun-portfolio-3d.vercel.app/#project-framepick)

CSV의 `cascade`, `lazy`, `queued`는 표의 순서대로 동시 로드, 즉시 교체, 일괄 교체입니다. 세 방식에서 `sample` 번호가 같으면 같은 화면입니다. 방식별로 `correct`를 합산하고, `peak_mib`의 최댓값을 1,024로 나누면 GiB 단위로 비교할 수 있습니다. `prepare_ms`와 `batch_wall_ms`는 각 방식의 첫 행에만 기록한 초기 준비 시간과 전체 소요 시간입니다. `wait_ms`는 재검토를 기다린 시간으로, 전체 시간에 다시 더하지 않습니다. 원본 이미지와 사이트 주소는 제외했습니다.

이번 실행 방식 비교는 로컬 개발 버전으로 진행했습니다. [공개 소스](https://github.com/sunujun/framepick)와 [기존 개발 기록](https://github.com/sunujun/framepick/blob/main/docs/decisions.md)에는 Playwright로 수집한 조작 정보와 SigLIP을 사용한 이전 실험이 담겨 있습니다. [공개 버전의 v6.2·v8·v8.1 평가](https://github.com/sunujun/framepick/tree/main/evaluation)는 대상 사이트와 분류 방식이 달라 위 표와 직접 비교할 수 없습니다.

## Proofrun으로 에이전트 작업과 AI 추천 검증하기

[Proofrun](https://github.com/sunujun/proofrun)의 Flow에 Orca 워크트리를 연결해 파일 중복과 검사 결과를 추적했습니다. Fold의 검색·목록·동기화 변경을 임시로 합쳤을 때 155개가 통과했습니다. 그 뒤 별도 복제본에서 창 활성화와 네트워크 복구가 겹치는 테스트를 추가했습니다. 동기화 수정 전에는 142개 중 5개가 실패했고, 수정 후에는 142개 모두 통과했습니다. 검색과 목록까지 합친 결과는 156개 통과였습니다.

포트폴리오에서 단계를 선택하면 Lab에 저장한 Qwen3 추천과 해당 실행의 분류 시간이 표시됩니다. 브라우저에서 모델을 호출하지 않습니다. 검사 판정은 Python이 담당합니다. [Fold 재현 방법](https://github.com/sunujun/proofrun/blob/main/docs/fold-workflow.md) · [실행별 권고와 시간](https://github.com/sunujun/proofrun/blob/main/docs/measurements/fold-recommendations.csv)

별도로 합성 예제 100건 중 12건을 살펴보고 Qwen3에 전달하는 입력을 바꿨습니다. Python에서 경고 기준과 우선순위를 먼저 계산하자 나머지 88건에서 기대한 조치와 일치한 추천이 23건에서 88건으로 늘었습니다. 합성 예제의 기준을 따르는지 비교한 실험입니다. [변경 전후 예측 100건](https://github.com/sunujun/proofrun/blob/main/docs/measurements/synthetic-priority.csv)

[Proofrun 공개 버전](https://github.com/sunujun/proofrun/commit/c12f842ee841b51162a84e874fa664455da39ef1) 자체도 Python 테스트 285개와 브라우저 검사 16개, Lab·Orca 전용 화면 검사로 검증했습니다. 실제 사용 중 파일 이름을 바꾸면 원래 경로의 중복 작업을 놓치는 문제와, 검증 도중 코드가 달라져도 승인 대기로 표시되던 문제를 수정했습니다.

## Fold에서 두 코딩 에이전트와 작업한 과정

[Fold 개발 사례](https://sunujun-portfolio-3d.vercel.app/#project-fold)에서 Orca로 검색과 목록 작업을 두 Codex 에이전트에 나눠 맡기고, 직접 수정한 동기화 코드와 함께 Proofrun으로 검증한 과정을 소개합니다. 조회 응답을 420ms 늦춘 상태에서 작업을 여섯 번 바꿨을 때 상대 화면이 마지막 제목을 받는지 확인했습니다.

Fold의 모바일 첫 화면은 화면 폭에 맞춘 배경을 미리 불러오도록 바꿨습니다. 로컬 Chromium에서 4Mbps로 제한하고 각 버전을 7회씩 실행한 결과 LCP 중앙값은 1,192ms에서 316ms로 줄고 FCP는 272ms에서 280ms로 늘었습니다. [테스트 조건과 실행별 측정값](https://github.com/sunujun/fold-workspace/blob/main/docs/mobile-and-sync.md)에서 실제 휴대폰에서 확인한 스크롤과 한글 검색 결과도 볼 수 있습니다.

## 성능 개선

데스크톱 브라우저에서 화면 크기를 390 × 844로 맞추고 첫 방문과 스크롤을 따로 측정했습니다.

### 첫 화면을 약 1초 앞당기기

이름이 뜬 뒤에도 키캡 자리에는 한동안 그림자만 보였습니다. 그래서 3D 모델을 준비하는 동안 [첫 장면과 같은 각도의 키캡 이미지](public/key0.webp)를 먼저 보여 주고, WebGL이 첫 프레임을 그리면 그 자리에서 캔버스로 교체했습니다.

글꼴은 이력서에 쓰는 글자를 추려 용량을 줄이고 HTML에서 미리 요청했습니다. 이름의 등장 애니메이션은 CSS로 옮겨 자바스크립트가 실행되기 전부터 시작하도록 했습니다.

| 첫 방문 | 개선 전 | 개선 후 | 감소율 |
| --- | ---: | ---: | ---: |
| 이름·소개·키캡이 함께 표시되기까지 | 1,748ms | **689ms** | **60.6%** |
| 웹 글꼴 3개 용량 | 659KB | 160KB | 75.8% |
| 초기 리소스 전송량 | 934KB | 516KB | 44.7% |

### 터치 스크롤 중 렌더링 부하 줄이기

손가락으로 스크롤할 때 장면이 끊겨 보여 터치 기기에서는 브라우저의 기본 스크롤을 쓰도록 바꿨습니다. 한 프레임에 입력이 여러 번 들어와도 마지막 위치를 한 번만 읽어 글자와 모델을 함께 움직입니다.

세로 화면 위쪽 22%는 어느 장면에서도 키캡이 지나가지 않아 캔버스에서 제외했습니다. 캔버스의 픽셀 비율도 최대 1.5로 제한해 그리는 픽셀 수를 56% 줄였습니다. 같은 재질로 함께 움직이는 부품은 묶어서 그립니다.

| 모바일 화면에서 측정한 렌더링 부하 | 개선 전 | 개선 후 |
| --- | ---: | ---: |
| 캔버스 해상도 | 780 × 1,688 | 585 × 988 |
| 프레임당 WebGL 그리기 호출 | 46회 | **32회** |
| 프레임당 GPU에 전달한 삼각형 | 83,234개 | 50,962개 |

<details>
<summary>측정 조건과 코드 변경 내역</summary>

- [첫 화면 개선 커밋](https://github.com/sunujun/sunujun-portfolio-3d/commit/19bbfde17b61624eb09b21d3da1ecc849f6a0f99) 전후 버전을 캐시 없이 각각 세 번 실행해 중앙값을 비교했습니다. 로컬 서버에서 각 요청에 100ms 지연을 주고 전체 전송 속도를 1MB/s로 제한했습니다.
- 첫 화면 표시 시간은 이 페이지에서 정의한 지표입니다. 글꼴 로딩이 끝나고 이름과 소개 문구의 불투명도가 90%를 넘었는지 확인했습니다. 이때 키캡 이미지의 로드와 CSS 적용이 끝났거나 3D 캔버스가 90% 넘게 보이는 첫 프레임까지 시간을 쟀습니다.
- 초기 전송량은 HTML과 파비콘을 제외한 리소스의 응답 본문 크기를 합산했습니다. 감소율은 반올림 전 값으로 계산했습니다.
- [스크롤 개선 커밋](https://github.com/sunujun/sunujun-portfolio-3d/commit/846111bb80c058fce5351b092958946a552be71a) 전후로 기기 픽셀 비율을 2로 맞추고 소개 구간을 3초간 자동 스크롤했습니다. 그리기 호출과 삼각형 수는 프레임별 중앙값이며 투명 부품의 양면을 그리는 비용도 포함합니다. 실제 휴대폰의 FPS는 측정하지 않았습니다.
- `npm test`로 [3D 모델의 그리기 부하](src/geometry.test.ts)와 [장면별 키캡 위치](src/motionBudget.test.ts)를 검사합니다. 빌드 후 `npm run check:fonts`로 글꼴의 합계 용량과 사전 로딩 설정을 검사합니다.

</details>

## 구현

- [Three.js 모델](src/Studio.ts)과 [회로 기판](src/SwitchBoard.ts)은 기본 도형과 캔버스 텍스처로 만들었습니다. 스크롤이 멈추고 포인터 움직임이 잦아들면 3D 장면을 다시 그리지 않습니다.
- [장면 전환](src/switchPose.ts)은 스크롤 진행률로 각 부품의 위치와 각도를 계산합니다. 스크롤을 올렸을 때도 같은 위치를 지나가도록 구간 사이의 값을 보간합니다.
- [스크롤과 타이포그래피](src/story.ts)는 터치 기기에서 브라우저의 기본 스크롤을 사용합니다. 마우스 휠에는 Lenis를 적용하고, GSAP으로 움직이는 글자와 3D 모델은 같은 스크롤 위치에 맞춰 그립니다.
- [모바일 렌더링](src/motionBudget.ts)은 키캡이 지나지 않는 상단 여백을 제외하고 캔버스 크기를 제한합니다. 경력이나 프로젝트 링크로 바로 들어오면 소개 화면으로 돌아올 때 3D 모듈을 불러옵니다.
- 주소에 `?play=1`을 붙이면 약 15초 동안 자동 재생되고, 직접 조작하면 재생이 멈춥니다.
- WebGL을 사용할 수 없으면 네 장의 정지 이미지로 장면을 전환합니다. 동작 줄이기를 켠 경우 긴 스크롤 구간을 생략합니다. [이력 본문](src/PaperResume.tsx)은 빌드 시 HTML로 생성합니다.

## 실행

Node.js 22.13 이상과 npm이 필요합니다.

```sh
npm ci
npm run dev
```

기본 개발 주소는 `http://127.0.0.1:5188/`입니다. `npm test`는 장면 전환, 모바일 캔버스 크기, 3D 모델의 그리기 부하, 프로젝트 링크, 세션 플래너를 검사합니다. `npm run build`는 타입 검사와 빌드를 거쳐 `dist/`를 생성합니다. `npm run offline`은 폰트와 이력서 PDF, Framepick 비교 결과 CSV를 포함한 단일 HTML 파일을 만듭니다.

## 웹 글꼴 갱신

[웹 글꼴](src/fonts)은 Pretendard와 Fraunces에서 필요한 글자를 추려 만들었습니다. 한글 글꼴은 Portfolio Sans로 이름을 바꾸었고, 영문 제목은 Fraunces의 가변 축을 유지합니다. 원본의 저작권과 라이선스는 [글꼴 라이선스](public/licenses)에 있습니다.

평소 빌드에는 저장소에 있는 글꼴을 사용합니다. 이력 내용을 수정해 한글 음절을 추가할 때는 `npm ci` 후 아래 명령으로 글꼴을 갱신할 수 있습니다.

```sh
python3 -m venv .venv
.venv/bin/python -m pip install 'fonttools[woff]==4.69.1'
.venv/bin/python scripts/subset-fonts.py
npm run build && npm run check:fonts
```

## 배포

GitHub의 `main` 브랜치를 Vercel 프로젝트 `sunujun-portfolio-3d`에 연결했습니다. 푸시할 때마다 Vercel이 [빌드 설정](vercel.json)에 따라 `npm ci`와 `npm run build`를 실행하고, 빌드에 성공하면 운영 주소를 갱신합니다.

## 참고

[Royal Pop](https://royal-pop-website.vercel.app/)의 스크롤 연출에서 영감을 받았습니다. 이 프로젝트에서는 직접 모델링한 키보드 스위치를 WebGL로 렌더링합니다. 사용한 폰트와 라이브러리의 라이선스는 [public/licenses](public/licenses/)에 있습니다.
