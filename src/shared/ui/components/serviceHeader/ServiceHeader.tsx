import Image from 'next/image';

import styles from './ServiceHeader.module.scss';

// Company details shown above the maintenance placeholder (ServiceUpdate).
export default function ServiceHeader() {
  return (
    <header className={styles.serviceHeader}>
      <div className={styles.top}>
        <Image
          className={styles.logo}
          src="/logo.svg"
          alt="Looniebit"
          width={111}
          height={21}
        />

        <div className={styles.details}>
          <div className={styles.company}>
            <span className={styles.icon} aria-hidden>
              <Image src="/pin.svg" alt="" width={16} height={16} />
            </span>
            <div>
              <p className={styles.companyName}>
                Looniebit is a brand operated by{' '}
                <br className={styles.mobileBreak} />
                Monteris Sp. z o.o.
              </p>
              <p className={styles.companyAddress}>
                ul. Hoża 86, 00-682 Warszawa, Poland
              </p>
            </div>
          </div>

          <div className={styles.ids}>
            <p className={styles.id}>
              <span className={styles.idLabel}>KRS</span>
              <span className={styles.idValue}>0001101442</span>
            </p>
            <p className={styles.id}>
              <span className={styles.idLabel}>NIP</span>
              <span className={styles.idValue}>7011201349</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
