import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  strength?: number;
}

export function MagneticButton({ children, strength = 0.25, className = 'btn', ...rest }: Props) {
  const ref = useMagnetic<HTMLButtonElement>(strength);
  return (
    <button ref={ref} type="button" className={className} {...rest}>
      {children}
    </button>
  );
}
