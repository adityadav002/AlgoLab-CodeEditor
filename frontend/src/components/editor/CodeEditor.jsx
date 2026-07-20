import React from "react";
import { Editor } from "@monaco-editor/react";
import { LANGUAGE_CONFIG } from "../../utils/languageConfig";

export default function CodeEditor({ code, setCode, lang, settings }) {
  function handleBeforeMount(monaco) {
    monaco.editor.defineTheme("algoTheme", {
      base: "vs-dark",
      inherit: true,
      rules: [],
      colors: {
        "editor.background": "#0B0B0F",
      },
    });
  }

  const monacoLang = LANGUAGE_CONFIG[lang]?.monacoLang || "cpp";

  return (
    <div style={{ flex: 1, width: "100%", height: "100%" }}>
      <Editor
        height="100%"
        language={monacoLang}
        value={code}
        theme="algoTheme"
        beforeMount={handleBeforeMount}
        onChange={(value) => setCode(value ?? "")}
        options={{
          automaticLayout: true,
          minimap: { enabled: settings?.minimap ?? false },
          fontSize: parseInt(settings?.fontSize) || 14,
          wordWrap: settings?.wordWrap || "on",
          tabSize: parseInt(settings?.tabSize) || 4,
          formatOnPaste: true,
          formatOnType: true,
          autoClosingBrackets: "always",
          suggestOnTriggerCharacters: true,
        }}
      />
    </div>
  );
}
