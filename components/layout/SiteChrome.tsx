import type { ReactNode } from 'react';
import Header from './Header';
import HeaderFixer from './HeaderFixer';
import FooterHome from './FooterHome';
import FooterCampaigns from './FooterCampaigns';
import FooterMain from './FooterMain';

const footers = {
  FooterHome,
  FooterCampaigns,
  FooterMain,
} as const;

type Props = {
  children: ReactNode;
  footer: keyof typeof footers;
  fixer?: boolean;
  fixerTitle?: string;
};

export default function SiteChrome({ children, footer, fixer = false, fixerTitle }: Props) {
  const Footer = footers[footer];

  return (
    <div id="page" className="hfeed site">
      <Header />
      {fixer && <HeaderFixer title={fixerTitle} />}
      {children}
      <Footer />
    </div>
  );
}
