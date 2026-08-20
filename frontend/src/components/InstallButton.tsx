import { Download } from "lucide-react";
import { BrutalButton } from "./BrutalButton";
import { InstallHelpDialog } from "./InstallHelpDialog";
import { useInstallPrompt } from "../hooks/useInstallPrompt";

interface InstallButtonProps {
  size?: "sm" | "default";
  className?: string;
}

export function InstallButton({ size = "sm", className }: InstallButtonProps) {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isAndroid,
    isDesktopChromium,
    promptInstall,
  } = useInstallPrompt();

  if (isInstalled) {
    return (
      <BrutalButton variant="outline" size={size} disabled className={className}>
        <Download className="h-4 w-4" />
        已安装
      </BrutalButton>
    );
  }

  if (isInstallable) {
    return (
      <BrutalButton
        variant="outline"
        size={size}
        onClick={() => promptInstall()}
        className={className}
      >
        <Download className="h-4 w-4" />
        安装
      </BrutalButton>
    );
  }

  return (
    <InstallHelpDialog
      isIOS={isIOS}
      isAndroid={isAndroid}
      isDesktopChromium={isDesktopChromium}
    >
      <BrutalButton variant="outline" size={size} className={className}>
        <Download className="h-4 w-4" />
        安装
      </BrutalButton>
    </InstallHelpDialog>
  );
}
