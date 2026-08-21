// 基于 CodeMirror 的 HTML 代码编辑器封装（vscodeLight 主题），带加载占位。
import { useEffect, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { html } from "@codemirror/lang-html";
import { vscodeLight } from "@uiw/codemirror-theme-vscode";

interface HtmlEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function HtmlEditor({ value, onChange }: HtmlEditorProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-full w-full items-center justify-center border-2 border-ink bg-white text-subtle">
        编辑器加载中...
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-hidden border-2 border-ink bg-white">
      <CodeMirror
        value={value}
        height="100%"
        extensions={[html()]}
        theme={vscodeLight}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: true,
          highlightActiveLineGutter: true,
          foldGutter: false,
        }}
      />
    </div>
  );
}
