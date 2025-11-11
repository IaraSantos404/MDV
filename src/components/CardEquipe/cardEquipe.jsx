import Styles from "./cardEquipe.module.css"

export default function CardEquipe({titulo, descricao, icon, vetor=[]}){
  return(
    <>
      <div className={Styles.card}>
        <div className={Styles.profile}>
          <div className={Styles.iconWrapper}>
            {icon}
          </div>
        </div>
        <h2 className={Styles.cardTitle}>{titulo}</h2>
        <p className={Styles.cardDescription}>{descricao}</p>

        <div>
          <ul className={Styles.cardList}>
            {vetor.map((item, index) => (
              <li
                key={index}
                className={`${Styles.cardListItem} ${item.lider ? Styles.lider : ""}`}
              >
                {item.lider ? (
                  <>
                    {item.nome}
                  </>
                ) : item.nome}
              </li>
            ))}
          </ul>

        </div>
      </div>


    </>
  )
}