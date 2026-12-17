import Aside from "@/components/Aside"
import Header from "@/components/Header"
import Main from "@/components/Main"
import Resume from "@/components/Resume"
import TechStack from "@/components/TechStack"
import SingleTech from "@/components/SingleTech"
import AiApproach from "@/components/AiApproach"
import Contacts from "@/components/Contacts"
import Hobbies from "@/components/Hobbies"
import SingleHobby from "@/components/SingleHobby"
import ResumeSection from "@/components/ResumeSection"
// import BoolTrainee from "@/components/experiences/BoolTrainee"
import Thrinakie from "@/components/experiences/Thrinakie"
import AppingTrainee from "@/components/experiences/AppingTrainee"
import Apping from "@/components/experiences/Apping"
import Boolean from "@/components/education/Boolean"
import EducationDegree from "@/components/education/EducationDegree"
import Footer from "@/components/Footer"

import { stack, hobbies } from "@/content.ts"
import Contributes from "@/components/Contributes"
import Page from "@/components/Page"
import LanguageSwitch from "@/components/LanguageSwitch"
import { useLanguage } from "@/language"



const App = () => {
  const { t } = useLanguage()

  return (
    <div className="h-screen overflow-auto pb-14 md:pb-0 print:pb-0 print:h-auto print:overflow-visible">
      <LanguageSwitch />
      <Page>
        <Header />
        <Main>
          <Aside>
            <Contacts />
            <TechStack>
              { stack.map((tech) => <SingleTech tech={tech} key={tech}/>) }
            </TechStack>
            <AiApproach />
            <Hobbies>
              { hobbies.map((hobby) => <SingleHobby text={t(hobby.text)} name={t(hobby.name)} key={hobby.name.it} />)}
            </Hobbies>
          </Aside>
          <Resume>
            <ResumeSection title={t({ it: "Esperienze", en: "Experience" })}>
              <Apping />
              <AppingTrainee />
              <Thrinakie />
              {/* <BoolTrainee /> */}
            </ResumeSection>
            <ResumeSection title={t({ it: "Formazione", en: "Education" })}>
              <Boolean />
              <EducationDegree />
            </ResumeSection>
            <ResumeSection title={t({ it: "Contributi", en: "Contributions" })}>
              <Contributes />
            </ResumeSection> 
          </Resume>
        </Main>
        <Footer />
      </Page>
    </div>
  )
}

export default App
