import "./App.css";
import Modal from "./components/Modal/Modal";

function App() {
  return (
    <Modal
      header="Approve"
      body="Are you sure you want to approve this idea and save all progress?
      Once an idea has been approved, it will be visable to all users."
      submitButtonProperties={{

        text: "Submit",
        onClick: () => {}
      }}
      cancelButtonProperties={{
        colour: "bg-AlburyCoral",
        text: "Cancel",
        onClick: () => {}
      }}
    ></Modal>
  );
}

export default App;
