import Image from 'next/image';
import { cn } from '@/lib/utils';

interface MaheLogoProps {
  variant?: 'default' | 'on-dark' | 'header';
  className?: string;
  priority?: boolean;
}

export function MaheLogo({
  variant = 'default',
  className,
  priority = false,
}: MaheLogoProps) {
  return (
    <div
      className={cn(
        'relative inline-flex shrink-0 overflow-hidden rounded-lg',
        variant === 'header' && 'rounded-md bg-black ring-1 ring-mit-silver/20',
        variant === 'on-dark' && 'rounded-xl bg-black/90 ring-1 ring-white/10 shadow-lg',
        variant === 'default' && 'bg-black',
        className,
      )}
    >
      <Image
        src="/images/mahe-logo.png"
        alt="Manipal Academy of Higher Education Bengaluru — Institution of Eminence"
        width={320}
        height={100}
        priority={priority}
        className="h-full w-auto object-contain"
      />
    </div>
  );
}
