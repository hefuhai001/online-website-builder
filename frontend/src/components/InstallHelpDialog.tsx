// 安装引导弹窗：按平台（iOS / Android / 桌面）展示手动「添加到主屏幕」的操作步骤。
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { type ReactNode } from "react";

interface InstallHelpDialogProps {
  isIOS: boolean;
  isAndroid: boolean;
  isDesktopChromium: boolean;
  children: ReactNode;
}

export function InstallHelpDialog({
  isIOS,
  isAndroid,
  isDesktopChromium,
  children,
}: InstallHelpDialogProps) {
  let title = "安装到设备";
  let description = "您的浏览器不支持自动安装，请按以下方式将应用添加到主屏或桌面。";
  let steps: string[] = [];

  if (isIOS) {
    title = "添加到主屏幕";
    description = "iOS Safari 需要手动添加到主屏幕：";
    steps = [
      "点击 Safari 底部工具栏的“分享”按钮（方框带箭头）。",
      "在弹出的菜单中向上滑动，找到并点击“添加到主屏幕”。",
      "确认名称后点击“添加”。",
    ];
  } else if (isAndroid) {
    title = "添加到主屏幕";
    description = "Android Chrome 需要手动添加到主屏幕：";
    steps = [
      "点击 Chrome 右上角的“⋮”菜单按钮。",
      "选择“添加到主屏幕”或“安装应用”。",
      "按提示确认名称并点击“添加”。",
    ];
  } else if (isDesktopChromium) {
    title = "安装到桌面";
    description = "Chrome / Edge 需要手动安装：";
    steps = [
      "查看地址栏右侧是否出现“安装”图标（带小显示器的方块）。",
      "点击该图标并选择“安装”。",
      "如果未出现，可点击 Chrome 菜单 → “保存并分享” → “创建快捷方式…”。",
    ];
  } else {
    title = "安装到设备";
    description = "请尝试以下方式：";
    steps = [
      "Chrome / Edge：地址栏右侧点击“安装”图标。",
      "Safari（iOS）：点击分享按钮 → “添加到主屏幕”。",
      "其他浏览器：打开菜单，寻找“添加到主屏幕”或“安装应用”选项。",
    ];
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold text-ink">{title}</DialogTitle>
          <DialogDescription className="text-subtle">{description}</DialogDescription>
        </DialogHeader>
        <ol className="mt-2 list-decimal space-y-2 pl-5 text-sm text-ink">
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </DialogContent>
    </Dialog>
  );
}
