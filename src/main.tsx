import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { ServiceProvider } from "@application/contexts/ServiceContext";
import { BrowserRouter } from "react-router-dom"; // We add Router here too

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ServiceProvider>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </ServiceProvider>
    </React.StrictMode>,
)