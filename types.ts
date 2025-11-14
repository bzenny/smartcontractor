
import type React from 'react';

export type View = 'dashboard' | 'sandbox' | 'templates' | 'quick-build' | 'resources' | 'deployments' | 'settings' | 'pricing';

export interface NavItem {
  id: View;
  label: string;
  icon: React.ReactNode;
}

export interface QuickBuildParams {
  name: string;
  symbol: string;
  supply: string;
  isMintable: boolean;
  isBurnable: boolean;
  ownerAddress: string;
}

export interface Tier {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}
