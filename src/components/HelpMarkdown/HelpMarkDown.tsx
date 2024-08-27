import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import text from "./test.md?raw";
import "github-markdown-css/github-markdown-light.css";

function HelpMarkDown() {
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
