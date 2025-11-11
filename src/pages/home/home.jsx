import Styles from "./home.module.css"
import Header from "../../components/Header/header"
import Hero from "../../components/Hero/hero"
import Sobre from "../sobre/sobre"
import Equipe from "../equipe/equipe"
import Acoes from "../acoes/acoes"
import Footer from "../../components/Footer/footer"

export default function Home(){
  return(
    <>
      <Header />
      <Hero />
      <Sobre />
      <Equipe />
      <Acoes />
      <Footer />
    </>
  )
}