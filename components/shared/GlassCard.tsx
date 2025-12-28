'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'strong' | 'premium';
  glowColor?: 'cyan' | 'orange' | 'lime' | 'gold';
  children: React.ReactNode;
}

/**
 * GlassCard Component
 * Glassmorphism card with optional neon glow
 */
export function GlassCard({
  variant = 'default',
  glowColor,
  className,
  children,
  ...props
}: GlassCardProps) {
  const baseClasses = 'rounded-xl transition-all duration-300';

  const variantClasses = {
    default: 'glass',
    strong: 'glass-strong',
    premium: 'backdrop-blur-xl bg-gradient-to-br from-white/15 to-white/5 border-2 border-premium-gold/30',
  };

  const glowClasses = {
    cyan: 'hover:shadow-neon-cyan hover:border-life-cyan/50',
    orange: 'hover:shadow-neon-orange hover:border-phoenix-orange/50',
    lime: 'hover:shadow-neon-lime hover:border-organic-lime/50',
    gold: 'hover:shadow-neon-gold hover:border-premium-gold/50',
  };

  return (
    <motion.div
      className={cn(
        baseClasses,
        variantClasses[variant],
        glowColor && glowClasses[glowColor],
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
