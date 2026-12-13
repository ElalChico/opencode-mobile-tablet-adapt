// Responsive hooks para soporte tablet/móvil
import { useWindowDimensions } from 'react-native';
import { useMemo } from 'react';

export type Breakpoint = 'phone' | 'tablet' | 'desktop';

export const BREAKPOINTS = {
  phone: 0,
  tablet: 768,
  desktop: 1024,
} as const;

export function useBreakpoint(): Breakpoint {
  const { width } = useWindowDimensions();
  
  return useMemo(() => {
    if (width >= BREAKPOINTS.desktop) return 'desktop';
    if (width >= BREAKPOINTS.tablet) return 'tablet';
    return 'phone';
  }, [width]);
}

export function useIsTablet(): boolean {
  const breakpoint = useBreakpoint();
  return breakpoint === 'tablet' || breakpoint === 'desktop';
}

export function useIsDesktop(): boolean {
  const breakpoint = useBreakpoint();
  return breakpoint === 'desktop';
}

export function useWindowSize() {
  return useWindowDimensions();
}

export function useOrientation(): 'portrait' | 'landscape' {
  const { width, height } = useWindowDimensions();
  return useMemo(() => width > height ? 'landscape' : 'portrait', [width, height]);
}

// Helper para layouts responsivos
export function useResponsiveValue<T>(values: {
  phone: T;
  tablet?: T;
  desktop?: T;
}): T {
  const breakpoint = useBreakpoint();
  
  return useMemo(() => {
    if (breakpoint === 'desktop' && values.desktop !== undefined) return values.desktop;
    if (breakpoint === 'tablet' && values.tablet !== undefined) return values.tablet;
    return values.phone;
  }, [breakpoint, values]);
}