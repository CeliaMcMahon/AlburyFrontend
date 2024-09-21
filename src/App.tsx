import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import IdeaList from "./components/IdeaList/IdeaList";

function App() {
  return (
    <div>
      {/* Rest of app to go here */}
      <ToastContainer style={{ width: "auto" }} />
      <IdeaList />
    </div>
  );
}

export default App;
