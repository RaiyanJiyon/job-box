import { motion, useReducedMotion } from "motion/react";
import { AnimatePresence } from "motion/react";
import { motionPresets } from './motionConfig';

const transition = motionPresets.sectionTransition;

const variants = {
    up: { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition } },
    down: { hidden: { opacity: 0, y: -14 }, visible: { opacity: 1, y: 0, transition } },
    left: { hidden: { opacity: 0, x: -18 }, visible: { opacity: 1, x: 0, transition } },
    right: { hidden: { opacity: 0, x: 18 }, visible: { opacity: 1, x: 0, transition } },
    scale: { hidden: { opacity: 0, scale: 0.985 }, visible: { opacity: 1, scale: 1, transition } },
};

// eslint-disable-next-line react/prop-types
export function Reveal({ children, className = "", direction = "up", delay = 0, as: Component = motion.div, ...props }) {
    const reduceMotion = useReducedMotion();
    const selected = variants[direction] || variants.up;
    const MotionComponent = typeof Component === "string" ? motion[Component] : Component;

    return (
        <MotionComponent
            className={className}
            variants={selected}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={delay ? { ...transition, delay } : undefined}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

// eslint-disable-next-line react/prop-types
export function Stagger({ children, className = "", delayChildren = 0.04, stagger = 0.09, amount = 0.12, as: Component = motion.div, ...props }) {
    const reduceMotion = useReducedMotion();
    const MotionComponent = typeof Component === "string" ? motion[Component] : Component;
    return (
        <MotionComponent
            className={className}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount }}
            variants={{
                hidden: {},
                visible: { transition: { delayChildren, staggerChildren: reduceMotion ? 0 : stagger } },
            }}
            {...props}
        >
            {children}
        </MotionComponent>
    );
}

// eslint-disable-next-line react/prop-types
export function StaggerItem({ children, className = "", ...props }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            variants={reduceMotion
                ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
                : variants.up}
            transition={transition}
            {...props}
        >
            {children}
        </motion.div>
    );
}

// eslint-disable-next-line react/prop-types
export function ImageReveal({ children, className = "", ...props }) {
    return <Reveal direction="scale" className={className} {...props}>{children}</Reveal>;
}

// eslint-disable-next-line react/prop-types
export function MotionButton({ children, className = "", ...props }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.button
            className={className}
            whileHover={reduceMotion ? undefined : motionPresets.buttonHover}
            whileTap={reduceMotion ? undefined : motionPresets.buttonTap}
            transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
            {...props}
        >
            {children}
        </motion.button>
    );
}

// eslint-disable-next-line react/prop-types
export function MotionCard({ children, className = "", ...props }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            whileHover={reduceMotion ? undefined : motionPresets.cardHover}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

// eslint-disable-next-line react/prop-types
export function MotionOverlay({ children, className = "", ...props }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : motionPresets.overlay.hidden}
            animate={motionPresets.overlay.visible}
            exit={motionPresets.overlay.exit}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

// eslint-disable-next-line react/prop-types
export function MotionModal({ children, className = "", ...props }) {
    const reduceMotion = useReducedMotion();
    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : motionPresets.modal.hidden}
            animate={motionPresets.modal.visible}
            exit={motionPresets.modal.exit}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

export { AnimatePresence as MotionPresence };

