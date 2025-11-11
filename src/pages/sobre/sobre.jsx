import Styles from "./sobre.module.css"

export default function Sobre(){
  return(
    <>
      <section id="sobre" className={Styles.container}>
        <div className={Styles.content}>
          <h1 className={Styles.title}>Sobre o Projeto</h1>
          <p className={Styles.description}>
            O <span className={Styles.highlight}>Meninas Digitais do Vale</span> é um projeto de extensão universitária dedicado a fortalecer
            a participação de mulheres na área da tecnologia.
          </p>

          <div className={Styles.cards}>
            <div className={Styles.card}>
              <h2 className={Styles.cardTitle}>O que é?</h2>
              <p className={Styles.cardDescription}>
                é um projeto que visa ao
                fortalecimento da
                participação de mulheres
                na tecnologia.
              </p>
            </div>
            <div className={Styles.card}>
              <h2 className={Styles.cardTitle}>Como?</h2>
              <p className={Styles.cardDescription}>
                através do Instagram,
                além de se fazerem
                presentes em escolas,
                com rodas de conversa e
                palestras.
              </p>
            </div>
            <div className={Styles.card}>
              <h2 className={Styles.cardTitle}>Para quem?</h2>
              <p className={Styles.cardDescription}>
                meninas e mulheres da
                área da tecnologia, mais
                especificamente, meninas
                do ensino médio com
                interesse na área.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}