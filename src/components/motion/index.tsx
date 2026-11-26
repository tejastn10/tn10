import { type MotionProps, motion } from "motion/react";
import { forwardRef } from "react";

type MotionDivProps = MotionProps & React.HTMLAttributes<HTMLDivElement>;

// Typed motion components with forwardRef
const MotionDiv = forwardRef<HTMLDivElement, MotionDivProps>((props, ref) => (
	<motion.div {...props} ref={ref} />
));
MotionDiv.displayName = "MotionDiv";

export { MotionDiv };
