'use client';

import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
const VIEWPORT_CONFIG = { once: true, amount: 0.2 } as const;

interface MotionHeadingProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  immediate?: boolean;
  delay?: number;
}

/**
 * Smooth entrance animation for large headings (h1 / h2).
 */
export function MotionHeading({
  children,
  immediate = false,
  delay = 0,
  ...rest
}: MotionHeadingProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div {...(rest as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_CONFIG })}
      transition={{ duration: 0.6, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MotionCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  index?: number;
  staggerStep?: number;
  hoverLift?: boolean;
}

/**
 * Staggered reveal + optional subtle hover lift for cards.
 */
export function MotionCard({
  children,
  index = 0,
  staggerStep = 0.07,
  hoverLift = true,
  ...rest
}: MotionCardProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div {...(rest as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.2, ease: 'easeOut' } } : undefined}
      transition={{
        duration: 0.5,
        delay: Math.min(index * staggerStep, 0.75),
        ease: EASE_OUT_EXPO,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MotionTypewriterProps {
  lines: { text: string; color?: string }[];
  speedMs?: number;
}

/**
 * Clean typewriter effect for multi-line Hero headings.
 */
export function MotionTypewriter({ lines, speedMs = 45 }: MotionTypewriterProps) {
  const prefersReduced = useReducedMotion();
  const fullText = lines.map((l) => l.text).join('\n');
  const [count, setCount] = useState(prefersReduced ? fullText.length : 0);

  useEffect(() => {
    if (prefersReduced) {
      setCount(fullText.length);
      return undefined;
    }

    setCount(0);
    const timer = window.setInterval(() => {
      setCount((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [fullText, speedMs, prefersReduced]);

  let offset = 0;

  return (
    <>
      {lines.map((line, idx) => {
        const start = offset;
        const visibleChars = Math.max(0, Math.min(line.text.length, count - start));
        offset += line.text.length + 1;
        const isDone = count >= fullText.length;
        const isActiveLine = count >= start && count <= start + line.text.length;

        return (
          <span
            key={line.text}
            style={{
              display: 'block',
              color: line.color,
              minHeight: idx > 0 ? '1em' : undefined,
            }}
          >
            {line.text.slice(0, visibleChars)}
            {!isDone && isActiveLine && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                style={{ display: 'inline-block', marginInlineStart: 2, color: '#2563eb' }}
              >
                |
              </motion.span>
            )}
          </span>
        );
      })}
    </>
  );
}

interface MotionImageProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  immediate?: boolean;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

/**
 * Smooth scale + slide reveal for phone mockups and showcase images.
 */
export function MotionImage({
  children,
  immediate = false,
  delay = 0.1,
  direction = 'up',
  ...rest
}: MotionImageProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div {...(rest as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>;
  }

  const offset =
    direction === 'left'
      ? { x: -28, y: 0 }
      : direction === 'right'
        ? { x: 28, y: 0 }
        : { x: 0, y: 28 };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, ...offset }}
      {...(immediate
        ? { animate: { opacity: 1, scale: 1, x: 0, y: 0 } }
        : { whileInView: { opacity: 1, scale: 1, x: 0, y: 0 }, viewport: VIEWPORT_CONFIG })}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
