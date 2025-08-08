import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "github-markdown-css/github-markdown-light.css";
import { useEffect, useState } from "react";
import useUser from "../../hooks/Auth/useUser";

function HelpMarkDown() {
  const [helpFiles, setHelpFiles] = useState<{ filename: string; content: string }[]>([]);
  const { isAdmin } = useUser();
  
  useEffect(() => {
    // Dynamically import markdown files
    const fileNames = import.meta.glob("../../assets/HelpArticles/*.md", { query: { raw: '' }, import: 'default' });

    const fetchHelpFiles = async () => {
      const helpFiles = await Promise.all(
        Object.entries(fileNames).map(async ([key, value]) => {
          const filename = key.split("/").pop()!;
          return { filename, content: await value() };
        })
      );
      const visibleFiles = helpFiles.filter((file) => { 
        if (file.filename.includes("Admin") && !isAdmin) {
          return false;
        }
        return true;
      })
      setHelpFiles(visibleFiles as { filename: string; content: string }[]);
    };

    fetchHelpFiles();
  }, []);

  const visibleFiles = helpFiles.filter((file) => {
    const isAdminFile = file.filename.startsWith("Admin -");
    return isAdmin || !isAdminFile;
  });

  return (
    <div className="p-4 mx-auto max-w-7xl">
      <h1 className="mb-6 text-4xl font-semibold text-AlburyNavy">User Guide</h1>
      <div className="space-y-4 markdown-body">
        {visibleFiles.map((file) => (
          <details key={file.filename} className="bg-white border border-gray-200 rounded-lg shadow-md">
            <summary className="px-4 py-2 text-xl font-medium transition-colors bg-gray-100 cursor-pointer hover:bg-gray-200">
              {file.filename.replace(/\.md$/, "")}
            </summary>
            <div className="px-4 py-2 prose-sm prose max-w-none">
              <Markdown remarkPlugins={[remarkGfm]}>{file.content}</Markdown>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

export default HelpMarkDown;
