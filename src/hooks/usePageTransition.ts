'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from '@/providers/TransitionProvider';
import { useCallback } from 'react';

export function usePageTransition() {
  const router = useRouter();
  const { startTransition, isTransitioning } = useTransition();

  const navigateTo = useCallback(
    (href: string) => {
      if (isTransitioning) return;
      startTransition(() => {
        router.push(href);
      });
    },
    [router, startTransition, isTransitioning]
  );

  return { navigateTo, isTransitioning };
}
