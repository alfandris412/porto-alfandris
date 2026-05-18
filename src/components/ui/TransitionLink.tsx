'use client';

import Link from 'next/link';
import { usePageTransition } from '@/hooks/usePageTransition';
import { cn } from '@/lib/utils/cn';

interface TransitionLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export default function TransitionLink({ href, children, className, style, onClick }: TransitionLinkProps) {
  const { navigateTo } = usePageTransition();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onClick?.();
    navigateTo(href);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={cn('transition-colors duration-200', className)}
      style={style}
    >
      {children}
    </Link>
  );
}
