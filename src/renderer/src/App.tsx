import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "./store";
import { useInteractiveHover } from "./hooks/useInteractiveHover";
import Widget from "./components/Widget";
import Connect from "./components/Connect";

export default function App() {
  const collapsed = useStore((s) => s.collapsed);
  const authState = useStore((s) => s.auth);
  const ref = useInteractiveHover<HTMLDivElement>();
  const needLogin = !!authState && !authState.connected;

  return (
    <div className="stage">
      <div className="widget" ref={ref}>
        {needLogin ? (
          <Connect />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={collapsed ? "collapsed" : "expanded"}
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 8 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              style={{ transformOrigin: "bottom right" }}
            >
              <Widget />
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}
