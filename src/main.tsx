import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { CssBaseline } from '@mui/material'
import App from './app/app.tsx'
import './assets/fonts.scss'
import './assets/global-styles.scss'
import 'entities/auth'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <CssBaseline>
      <App />
    </CssBaseline>
  </BrowserRouter>
)
