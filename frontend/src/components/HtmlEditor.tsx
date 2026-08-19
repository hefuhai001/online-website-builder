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
      <div className="h-full w-full bg-white rounded-lg border border-[var(--color-border)] flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">编辑器加载中...</div>
      </div>
    );
  }

  return (
    <div className="h-full w-full rounded-lg border border-[var(--color-border)] overflow-hidden bg-white">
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
