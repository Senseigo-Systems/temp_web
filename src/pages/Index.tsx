import { motion } from "framer-motion";
import { ArrowRight, Cpu, Cog, Zap, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GridBackground } from "@/components/GridBackground";

const Index = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const features = [
    { icon: Cpu, label: "Motion Control" },
    { icon: Cog, label: "Hardware & Firmware" },
    { icon: Zap, label: "Consumer Electronics" },
    { icon: Zap, label: "Industrial IoT" },
  ];

  return (
    <div className="relative h-screen flex flex-col overflow-hidden">
      <GridBackground />

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 md:px-12 lg:px-20 py-6 md:py-8">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Coming Soon Badge */}
          <motion.div variants={itemVariants} className="mb-4">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-base md:text-lg font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse-glow" />
              Coming Soon
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-3"
          >
            <span className="text-foreground text-[1.3em]">Senseigo Systems</span>
            <br />
            <span className="text-primary text-[0.7em]">Accelerating Innovation</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-5 leading-relaxed"
          >
            From ideation to production and supply, we partner with Startups 
            and MSMEs to engineer high-precision, Industrial and Automotive 
            grade embedded systems.
          </motion.p>

          {/* Feature Pills */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 mb-3"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 border border-border text-sm text-secondary-foreground"
                whileHover={{ scale: 1.05, borderColor: "hsl(var(--primary))" }}
                transition={{ duration: 0.2 }}
              >
                <feature.icon className="w-4 h-4 text-primary" />
                {feature.label}
              </motion.div>
            ))}
          </motion.div>

          {/* Scope Line */}
          <motion.p
            variants={itemVariants}
            className="text-sm md:text-base text-muted-foreground mb-6"
          >
            <span className="font-medium text-foreground">Scope:</span> Concept Design | Prototype Development | Production and Supply
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="hero"
              size="xl"
              asChild
              className="group"
            >
              <a 
                href="https://www.linkedin.com/in/patliputram/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Linkedin className="w-5 h-5" />
                Connect with Founder on LinkedIn
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="group border-primary/50 hover:border-primary hover:bg-primary/10"
            >
              <a href="mailto:anandsagar@senseigosystems.com">
                <Mail className="w-5 h-5" />
                Email Me
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </main>

      {/* Founder Section */}
      <motion.footer
        className="relative z-10 w-full px-6 py-3 md:py-4 md:px-12 lg:px-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 p-3 rounded-2xl bg-card/50 border border-border backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Founded by</p>
                <p className="text-foreground text-sm">
                  <span className="font-bold text-base text-primary">Anand Sagar</span>
                  <span className="font-medium"> | 7+ Years of Expertise in Industrial & Automotive Grade Systems</span>
                </p>
              </div>
            </div>
            <div className="hidden md:block w-px h-8 bg-border" />
            <p className="text-xs text-muted-foreground text-center md:text-left">
              Based in <span className="text-foreground font-medium">Bangalore, India</span>
            </p>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-3">
            © 2026 Senseigo Systems. All rights reserved.
          </p>
        </div>
      </motion.footer>
    </div>
  );
};

export default Index;
