"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (!hasNavigated) {
      setHasNavigated(true);
    }
  }

  return (
    <motion.div
      key={pathname}
      initial={hasNavigated ? { opacity: 0, y: 18 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-1 flex-col"
    >
      {children}
    </motion.div>
  );
}
