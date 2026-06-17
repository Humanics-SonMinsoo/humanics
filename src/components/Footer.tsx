import Image from 'next/image'
import { COMPANY_PUBLIC } from '@/data/company-public'
import styles from './Footer.module.css'

export default function Footer() {
  const C = COMPANY_PUBLIC
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Image
            src="/images/logo-horizontal.png"
            alt="HUMANICS"
            width={140}
            height={26}
            className={styles.brandLogo}
          />
          <p className={styles.brandDesc}>
            휴머닉스(HUMANICS)는 인간 신체를 공학으로 다루는 Body Engineering 기업입니다.
          </p>
        </div>

        <div className={styles.company}>
          <p className={styles.companyRow}>
            <span className={styles.label}>{C.name}</span>
            <span className={styles.sep} aria-hidden>
              |
            </span>
            <span className={styles.companyItem}>
              <span className={styles.label}>대표이사</span> {C.ceo}
            </span>
            <span className={styles.sep} aria-hidden>
              |
            </span>
            <span className={styles.companyItem}>
              <span className={styles.label}>사업자등록번호</span> {C.bizNo}
            </span>
          </p>
          <p>
            <span className={styles.label}>본사 &amp; 연구소</span> {C.addressMain}
          </p>
          <p>
            <span className={styles.label}>영업 사무소</span> {C.addressOffice}
          </p>
        </div>

        <div className={styles.bottom}>
          <div className={styles.contact}>
            <p>
              <span className={styles.label}>전화번호</span>{' '}
              <a href={`tel:${C.phone}`} className={styles.contactLink}>
                {C.phone}
              </a>
            </p>
            <p>
              <span className={styles.label}>이메일</span>{' '}
              <a href={`mailto:${C.email}`} className={styles.contactLink}>
                {C.email}
              </a>
            </p>
          </div>
          <p className={styles.copy}>
            © {year} Humanics Co., Ltd. ({C.name}) All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
