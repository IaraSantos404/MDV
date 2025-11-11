import Styles from './header.module.css'
import Logo from "../../assets/logo.svg"

export default function Header(){
  const menu = [
    { nome: 'Home', link: '#home' },
    { nome: 'Sobre', link: '#sobre' },
    { nome: 'Equipe', link: '#equipe' },
    { nome: 'Ações', link: '#acoes' },
  ];
  return(
    <>
      <header className={Styles.header}>
        <div>
          <img className={Styles.logo} src={Logo} alt="Logo" />
          <ul className={Styles.menu}>
            {menu.map(item => (
              <li key={item.link}>
                <a href={item.link}>{item.nome}</a>
              </li>
            ))}
          </ul>
        </div>
        
      
      </header>
    </>
  )
}
          