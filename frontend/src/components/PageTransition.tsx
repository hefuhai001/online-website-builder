// 路由级页面切换动画（AnimatePresence + Suspense 懒加载兜底），包裹 App 路由出口。
import { Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation, useOutlet } from "react-router-dom";

export function PageTransition() {
  const location = useLocation();
  const element = useOutlet();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="flex-1 flex flex-col min-h-0"
      >
        <Suspense
          fallback={
            <div className="flex flex-1 items-center justify-center py-24">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink border-t-transparent" />
            </div>
          }
        >
          {element}
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
