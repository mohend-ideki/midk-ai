import { cn } from '@/lib/utils';

interface MWLogoProps {
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
  className?: string;
}

export function MWLogo({ size = 'md', glow = false, className }: MWLogoProps) {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-[1.35rem]',
    lg: 'text-4xl',
  };

  return (
    <div className={cn('font-display font-bold whitespace-nowrap', sizeClasses[size], className)}>
      <span className="text-white">MIDK</span>
      <span className={cn('gradient-text', glow && 'drop-shadow-[0_0_20px_rgba(108,92,231,0.4)]')}>
        {' '}WORLD
      </span>
    </div>
  );
}
