import styled from 'styled-components';

const banners = [
  {
    title: 'Drop Window',
    description: 'Сильный first-screen баннер для pre-order и rush traffic в первые часы релиза.',
    label: 'Launch',
  },
  {
    title: 'Fan Bundle',
    description: 'Наборы с upsell-логикой: альбом + apparel + collectible в одном сценарии.',
    label: 'Bundle',
  },
  {
    title: 'VIP Access',
    description: 'Цифровой membership с early-access механикой и retention loop на следующих дропах.',
    label: 'Loyalty',
  },
];

export const BannerGrid = () => {
  return (
    <Section id="drops">
      {banners.map((banner, index) => (
        <BannerCard key={banner.title} $featured={index === 0}>
          <BannerLabel>{banner.label}</BannerLabel>
          <BannerTitle>{banner.title}</BannerTitle>
          <BannerDescription>{banner.description}</BannerDescription>
        </BannerCard>
      ))}
    </Section>
  );
};

const Section = styled.section`
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 1rem 0 2rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;

const BannerCard = styled.article<{ $featured?: boolean }>`
  border-radius: 28px;
  padding: 1.6rem;
  min-height: ${({ $featured }) => ($featured ? '280px' : '220px')};
  border: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme, $featured }) =>
    $featured
      ? 'linear-gradient(135deg, rgba(241, 24, 64, 0.2) 0%, rgba(255, 255, 255, 0.95) 100%)'
      : 'linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(248, 242, 236, 0.92) 100%)'};
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  backdrop-filter: blur(12px);
`;

const BannerLabel = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.2em;
  font-size: 0.74rem;
`;

const BannerTitle = styled.h3`
  margin: 0.9rem 0 0;
  font-size: 1.8rem;
`;

const BannerDescription = styled.p`
  margin: 0.7rem 0 0;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
`;
