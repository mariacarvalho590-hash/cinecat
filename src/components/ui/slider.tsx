import * as React from 'react';
import { cn } from '@/lib/utils';
export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(({ className, type, ...props }, ref) => (
  <input ref={ref} type="range" className={cn('w-full accent-primary', className)} {...props} />
));
Slider.displayName = 'Slider';
