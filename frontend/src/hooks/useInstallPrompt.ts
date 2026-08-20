import { useEffect, useState, useCallback, useRef, useMemo } from "react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

interface InstallPromptState {
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isDesktopChromium: boolean;
  promptInstall: () => Promise<boolean>;
}

function getPlatformFlags(): Pick<InstallPromptState, "isIOS" | "isAndroid" | "isDesktopChromium"> {
  if (typeof window === "undefined") {
    return { isIOS: false, isAndroid: false, isDesktopChromium: false };
  }

  const userAgent = window.navigator.userAgent.toLowerCase();
  const platform = (window.navigator.platform || "").toLowerCase();

  return {
    isIOS: /iphone|ipad|ipod/.test(userAgent) || (platform.includes("mac") && "ontouchend" in document),
    isAndroid: /android/.test(userAgent),
    isDesktopChromium:
      /chrome|chromium|edg/.test(userAgent) && !/mobile|android/.test(userAgent),
  };
}

export function useInstallPrompt(): InstallPromptState {
  const deferredPrompt = useRef<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === "undefined") return false;
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
    return (
      isStandalone ||
      ("standalone" in window.navigator &&
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true)
    );
  });
  const platformFlags = useMemo(() => getPlatformFlags(), []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      deferredPrompt.current = event as BeforeInstallPromptEvent;
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      deferredPrompt.current = null;
      setIsInstallable(false);
      setIsInstalled(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const promptInstall = useCallback(async (): Promise<boolean> => {
    const prompt = deferredPrompt.current;
    if (!prompt) return false;

    try {
      await prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") {
        deferredPrompt.current = null;
        setIsInstallable(false);
        setIsInstalled(true);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  return {
    isInstallable,
    isInstalled,
    ...platformFlags,
    promptInstall,
  };
}
