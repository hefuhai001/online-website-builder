// 粗野主义输入框 / 文本域：2px 描边、focus 高亮，内置 Label、helper 与错误提示。
import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

export interface BrutalInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const BrutalInput = forwardRef<HTMLInputElement, BrutalInputProps>(
  ({ className, label, error, helper, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block font-display text-sm font-bold uppercase tracking-wide text-ink">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "w-full border-2 border-ink bg-white px-4 py-3 font-body text-ink placeholder:text-subtle outline-none transition-all focus:bg-acid/10 focus:shadow-brutal-sm",
            error && "border-pop focus:bg-pop/5",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : helper ? `${inputId}-helper` : undefined}
          {...props}
        />
        {helper && !error && (
          <p id={`${inputId}-helper`} className="text-xs text-subtle">
            {helper}
          </p>
        )}
        {error && (
          <p id={`${inputId}-error`} className="text-xs font-semibold text-pop">
            {error}
          </p>
        )}
      </div>
    );
  }
);
BrutalInput.displayName = "BrutalInput";

export interface BrutalTextareaProps extends InputHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const BrutalTextarea = forwardRef<HTMLTextAreaElement, BrutalTextareaProps>(
  ({ className, label, error, helper, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block font-display text-sm font-bold uppercase tracking-wide text-ink">
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "w-full min-h-[120px] resize-y border-2 border-ink bg-white px-4 py-3 font-body text-ink placeholder:text-muted outline-none transition-all focus:bg-acid/10 focus:shadow-brutal-sm",
            error && "border-pop focus:bg-pop/5",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : helper ? `${inputId}-helper` : undefined}
          {...props}
        />
        {helper && !error && (
          <p id={`${inputId}-helper`} className="text-xs text-subtle">
            {helper}
          </p>
        )}
        {error && (
          <p id={`${inputId}-error`} className="text-xs font-semibold text-pop">
            {error}
          </p>
        )}
      </div>
    );
  }
);
BrutalTextarea.displayName = "BrutalTextarea";
