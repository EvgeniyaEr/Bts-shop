import styled from 'styled-components';

const benefits = [
  'Ранний доступ к эксклюзивным релизам',
  'Закрытые коллекции и private offers',
  'Приоритетная доставка на hot drops',
  'Контент-пакеты и digital collectible rewards',
];

export const MembershipSection = () => {
  return (
    <Section id="membership">
      <Panel>
        <Content>
          <Eyebrow>Membership layer</Eyebrow>
          <Title>ARMY+ превращает лояльность в повторные продажи.</Title>
          <Description>
            Отдельный блок для подписки усиливает retention и даёт понятную monetization lane
            поверх классического e-commerce сценария.
          </Description>
        </Content>
        <BenefitList>
          {benefits.map((benefit) => (
            <li key={benefit}>{benefit}</li>
          ))}
        </BenefitList>
      </Panel>
    </Section>
  );
};

const Section = styled.section`
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 1rem 0 5rem;
`;

const Panel = styled.div`
  border-radius: 34px;
  padding: clamp(1.5rem, 4vw, 3rem);
  border: 1px solid ${({ theme }) => theme.colors.line};
  background:
    radial-gradient(circle at right top, rgba(241, 24, 64, 0.16), transparent 30%),
    linear-gradient(135deg, #ffffff 0%, #f6efe8 48%, #efe5dc 100%);
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;

const Content = styled.div`
  display: grid;
  gap: 1rem;
`;

const Eyebrow = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.74rem;
`;

const Title = styled.h2`
  margin: 0;
  font-size: clamp(2.4rem, 5vw, 4rem);
  line-height: 1;
`;

const Description = styled.p`
  margin: 0;
  max-width: 560px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
`;

const BenefitList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 1rem;

  li {
    border-radius: 22px;
    padding: 1rem 1.2rem;
    border: 1px solid ${({ theme }) => theme.colors.line};
    background: rgba(255, 255, 255, 0.7);
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;
