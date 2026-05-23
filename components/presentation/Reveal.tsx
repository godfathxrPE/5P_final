'use client';

// components/presentation/Reveal.tsx
// Универсальная обёртка для входной анимации элемента при появлении в viewport.
// Заменяет .reveal / .reveal-mask из исходного HTML-макета.
//
// Использование:
//   <Reveal delay={200}>текст</Reveal>           // fade-up
//   <Reveal delay={300} variant="mask">текст</Reveal>  // mask-slide (для крупных заголовков)
//
// Особенности:
// - Срабатывает один раз (once: true) — не повторяется при обратном скролле.
// - Автоматически отключается при prefers-reduced-motion (Framer Motion делает это сам).
// - delay в миллисекундах — соответствует исходному --d из HTML-макета.

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  delay?: number;        // мс
  variant?: 'fade' | 'mask';
  as?: 'div' | 'span';   // span для inline-контекста (внутри заголовка)
  className?: string;
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

const maskVariants: Variants = {
  hidden: { opacity: 0, y: 28, clipPath: 'inset(0 0 100% 0)' },
  visible: { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' },
};

export function Reveal({
  children,
  delay = 0,
  variant = 'fade',
  as = 'div',
  className,
}: RevealProps) {
  const Component = as === 'span' ? motion.span : motion.div;
  const variants = variant === 'mask' ? maskVariants : fadeVariants;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}  // как в исходнике: intersectionRatio > 0.35
      variants={variants}
      transition={{
        duration: 0.7,
        delay: delay / 1000,
        ease: [0.22, 1, 0.36, 1],  // ease-out-quart — соответствует «дорогому» ощущению из макета
      }}
    >
      {children}
    </Component>
  );
}
