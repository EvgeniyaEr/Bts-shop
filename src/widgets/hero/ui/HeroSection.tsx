import styled from 'styled-components';

import { brandStats, experiencePoints } from '../../../shared/config/brand';

export const HeroSection = () => {
  return (
    <Section>
      <Content>
        <Eyebrow>Premium fan commerce</Eyebrow>
        <Title>
          ARIRANG mood,
          <span> translated into a retail landing.</span>
        </Title>
        <Description>
          Витрина для merch, коллекционных изданий и membership-офферов с лёгкой editorial
          сценографией: airy surfaces, clean typography и яркий акцент цвета #f11840.
        </Description>
        <Actions>
          <PrimaryAction href="#collection">Смотреть коллекцию</PrimaryAction>
          <SecondaryAction href="#membership">Преимущества membership</SecondaryAction>
        </Actions>
        <PointList>
          {experiencePoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </PointList>
      </Content>
      <Showcase>
        <HeroCard>
          <CardCaption>Visual direction</CardCaption>
          <CardTitle>Light editorial with sharp pop contrast</CardTitle>
          <CardMeta>Soft ivory field / polished chrome / signal pink-red / clean composition</CardMeta>
        </HeroCard>
        <StatsGrid>
          {brandStats.map((stat) => (
            <StatCard key={stat.label}>
              <StatValue>{stat.value}</StatValue>
              <StatLabel>{stat.label}</StatLabel>
            </StatCard>
          ))}
        </StatsGrid>
      </Showcase>
    </Section>
  );
};

const Section = styled.section`
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 4rem 0 2rem;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2rem;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;

const Content = styled.div`
  display: grid;
  gap: 1.4rem;
`;

const Eyebrow = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.78rem;
`;

const Title = styled.h1`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(4rem, 11vw, 7.8rem);
  line-height: 0.88;
  letter-spacing: 0.04em;

  span {
    display: block;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Description = styled.p`
  margin: 0;
  max-width: 640px;
  font-size: 1.1rem;
  line-height: 1.75;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const PrimaryAction = styled.a`
  border-radius: 999px;
  padding: 1rem 1.5rem;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.black};
  font-weight: 800;
`;

const SecondaryAction = styled.a`
  border-radius: 999px;
  padding: 1rem 1.5rem;
  border: 1px solid ${({ theme }) => theme.colors.line};
  color: ${({ theme }) => theme.colors.text};
`;

const PointList = styled.ul`
  display: grid;
  gap: 0.75rem;
  padding: 0;
  margin: 0;
  list-style: none;

  li {
    padding-left: 1.4rem;
    position: relative;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.55rem;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.accent};
    box-shadow: ${({ theme }) => theme.shadows.glow};
  }
`;

const Showcase = styled.div`
  display: grid;
  gap: 1rem;
`;

const HeroCard = styled.div`
  min-height: 480px;
  border-radius: 34px;
  padding: 2rem;
  background: ${({ theme }) => theme.gradients.hero};
  border: 1px solid ${({ theme }) => theme.colors.line};
  box-shadow: ${({ theme }) => theme.shadows.glow};
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  position: relative;
  overflow: hidden;

  &::before,
  &::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.56), transparent 68%);
  }

  &::before {
    width: 420px;
    height: 420px;
    right: -150px;
    top: -90px;
  }

  &::after {
    width: 300px;
    height: 300px;
    left: -80px;
    bottom: -120px;
  }

  & > * {
    max-width: 420px;
  }
`;

const CardCaption = styled.span`
  position: relative;
  z-index: 1;
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.72rem;
`;

const CardTitle = styled.h2`
  position: relative;
  z-index: 1;
  margin: 0.85rem 0 0;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(3rem, 8vw, 5.2rem);
  line-height: 0.92;
`;

const CardMeta = styled.p`
  position: relative;
  z-index: 1;
  margin: 0.85rem 0 0;
  max-width: 320px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const StatCard = styled.article`
  border-radius: 24px;
  padding: 1.2rem;
  border: 1px solid ${({ theme }) => theme.colors.line};
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.82) 0%, rgba(248, 242, 236, 0.92) 100%);
  backdrop-filter: blur(12px);
`;

const StatValue = styled.strong`
  display: block;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2.6rem;
  letter-spacing: 0.05em;
`;

const StatLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`;
