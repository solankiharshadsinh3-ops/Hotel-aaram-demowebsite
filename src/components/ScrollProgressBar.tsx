import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[45] h-[2.5px] sm:h-[3px] pointer-events-none bg-transparent"
    >
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="w-full h-full bg-gradient-to-r from-[#A88647] via-[#C6A464] to-[#E5D2A7] shadow-[0_0_8px_rgba(198,164,100,0.45)] will-change-transform"
      />
    </div>
  );
}
