import Styles from "./acoes.module.css"
import CardAcoes from "../../components/CardAcoes/cardAcoes"
import Img from "../../assets/PRINCIPAL.png" 

export default function Acoes(){
  return(
    <>
      <section id="acoes" className={Styles.container}>
        <div className={Styles.content}>
          <h1 className={Styles.title}>Ações</h1>
          <p className={Styles.description}>Conheça algumas das iniciativas que estamos desenvolvendo</p>
        </div>

        <div className={Styles.cards}>
          <CardAcoes title="Oficinas" description="descrição das oficinas" img={Img} />
          <CardAcoes title="Mentorias" description="descrição das mentorias" img={Img} />
          <CardAcoes title="Participação em eventos" description="descrição dos eventos" img={Img} />
        </div>
      </section>
    </>
  )
}