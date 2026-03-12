
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import LandingPage from './pages/LandingPage'
import ResumeGenerator from './pages/ResumeGenerator'
import History from "./pages/History"
import PageNotFound from "./pages/PageNotFound"
import Form from './components/Form';



function App() {
 

  return (
    <>
    <Header/>
        <Routes>
          <Route/>
            <Route path='/' element={<LandingPage/>}/>
            <Route path='/resume' element={<ResumeGenerator/>}/>
            <Route path="/history" element={<History />} />
            <Route path='/form' element={<Form/>} />
            <Route path="*" element={<PageNotFound />} />
        </Routes>
    <Footer/>
    </>
  )
}

export default App
