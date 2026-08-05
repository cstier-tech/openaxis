<script src="https://kit.fontawesome.com/40bd39c197.js" crossorigin="anonymous"></script>
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '../src/styles/_custom.scss';
import './index.css';

// import './styles/theme.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
