import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Authprovide from './context/Authprovide.jsx'


createRoot(document.getElementById('root')).render(

<Authprovide>
    <App />
</Authprovide>


)
