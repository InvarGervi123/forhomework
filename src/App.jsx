
import './App.css'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Header from './components/Header'
import Home from './pages/Home'
import About from './pages/About'
import Page404 from './pages/Page404'
import { ToastContainer } from 'react-toastify'
import { Tooltip } from 'react-tooltip'
import IconsPage from './pages/IconsPage'
import Form1 from './pages/Form1'
// test
function App() {

  return (
    <BrowserRouter>
      <Tooltip id='my-tooltip'/>
      <ToastContainer/>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/icons' element={<IconsPage />} />
        <Route path='/form1' element={<Form1 />} />
        <Route path="/*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  )
}
// npm run dev - להריץ את האפליקציה
export default App
