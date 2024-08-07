import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="text-2xl text-red-400">
      Testing Text To Be Removed Later
      {/* Rest of app to go here */}
      <ToastContainer />
    </div>
  );
}

export default App;