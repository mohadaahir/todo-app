import './App.css'
import "tailwindcss";
import App from './store/app.jsx';

function MainApp() {
  return (
    <div className="min-h-screen bg-gray-100">
      <App />
    </div>
  )
}

export default MainApp
