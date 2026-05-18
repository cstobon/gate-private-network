import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App.tsx' // This points to your App.tsx inside the app folder
import '../default_shadcn_theme.css' // This goes up one level to find your styles
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)