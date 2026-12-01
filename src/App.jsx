import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import PhoneFrame from './components/PhoneFrame.jsx'
import BottomNav from './components/BottomNav.jsx'
import { useSettings } from './context/SettingsContext.jsx'
import Home from './screens/home/Home.jsx'
import Onboarding from './screens/onboarding/Onboarding.jsx'
import SymptomSearch from './screens/symptoms/SymptomSearch.jsx'
import ProbableCauses from './screens/symptoms/ProbableCauses.jsx'
import CauseDetail from './screens/symptoms/CauseDetail.jsx'
import SeriousSymptoms from './screens/symptoms/SeriousSymptoms.jsx'
import SimulatedCall from './screens/call/SimulatedCall.jsx'
import Describe from './screens/triage/Describe.jsx'
import Question from './screens/triage/Question.jsx'
import Review from './screens/triage/Review.jsx'
import Analysing from './screens/triage/Analysing.jsx'
import Assistant from './screens/assistant/Assistant.jsx'
import EDReferral from './screens/outcomes/EDReferral.jsx'
import OwnMeans from './screens/outcomes/OwnMeans.jsx'
import Transport from './screens/outcomes/Transport.jsx'
import Emergency from './screens/outcomes/Emergency.jsx'
import Professional from './screens/outcomes/Professional.jsx'
import SelfCare from './screens/outcomes/SelfCare.jsx'
import History from './screens/history/History.jsx'
import HistoryDetail from './screens/history/HistoryDetail.jsx'
import Profile from './screens/profile/Profile.jsx'
import ClinicalData from './screens/profile/ClinicalData.jsx'
import Faq from './screens/profile/Faq.jsx'
import About from './screens/profile/About.jsx'

export default function App() {
  const { pathname } = useLocation()
  const { onboarded } = useSettings()
  const hideNav = pathname.startsWith('/chamada') || pathname.startsWith('/bem-vindo')

  return (
    <PhoneFrame>
      <Routes>
        <Route path="/" element={onboarded ? <Home /> : <Navigate to="/bem-vindo" replace />} />
        <Route path="/bem-vindo" element={<Onboarding />} />
        <Route path="/sintomas" element={<SymptomSearch />} />
        <Route path="/sintomas/resultados" element={<ProbableCauses />} />
        <Route path="/sintomas/causa/:id" element={<CauseDetail />} />
        <Route path="/sintomas/grave" element={<SeriousSymptoms />} />
        <Route path="/triagem" element={<Describe />} />
        <Route path="/triagem/pergunta/:index" element={<Question />} />
        <Route path="/triagem/rever" element={<Review />} />
        <Route path="/triagem/analise" element={<Analysing />} />
        <Route path="/assistente" element={<Assistant />} />
        <Route path="/triagem/resultado/urgencia" element={<EDReferral />} />
        <Route path="/triagem/resultado/urgencia/meios-proprios" element={<OwnMeans />} />
        <Route path="/triagem/resultado/urgencia/transporte" element={<Transport />} />
        <Route path="/triagem/resultado/112" element={<Emergency />} />
        <Route path="/triagem/resultado/profissional" element={<Professional />} />
        <Route path="/triagem/resultado/casa" element={<SelfCare />} />
        <Route path="/historico" element={<History />} />
        <Route path="/historico/:id" element={<HistoryDetail />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="/perfil/dados-clinicos" element={<ClinicalData />} />
        <Route path="/perfil/perguntas-frequentes" element={<Faq />} />
        <Route path="/perfil/sobre" element={<About />} />
        <Route path="/chamada/:service" element={<SimulatedCall />} />
      </Routes>
      {!hideNav && <BottomNav />}
    </PhoneFrame>
  )
}
