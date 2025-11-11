import Styles from "./equipe.module.css"
import { LuCrown } from "react-icons/lu";
import CardEquipe from "../../components/CardEquipe/cardEquipe";
import { IoPeopleSharp } from "react-icons/io5";
import { IoIosChatbubbles } from "react-icons/io";
import { FaGraduationCap } from "react-icons/fa";

export default function Equipe(){
  const extensao = [
    {
      nome: "Ylana",
      lider: true,
    },
    {
      nome: "Ranya",
    },
    {
      nome: "Sofia Desidero",
    },
    {
      nome: "Iara Santos",
    },
    {
      nome: "Carol Fonseca",
    },
    {
      nome: "Simires",
    },
    {
      nome: "Jessica",
    },
  ]

  const midias = [
    {
      nome: "Geslane",
      lider: true,},
    {
      nome: "Julia",
    },
    {
      nome: "Samira",
    },
    {
      nome: "Rayanne",
    },
    {
      nome: "Beatriz ",
    }
  ]

  const mentoria = [
    {
      nome: "Maria Julia",
      lider: true,
    },
    {
      nome: "Jayne Cristina",
    },
    {
      nome: "Rebeca",
    },
    {
      nome: "Aline Lima",
    },
    {
      nome: "Isabele Cristini",
    },
    {
      nome: "Marina",
    },
    {
      nome: "Gabriela",
    },
  ]
  return(
    <>
      <section id="equipe" className={Styles.container}>
        <div className={Styles.content}>
          <h1 className={Styles.title}>Nossa Equipe</h1>
          <p className={Styles.description}>
            Conheça as pessoas incríveis que tornam esse projeto possivel.
          </p>

          <div className={Styles.crownContainer}>
            <LuCrown  className={Styles.icon}/>
            <h3 className={Styles.subtitle}>Coordenação do Projeto</h3>
            <LuCrown className={Styles.icon} />
          </div>


          <div className={Styles.cardsCoordenacao}>
            <div className={Styles.cardCoordenacao}>
              <div className={Styles.profile}>
                <LuCrown  className={Styles.iconProfile}/>
              </div>
              <h2>Anna Beatriz</h2>
              <p>Coordenadora Geral</p>
            </div>

            <div className={Styles.cardCoordenacao}>
              <div className={Styles.profile}>
                <LuCrown  className={Styles.iconProfile}/>
              </div>
              <h2>Valéria Pinheiro</h2>
              <p>Coordenadora Geral</p>
            </div>
          </div>
          
          <div className={Styles.cardsEquipe}>
            <CardEquipe 
            titulo="Extensão"
            descricao="Responsáveis por organizar e executar as atividades do projeto."
            vetor={extensao}
            icon={<IoPeopleSharp className={Styles.iconCard} />}
          />

          <CardEquipe 
            titulo="Mídias Sociais"
            descricao="Responsáveis por gerenciar as redes sociais e a comunicação do projeto."
            vetor={midias}
            icon={<IoIosChatbubbles className={Styles.iconCard} />}
          />

          <CardEquipe 
            titulo="Mentoria"
            descricao="Responsáveis por orientar e apoiar as participantes do projeto."
            vetor={mentoria}
            icon={<FaGraduationCap className={Styles.iconCard} />}
          />
          </div>
          
        </div>
      </section>
    </>
  )
}