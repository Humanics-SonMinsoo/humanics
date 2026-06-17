# Vercel 배포 및 도메인 (humanics.kr)

## 1. 사전 준비

- GitHub에 이 프로젝트를 푸시해 두세요.
- 도메인 **humanics.kr** / **www.humanics.kr** DNS 설정 권한이 있어야 합니다.

## 2. Vercel에 프로젝트 연결

1. [vercel.com](https://vercel.com) 로그인 → **Add New… → Project**
2. Git 저장소 **Import** (`humanics-website` 등)
3. **Framework Preset**: Next.js (자동 인식)
4. **Root Directory**: 저장소 루트 (기본값)
5. **Build Command**: `npm run build`
6. **Install Command**: `npm install`

## 3. 환경 변수 (선택)

| 이름 | 값 | 설명 |
|------|-----|------|
| `NEXT_PUBLIC_SITE_URL` | `https://www.humanics.kr` | OG/메타 URL (끝 슬래시 없이) |

세짐 사이트와 동일 Vercel 팀을 쓰면 프로젝트만 추가하면 됩니다.

## 4. 커스텀 도메인 연결

1. Vercel 프로젝트 → **Settings → Domains**
2. **`www.humanics.kr`** 추가 (권장 메인)
3. **`humanics.kr`** 추가 → `www`로 리다이렉트 설정 권장

DNS (도메인 업체에서):

- `www` → **CNAME** → `cname.vercel-dns.com` (Vercel 화면 값 기준)
- 루트 `humanics.kr` → Vercel 안내 **A 레코드** 또는 **ALIAS**

DNS 반영까지 수 분~48시간 걸릴 수 있습니다.

## 5. 배포 확인

- `https://www.humanics.kr` 접속
- 로고·세짐/Humania 링크·푸터·사업 문의 이메일 표시 확인
- 모바일(세로 로고) / 데스크톱(가로 로고) 확인

## 6. 로컬에서 Vercel CLI로 배포 (선택)

```bash
npm i -g vercel
cd humanics
vercel login
vercel        # 프리뷰
vercel --prod # 프로덕션
```

Git 연동 없이 CLI만으로도 배포할 수 있습니다. 이후 Domains에서 `humanics.kr`을 연결하세요.

## 7. 운영 시 참고

- 코드 수정 후 `main` 브랜치에 push하면 Vercel이 자동 재배포합니다.
- 이미지는 `public/images/` 에 있습니다. 파일명을 바꾸면 `src/app/page.tsx` 경로도 맞춰 주세요.
