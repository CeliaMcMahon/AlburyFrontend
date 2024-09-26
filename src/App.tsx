import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Ideas from "./components/Pages/Ideas/Ideas";

function App() {
  return (
    <>
      {/* Rest of app to go here */}
      <ToastContainer style={{ width: "auto" }} />
      <Ideas />
    </>
  );
}

export default App;
