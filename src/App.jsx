import FnolUploader from "./components/FnolUploader";
import "./styles/fnol.css";

function App() {
  return (
    <div className="app-container">
      <h1 className="app-title">FNOL Claims Intake System</h1>
      <p className="app-subtitle">
        Upload FNOL documents to extract data and auto-route claims
      </p>
      <FnolUploader />
    </div>
  );
}

export default App;
