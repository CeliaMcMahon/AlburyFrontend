import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import text from "./test.md?raw";
import "github-markdown-css/github-markdown-light.css";
import { useEffect } from "react";

function HelpMarkDown() {
  // simple onload useeffect to read any md files in the md files dir and load them into strings for later rendering
  useEffect(() => {
    // get the file names in the ./md directory
    const fileNames = import.meta.glob("./md/*.md", { as: "raw" });
    let text = "";
    // loop through the file names
    for (const key in fileNames) {
      // read the file
      const file = fileNames[key];
      // add it to the text variable
      text += file;
      console.log(file);
      console.log(text);
      console.log(key);

    }
  }, []);


  return (
    <div>
      {/* Rest of app to go here */}
      <div className="markdown-body">
        <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown>
      </div>
    </div>
  );
}

export default HelpMarkDown;
