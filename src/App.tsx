import "./App.css";

import Comment from "./components/Comment/Comment"

function App() {
  return (
    <Comment 
    name={"User"} 
    id={"12345"} 
    timePosted={Date.now()} message={"Test Message"}      
    />
  )
}

export default App;
