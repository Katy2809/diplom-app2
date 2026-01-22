import { Routes, Route } from 'react-router-dom'; // 1. Импорт маршрутов
import SideBar from "./components/SideBar";
import NavBar from "./components/NavBar";

// Импорт страниц
import Home from "./components/Home"; // Наша новая страница
import StudyBuddy from "./components/StudyBuddy";
import Forum from "./components/Forum";
import Profile from "./components/Profile";
import UploadMaterial from "./components/UploadMaterial"; // Если создали этот файл

function App() {
  return (
    <div className="container-fluid bg-light min-vh-100">
      <div className="row flex-nowrap"> {/* flex-nowrap: чтобы сайдбар не сжимался */}
        
        {/* Левая колонка - Сайдбар */}
        {/* col-auto автоматически подстроится под ширину сайдбара (250px) */}
        <div className="col-auto p-0 bg-white border-end min-vh-100">
          <SideBar />
        </div>

        {/* Правая часть - Контент */}
        <div className="col p-0">
          <NavBar />
          
          {/* Область, которая меняется при клике */}
          <div className="container mt-4 px-4">
             <Routes>
                {/* Когда путь "/", показываем Home */}
                <Route path="/" element={<Home />} />

                {/* Остальные пути */}
                <Route path="/upload" element={<UploadMaterial />} />
                <Route path="/study-buddy" element={<StudyBuddy />} />
                <Route path="/forum" element={<Forum />} />
                <Route path="/profile" element={<Profile />} />
                
                {/* Заглушки для остальных, если файлов пока нет */}
                <Route path="/messages" element={<h2>Messages Page</h2>} />
                <Route path="/calendar" element={<h2>Calendar Page</h2>} />
                <Route path="/notes" element={<h2>Notes Page</h2>} />
             </Routes>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;