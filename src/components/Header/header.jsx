import Styles from './header.module.css'
import Logo from "../../assets/logo.svg"
import { IoMdMenu } from "react-icons/io";
import { useState } from 'react';

export default function Header(){
  const menu = [
    { nome: 'Home', link: '#home' },
    { nome: 'Sobre', link: '#sobre' },
    { nome: 'Equipe', link: '#equipe' },
    { nome: 'Ações', link: '#acoes' },
  ];

  const [open, setOpen] = useState(false)
  
  return(
    <>
      <header className={Styles.header}>
        <div>
          <img className={Styles.logo} src={Logo} alt="Logo" />

          <div onClick={() => setOpen(!open)} className={Styles.hamburguer}>
            <IoMdMenu  color='#fffff'/>
          </div>
          <ul id="main-navigation" className={`${Styles.menu} ${open ? Styles.open : ''}`}>
            {menu.map(item => (
              <li key={item.link}>
                <a onClick={() => setOpen(false)} href={item.link}>{item.nome}</a>
              </li>
            ))}
          </ul>
          
        </div>
        
      
      </header>
    </>
  )
}
          