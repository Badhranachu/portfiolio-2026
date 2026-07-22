import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

// Shared fade-in / slide-up scroll animation used by every section.
// Triggers once, slightly before the element fully enters the viewport.
export default function AnimatedSection({
  as: Component = "section",
  id,
  className = "",
  delay = 0,
  children,
  ...rest
}) {
  const MotionComponent = motion[Component] ?? motion.section;

  return (
    <MotionComponent
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      {...rest}
    >
      {children}
    </MotionComponent>
  );
}
