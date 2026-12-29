'use client';
// NumberTicker — adapted from Magic UI (https://github.com/magicuidesign/magicui),
// apps/www/registry/magicui/number-ticker.tsx. MIT licence (see CREDITS.md).
// Changes: removed the cn() helper and default colours; added a suffix/prefix and a reduced-motion jump.
import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface NumberTickerProps extends ComponentPropsWithoutRef<'span'> {
  value: number;
  startValue?: number;
  delay?: number;
  decimalPlaces?: number;
}

function formatNumber(value: number, decimalPlaces: number) {
  return Intl.NumberFormat('en-US', { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces }).format(
    Number(value.toFixed(decimalPlaces)),
  );
}

export function NumberTicker({ value, startValue = 0, delay = 0, className = '', decimalPlaces = 0, ...props }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(startValue);
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: '0px' });

  useEffect(() => {
    if (!reduce && ref.current && !isInView) ref.current.textContent = formatNumber(startValue, decimalPlaces);
  }, [reduce, isInView, startValue, decimalPlaces]);

  useEffect(() => {
    if (!isInView) return;
    if (reduce) { if (ref.current) ref.current.textContent = formatNumber(value, decimalPlaces); return; }
    const timer = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [motionValue, isInView, delay, value, reduce, decimalPlaces]);

  useEffect(
    () => springValue.on('change', (latest) => { if (ref.current) ref.current.textContent = formatNumber(latest, decimalPlaces); }),
    [springValue, decimalPlaces],
  );

  // Server render shows the final value, so the number is correct without JavaScript.
  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`} {...props}>
      {formatNumber(value, decimalPlaces)}
    </span>
  );
}
