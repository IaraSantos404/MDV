import Styles from "./hero.module.css"
import Img from "../../assets/PRINCIPAL.png"

export default function Hero(){
  return(
    <>
      <main id="home" className={Styles.container}>
        <div className={Styles.content}>
          <h1 className={Styles.title}>Meninas Digitais do Vale</h1>
          <p className={Styles.description}>Um movimento que conecta meninas à tecnologia, impulsionando aprendizado, colaboração e inovação.</p>
        </div>

        <div className={Styles.imageContainer}>
          <img src={Img} alt="Imagem Principal" />
        </div>
      </main>
    </>
  )
}