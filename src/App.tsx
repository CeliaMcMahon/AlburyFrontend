import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useUser from "./hooks/Auth/useUser";
import { useEffect } from "react";

function App() {
  const { bearerToken } = useUser();
  useEffect(() => {
    console.log(bearerToken);
  }, [bearerToken]);
  return (
    <div>
      {/* Rest of app to go here */}
      <ToastContainer style={{ width: "auto" }} />
    </div>
  );
}

export default App;
