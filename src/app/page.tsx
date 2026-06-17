import Image from 'next/image'
import Footer from '@/components/Footer'
import { COMPANY_PUBLIC } from '@/data/company-public'
import styles from './HumanicsLanding.module.css'

const SEGYM_WEBSITE = 'https://segymkorea.com/'
const SEGYM_INSTAGRAM = 'https://www.instagram.com/segymkorea/'
const HUMANIA_PLAY_STORE =
  'https://play.google.com/store/apps/details?id=com.humanics.humania&hl=ko'
const HUMANIA_APP_STORE =
  'https://apps.apple.com/kr/app/%ED%9C%B4%EB%A8%B8%EB%8B%88%EC%95%84/id6747566761'

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.ambient} aria-hidden />

      <main className={styles.main}>
        <div className={styles.logoWrap}>
          <Image
            src="/images/logo-horizontal.png"
            alt="HUMANICS"
            width={352}
            height={64}
            priority
            className={styles.logoHorizontal}
          />
          <Image
            src="/images/logo-vertical.png"
            alt="HUMANICS"
            width={160}
            height={200}
            priority
            className={styles.logoVertical}
          />
        </div>

        <div className={styles.sloganBlock}>
          <p className={styles.sloganEn}>
            <strong>Body Engineering</strong>
            We engineer the human body
          </p>
          <p className={styles.sloganSub}>체성분 다음은 체성능</p>
        </div>

        <div className={styles.divider} aria-hidden />

        <div className={styles.products}>
          <section className={styles.productBlock} aria-label="세짐">
            <p className={styles.productLead}>
              AI 스마트 운동로봇 플랫폼, <span className={styles.productName}>세짐</span>
            </p>
            <div className={styles.linkCards}>
              <a
                href={SEGYM_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <span className={styles.linkCardIconWrap}>
                  <GlobeIcon className={styles.linkCardIcon} />
                </span>
                <span className={styles.linkCardBody}>
                  <span className={styles.linkCardBrand}>SEGYM</span>
                  <span className={styles.linkCardDesc}>Official Website</span>
                </span>
                <ArrowUpRightIcon className={styles.linkCardArrow} />
              </a>
              <a
                href={SEGYM_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <span className={styles.linkCardIconWrap}>
                  <InstagramIcon className={styles.linkCardIcon} />
                </span>
                <span className={styles.linkCardBody}>
                  <span className={styles.linkCardBrand}>SEGYM</span>
                  <span className={styles.linkCardDesc}>Instagram</span>
                </span>
                <ArrowUpRightIcon className={styles.linkCardArrow} />
              </a>
            </div>
          </section>

          <section className={styles.productBlock} aria-label="휴머니아">
            <p className={styles.productLead}>
              SEGYM 연동 피트니스 앱, <span className={styles.productName}>Humania</span>
            </p>
            <div className={styles.linkCards}>
              <a
                href={HUMANIA_APP_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <span className={styles.linkCardIconWrap}>
                  <AppleIcon className={styles.linkCardIcon} />
                </span>
                <span className={styles.linkCardBody}>
                  <span className={styles.linkCardBrand}>Humania</span>
                  <span className={styles.linkCardDesc}>App Store</span>
                </span>
                <ArrowUpRightIcon className={styles.linkCardArrow} />
              </a>
              <a
                href={HUMANIA_PLAY_STORE}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkCard}
              >
                <span className={styles.linkCardIconWrap}>
                  <PlayStoreIcon className={styles.linkCardIcon} />
                </span>
                <span className={styles.linkCardBody}>
                  <span className={styles.linkCardBrand}>Humania</span>
                  <span className={styles.linkCardDesc}>Google Play</span>
                </span>
                <ArrowUpRightIcon className={styles.linkCardArrow} />
              </a>
            </div>
          </section>
        </div>

        <section className={styles.closing} aria-label="사업 문의">
          <div className={styles.closingDivider} aria-hidden />
          <p className={styles.closingText}>
            세짐과 Humania가 하나의 체성능 경험을 만듭니다.
          </p>
          <div className={styles.inquiry}>
            <p className={styles.inquiryLabel}>사업 문의</p>
            <p className={styles.inquiryEmail}>{COMPANY_PUBLIC.email}</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

function ArrowUpRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  )
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.64-.12-1.09.464-2.22 1.108-2.93.714-.78 1.964-1.36 3.056-1.79zM20.64 17.193c-.628 1.431-1.24 2.861-2.253 4.1-1.007 1.22-2.34 2.707-4.007 2.717-1.507.01-1.883-.988-3.63-.988-1.747 0-2.116.957-3.632.998-1.718.041-3.028-1.49-4.035-2.707-2.208-2.89-3.896-8.177-1.621-11.744 1.144-1.831 3.16-2.988 5.355-3.018 1.55-.03 3.014 1.045 3.63 1.045.617 0 2.263-1.29 3.81-1.098.648.027 2.473.262 3.64 1.98-.09.058-2.173 1.27-2.173 3.787 0 2.96 2.545 3.97 2.58 3.982-.03.07-.403 1.378-1.207 2.83z" />
    </svg>
  )
}

function PlayStoreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3.609 1.814 13.792 12 3.61 22.186a1.403 1.403 0 0 1-.248-.146 1.403 1.403 0 0 1-.585-1.14V3.1c0-.457.28-.87.696-1.057a1.403 1.403 0 0 1 .146-.229zM14.5 13.5l2.913 2.913-8.982 5.206 6.069-8.119zM16.813 10.187 19.726 13.1c.78.78.78 2.047 0 2.827l-2.913 2.913-3.019-3.019 3.019-3.019zM17.413 4.587 8.431 9.793l6.069 8.119 2.913-2.913V4.587z" />
    </svg>
  )
}
