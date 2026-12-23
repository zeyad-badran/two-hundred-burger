import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-bold transition-[background-color,color,transform] duration-150 active:scale-y-90 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-sear text-char-surface hover:bg-sear-dark',
        outline: 'border-2 border-cream text-cream hover:bg-cream hover:text-char',
        cheese: 'bg-cheese text-crust hover:bg-paper-light',
        outlineLight: 'border-2 border-paper-light text-paper-light hover:bg-paper-light hover:text-ketchup',
        whatsapp: 'bg-cream text-char hover:bg-sear hover:text-char-surface',
        ghost: 'text-cream-muted hover:text-cream',
      },
      size: {
        default: 'h-14 px-7 text-base',
        sm: 'h-12 px-5 text-sm',
        lg: 'h-16 px-9 text-lg',
        xl: 'h-16 px-7 text-lg md:h-[4.5rem] md:px-10 md:text-xl',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild: _asChild, ...props }, ref) => {
    return (
      <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
