
import React from 'react'
import ReactDOM from 'react-dom/client'
import Router from './Router.jsx'
import './index.css'
import TeamProvider from "./TeamProvider";

ReactDOM.createRoot(document.getElementById('root')).render(
    <TeamProvider>
        <Router />
    </TeamProvider>
)
