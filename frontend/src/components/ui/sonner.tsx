// shadcn 风格的 sonner Toast 容器，已适配粗野主义样式；全局挂载于 App 根部。
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-paper group-[.toaster]:text-ink group-[.toaster]:border-2 group-[.toaster]:border-ink group-[.toaster]:shadow-brutal group-[.toaster]:rounded-none",
          description: "group-[.toast]:text-subtle",
          actionButton:
            "group-[.toast]:bg-ink group-[.toast]:text-paper group-[.toast]:border-2 group-[.toast]:border-ink group-[.toast]:shadow-brutal-sm",
          cancelButton:
            "group-[.toast]:bg-paper group-[.toast]:text-ink group-[.toast]:border-2 group-[.toast]:border-ink",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
