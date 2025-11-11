import Styles from "./footer.module.css"
import Logo from "../../assets/logo.svg"
import { FaLinkedin } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";

export default function Footer(){
  return(
    <>
      <footer className={Styles.footer}>
        <div>
          <img className={Styles.logo} src={Logo} alt="Logo" />
          <div className={Styles.navegacao}>
            <h2 className={Styles.title}>Navegação</h2>
            <ul >
              <li><a href="#home">Home</a></li>
              <li><a href="#sobre">Sobre</a></li>
              <li><a href="#equipe">Equipe</a></li>
              <li><a href="#acoes">Ações</a></li>
            </ul>
          </div>
          <div className={Styles.conecte}>
            <h2 className={Styles.title}>Conecte-se</h2>
            <div className={Styles.icons}>
              <a target="_blank" href="https://www.linkedin.com/company/meninasdigitaisdovale/"><FaLinkedin /></a>
              <a target="_blank" href="https://www.instagram.com/meninasdigitaisdovale/"><FaInstagramSquare /></a>
            </div>
          </div>
        </div>

        <p className={Styles.copy}>© 2025 MDV - Todos os direitos reservados.</p>
      </footer>
    </>
  )
}