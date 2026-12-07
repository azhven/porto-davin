"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [blurKey, setBlurKey] = useState(0);

  // Re-trigger smooth blur-in right as the InitialLoader curtain lifts
  useEffect(() => {
    const handleLoaderDone = () => {
      setBlurKey((prev) => prev + 1);
    };
    window.addEventListener("davin-loader-done", handleLoaderDone);
    return () =>
      window.removeEventListener("davin-loader-done", handleLoaderDone);
  }, []);

  return (
    <div
      key={`${pathname}-${blurKey}`}
      className="animate-page-blur-in flex flex-1 flex-col"
    >
      {children}
    </div>
  );
}
