import './App.css'
import {Home} from "./pages/home/home.jsx";
import {TaskProvider} from "./context/TaskContext.jsx";

function App() {
  return (
    <main className="container">
      <TaskProvider>
        <Home />
      </TaskProvider>
    </main>
  )
}

export default App
