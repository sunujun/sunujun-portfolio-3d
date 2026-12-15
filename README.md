# 오성준의 3D 스크롤 포트폴리오

[3D 데모 열기](https://sunujun-portfolio-3d.vercel.app/) · [15초 자동 재생](https://sunujun-portfolio-3d.vercel.app/?play=1) · [경력 바로 보기](https://sunujun-portfolio-3d.vercel.app/#experience)

스크롤을 내리면 파란 키캡이 들리고 스프링과 회로 기판이 나타납니다. 스위치가 다시 조립될 때까지 웹과 모바일 개발 경험, 채팅 화면의 렌더링 시간을 줄인 과정을 소개합니다.

![코드 기호를 새긴 파란 키캡과 개발자 소개 화면](public/intro.jpg)

하단의 숫자로 장면을 선택하거나 **이력 바로 보기**로 경력과 프로젝트를 확인할 수 있습니다. [기존 이력 포트폴리오](https://sunujun-portfolio.vercel.app/)는 별도 저장소에서 관리합니다.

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

기본 개발 주소는 `http://127.0.0.1:5188/`입니다. `npm test`는 장면 전환, 모바일 캔버스 크기, 3D 모델의 그리기 부하, 프로젝트 링크, 세션 플래너를 검사합니다. `npm run build`는 타입 검사와 빌드를 거쳐 `dist/`를 생성합니다. `npm run offline`은 폰트와 PDF를 포함한 단일 HTML 파일을 만듭니다.

## 첫 화면과 글꼴

첫 화면에는 [키캡의 정지 이미지](public/key0.webp)를 먼저 표시합니다. 이름의 등장 애니메이션은 CSS로 시작하고, WebGL이 첫 장면을 그린 뒤에 이미지와 캔버스를 교체합니다. 경력과 프로젝트로 바로 들어오면 3D 초기화를 건너뜁니다.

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
