import Styles from './cardAcoes.module.css';

export default function CardAcoes({title, description, img}){
  return(
    <>
      <div className={Styles.card}>
        <img className={Styles.cardImage} src={img} alt="" />
        <h2 className={Styles.cardTitle}>{title}</h2>
        <p className={Styles.cardDescription}>{description}</p>
      </div>
    
    </>
  )
}