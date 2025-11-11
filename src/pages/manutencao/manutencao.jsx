import Styles from './manutencao.module.css'

export default function Manutencao(){
  return(
    <>
      <div className={Styles.container}>
        <h1 className={Styles.title}>Em Manutenção</h1>
        <p className={Styles.description}>Estamos fazendo algumas melhorias no site para oferecer a melhor experiência possível.<br />
          Voltaremos em breve.</p>
        <div className={Styles.loader}></div>
      </div>

       {/* <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Manutencao /> 
      </main> */}
    </>
  )
}