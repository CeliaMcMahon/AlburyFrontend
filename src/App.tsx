import "./App.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Ideas from "./components/Pages/Ideas/Ideas";
import useUser from "./hooks/Auth/useUser";
import { useEffect } from "react";

function App() {
  const { bearerToken } = useUser();
  useEffect(() => {
    console.log(bearerToken);
  }, [bearerToken]);
  return (
    <>
      {/* Rest of app to go here */}
      <ToastContainer style={{ width: "auto" }} />
      <Ideas />
    </>
  );
}

export default App;
