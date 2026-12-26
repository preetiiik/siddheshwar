import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

// Set to false to temporarily hide the About Us page.
export const ABOUT_PAGE_ENABLED = true;

export function AboutLink({ to = '/about', children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string; children: ReactNode }) {
  if (ABOUT_PAGE_ENABLED) return <Link to={to} {...props}>{children}</Link>;
  return null;
}
