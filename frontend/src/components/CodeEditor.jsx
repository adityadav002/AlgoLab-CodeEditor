import { useState } from "react";
import { Editor } from "@monaco-editor/react";
import "../../src/App.css";
import { RiRobot3Line } from "react-icons/ri";
import Dsabot from "../components/AI/DsaBot.jsx";

export default function CodeEditor({ code, setCode, lang }) {
  const [showBot, setShowBot] = useState(false);

  function handleBeforeMount(monaco) {
    monaco.editor.defineTheme("blackWhiteTheme", {
      base: "vs-dark",
      inherit: true,
      rules: [{ token: "", foreground: "FFFFFF" }],
      colors: {
        "editor.background": "#000000",
        "editor.foreground": "#ffffff",
      },
    });
  }

  return (
    <div className="editor-root">
      <button
        className="dsabotbtn"
        onClick={() => setShowBot(prev => !prev)}
      >
        <RiRobot3Line />
      </button>

      <div className="editor-layout">
        {/* Editor */}
        <div className={`editor-pane ${showBot ? "with-bot" : ""}`}>
          <Editor
            height="100%"
            language={lang === "cpp" ? "cpp" : lang}
            value={code ?? ""}
            beforeMount={handleBeforeMount}
            theme="blackWhiteTheme"
            onChange={(value) => setCode(value ?? "")}
            options={{ automaticLayout: true }}
          />
        </div>

        {/* Bot Panel */}
        {showBot && (
          <div className="bot-pane">
            <Dsabot code={code} />
          </div>
        )}
      </div>
    </div>
  );
}
