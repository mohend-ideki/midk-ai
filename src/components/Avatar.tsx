import { cn } from '@/lib/utils';
import { initials } from '@/data/staticData';

interface AvatarProps {
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  image?: string;
  gradient?: boolean;
  border?: boolean;
  className?: string;
}

export function Avatar({ name = 'MW', size = 'md', image, gradient = true, border = false, className }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-base',
    xl: 'w-24 h-24 text-xl',
  };

  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={cn(
          'rounded-full object-cover flex-none',
          sizeClasses[size],
          border && 'border-[3px] border-white shadow-elevated',
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center text-white font-bold flex-none',
        sizeClasses[size],
        gradient ? 'gradient-primary' : 'bg-mw-elevated',
        border && 'border-[3px] border-white shadow-elevated',
        className
      )}
    >
      {initials(name)}
    </div>
  );
}
