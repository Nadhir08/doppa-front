import { forwardRef } from 'react';
import * as Label from '@radix-ui/react-label';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  asChild?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      asChild = false,
      className,
      ...props
    },
    ref
  ) => {
    const baseClasses = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";
    
    const Componente = asChild ? 'span' : 'input';
    
    return (
      <Componente
        ref={ref}
        className={`${baseClasses} ${className}`}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';

export { Input, Label as InputLabel };