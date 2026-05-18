'use client';
import { useAtmosphere } from '@/hooks/useAtmosphere';
export function AtmosphereProvider({ children }: { children: React.ReactNode }) {
  useAtmosphere();
  return <>{children}</>;
}
