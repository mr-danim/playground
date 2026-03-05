import styles from './page.module.css';

export default function FlexCourse() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>

        <header className={styles.header}>
          <h1 className={styles.title}>
            Mini-Cours : Les Dispositions Flexbox
          </h1>
          <p className={styles.subtitle}>
            Découvrez comment utiliser le module Flexbox pour structurer vos pages web facilement. Voici quelques concepts clés illustrés avec du CSS pur.
          </p>
        </header>

        {/* 1. Direction */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            1. L'axe principal (flex-direction)
          </h2>
          <p className={styles.description}>
            La propriété <code className={styles.code}>flex-direction</code> définit l'axe principal du conteneur.
          </p>

          <div className={styles.grid}>
            <div className={styles.demoBox}>
              <h3 className={styles.demoTitle}>En ligne (flex-row)</h3>
              <div className={`${styles.demoContainer} ${styles.flexRow}`}>
                <div className={`${styles.box} ${styles.boxBlue}`}>1</div>
                <div className={`${styles.box} ${styles.boxBlue}`}>2</div>
                <div className={`${styles.box} ${styles.boxBlue}`}>3</div>
              </div>
            </div>

            <div className={styles.demoBox}>
              <h3 className={styles.demoTitle}>En colonne (flex-col)</h3>
              <div className={`${styles.demoContainer} ${styles.flexCol}`}>
                <div className={`${styles.box} ${styles.boxViolet}`}>1</div>
                <div className={`${styles.box} ${styles.boxViolet}`}>2</div>
                <div className={`${styles.box} ${styles.boxViolet}`}>3</div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Justify Content */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: '#059669' }}>
            2. L'alignement sur l'axe principal (justify-content)
          </h2>
          <p className={styles.description}>
            La propriété <code className={styles.code}>justify-content</code> répartit les éléments sur l'axe défini par la direction.
          </p>

          <div>
            <div className={styles.demoBox}>
              <h3 className={styles.demoTitle}>Au centre (justify-content: center)</h3>
              <div className={`${styles.demoContainer} ${styles.justifyCenter}`}>
                <div className={`${styles.box} ${styles.boxEmerald}`}>1</div>
                <div className={`${styles.box} ${styles.boxEmerald}`}>2</div>
              </div>
            </div>

            <div className={styles.demoBox}>
              <h3 className={styles.demoTitle}>Espace entre (justify-content: space-between)</h3>
              <div className={`${styles.demoContainer} ${styles.justifyBetween}`}>
                <div className={`${styles.box} ${styles.boxEmerald}`}>1</div>
                <div className={`${styles.box} ${styles.boxEmerald}`}>2</div>
                <div className={`${styles.box} ${styles.boxEmerald}`}>3</div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Align Items */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: '#d97706' }}>
            3. L'alignement sur l'axe secondaire (align-items)
          </h2>
          <p className={styles.description}>
            Définit l'alignement des éléments de manière perpendiculaire à l'axe principal.
          </p>

          <div className={styles.grid}>
            <div className={styles.demoBox}>
              <h3 className={styles.demoTitle}>Centré (align-items: center)</h3>
              <div className={`${styles.demoContainer} ${styles.itemsCenter}`}>
                <div className={`${styles.box} ${styles.boxAmber} ${styles.size1}`}>1</div>
                <div className={`${styles.box} ${styles.boxAmber} ${styles.size2}`}>2</div>
                <div className={`${styles.box} ${styles.boxAmber} ${styles.size3}`}>3</div>
              </div>
            </div>

            <div className={styles.demoBox}>
              <h3 className={styles.demoTitle}>Aligné en bas (align-items: flex-end)</h3>
              <div className={`${styles.demoContainer} ${styles.itemsEnd}`}>
                <div className={`${styles.box} ${styles.boxAmber} ${styles.size1}`}>1</div>
                <div className={`${styles.box} ${styles.boxAmber} ${styles.size2}`}>2</div>
                <div className={`${styles.box} ${styles.boxAmber} ${styles.size3}`}>3</div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Gap */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: '#e11d48' }}>
            4. L'espacement (gap)
          </h2>
          <p className={styles.description}>
            La propriété <code className={styles.code}>gap</code> permet d'espacer les éléments très facilement sans utiliser de marges fastidieuses.
          </p>

          <div className={styles.demoBox}>
            <h3 className={styles.demoTitle}>Espacement de 2rem (gap: 2rem)</h3>
            <div className={`${styles.demoContainer} ${styles.gapDemo}`}>
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className={`${styles.box} ${styles.boxRose}`}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
