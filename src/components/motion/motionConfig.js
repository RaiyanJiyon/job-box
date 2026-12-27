const sectionTransition = { duration: 0.58, ease: [0.22, 1, 0.36, 1] };

export const motionPresets = {
    sectionTransition,
    cardHover: { y: -3 },
    buttonHover: { y: -1 },
    buttonTap: { scale: 0.98 },
    overlay: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.18 } },
        exit: { opacity: 0, transition: { duration: 0.14 } },
    },
    modal: {
        hidden: { opacity: 0, y: 12, scale: 0.99 },
        visible: { opacity: 1, y: 0, scale: 1, transition: sectionTransition },
        exit: { opacity: 0, y: 8, scale: 0.99, transition: { duration: 0.16 } },
    },
};
