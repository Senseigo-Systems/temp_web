import { motion } from "framer-motion";

export const Logo = () => {
  return (
    <motion.div 
      className="flex items-center gap-2"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Clean text-based S logo */}
      <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
        <span className="text-2xl font-bold text-primary-foreground">S</span>
      </div>
      
      <span className="text-xl font-semibold tracking-tight text-foreground">
        Senseigo Systems
      </span>
    </motion.div>
  );
};
