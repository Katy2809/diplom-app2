import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css' // Подключение стилей Bootstrap
import './App.css' // Ваши стили (шрифты и т.д.)
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom' // <--- ВОТ ЭТОГО НЕ ХВАТАЕТ

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter> {/* <--- Обязательно обернуть App в BrowserRouter */}
      <App />
    </BrowserRouter>
  </StrictMode>,
)