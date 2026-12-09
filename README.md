# RE1777-6 공식 홈페이지

충북 보은 속리산 인근 독채 펜션 리(Re)1777-6의 한국어·영어 정적 사이트입니다. 한국어는 `index.html`, 영어는 `en/index.html`에 있습니다. 웹사이트 주소는 https://swansister.github.io/re1777-6/ 입니다.

## 로컬 실행과 수정

`python3 -m http.server 8000`을 저장소 루트에서 실행하고 `http://localhost:8000/`으로 접속합니다. HTML 두 파일에서 문구와 시설 정보를, `style.css`에서 디자인을 수정합니다. 사업자 정보는 사업자등록증 등 확인 가능한 자료를 기준으로 두 언어에 모두 반영합니다.

공식 네이버 예약 주소와 인스타그램 주소를 확인한 뒤 `site-config.js`의 `naverBookingUrl`, `instagramUrl`에 HTTPS URL을 입력합니다. 예약 주소가 비어 있으면 버튼은 숙소명과 주소를 넣은 네이버 검색으로 연결합니다. 대표자, 전화, 이메일이 확인되면 예약 안내와 사업자 정보 영역에 추가합니다.

사진은 제공된 실제 숙소 사진을 사용합니다. 외관 사진(IMG_0883)을 기기별 히어로와 갤러리에, IMG_0365를 침실에, IMG_0375를 욕실에 사용했습니다. IMG_0532는 인물이 나오지 않게 창과 수영장 가장자리만 잘라 사용했습니다. 가로 원본은 욕실 사진이므로 외관 사진으로 데스크톱 가로 크롭을 만들었습니다. 사진마다 EXIF 방향을 적용하고 WebP로 압축했습니다. 갤러리에 새 사진을 넣을 때는 작은 버전과 확대용 버전을 함께 추가하고, `srcset` 및 대체 텍스트를 갱신합니다.

향후 앱 운영 주체와 문서가 확정되면 `privacy/index.html` 및 `support/index.html`을 만들고, 두 언어 페이지의 하단과 사이트맵에 연결할 수 있습니다.

## GitHub Pages 배포

저장소의 **Settings → Pages**에서 **Deploy from a branch**, **main**, **/ (root)**를 선택합니다. 변경사항을 커밋해 `main`에 푸시하면 다시 배포됩니다. `.nojekyll`을 유지합니다. **Enforce HTTPS**가 활성화된 상태에서 공개 URL을 확인합니다.

개인 도메인을 연결할 경우 Pages의 Custom domain과 DNS를 설정하고, 두 HTML의 canonical·hreflang·Open Graph·구조화 데이터 및 `sitemap.xml`, `robots.txt`에 기록된 공개 URL을 갱신합니다. 사이트 리소스는 상대 경로를 사용합니다. GitHub 계정 도메인의 검색 로봇 정책은 호스트 루트 `/robots.txt`가 결정합니다. 이 저장소의 `robots.txt`는 현재 프로젝트 경로에 게시되며, 전용 도메인 연결 시에는 호스트 루트에 게시됩니다.

## Google Search Console 인증

1. Search Console에서 **URL 접두어** 속성으로 `https://swansister.github.io/re1777-6/`을 추가합니다.
2. **HTML 파일**을 선택했다면 Google이 내려준 파일을 파일명과 내용 그대로 저장소 루트에 복사하고 푸시합니다. 배포 후 Search Console에 표시된 인증 파일 URL을 열고 **확인**을 누릅니다.
3. **HTML 태그**를 선택했다면 발급받은 `google-site-verification` 태그를 루트 `index.html`의 `<head>`에 넣고 푸시합니다. 공개 페이지 소스에 실제 태그가 들어간 뒤 **확인**을 누릅니다.
4. 인증을 유지하려면 사용한 파일 또는 태그를 계속 게시합니다. Search Console의 **사이트맵** 메뉴에서 `sitemap.xml`을 제출할 수 있습니다.

[Google Search Console 소유권 인증 안내](https://support.google.com/webmasters/answer/9008080?hl=ko) · [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
