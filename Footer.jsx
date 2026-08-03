import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      className="bg-dark text-white text-center py-3 mt-5"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.01,
      }}
    >
      <motion.p
        className="mb-0"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        © 2026 ResumeAI Job Portal | Developed with ❤️ using React,
        Bootstrap & AI
      </motion.p>
    </motion.footer>
  );
}

export default Footer;