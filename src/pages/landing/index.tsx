import styled from 'styled-components';

import { BannerGrid } from '../../widgets/banner/ui/BannerGrid';
import { Footer } from '../../widgets/footer/ui/Footer';
import { Header } from '../../widgets/header/ui/Header';
import { HeroSection } from '../../widgets/hero/ui/HeroSection';
import { MembershipSection } from '../../widgets/membership/ui/MembershipSection';
import { ProductGrid } from '../../widgets/product-grid/ui/ProductGrid';

export const LandingPage = () => {
  return (
    <Page>
      <Header />
      <HeroSection />
      <BannerGrid />
      <ProductGrid />
      <MembershipSection />
      <Footer />
    </Page>
  );
};

const Page = styled.main`
  display: grid;
  gap: 0;
  overflow: hidden;
`;
