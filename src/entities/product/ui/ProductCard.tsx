import styled from 'styled-components';

import type { Product } from '../model/types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Card>
      <Visual $gradient={product.gradient}>
        <Badge>{product.badge}</Badge>
        <Category>{product.category}</Category>
      </Visual>
      <Content>
        <Meta>{product.subtitle}</Meta>
        <Title>{product.title}</Title>
        <Description>{product.description}</Description>
        <Footer>
          <Price>{product.price}</Price>
          <Action type="button">В корзину</Action>
        </Footer>
      </Content>
    </Card>
  );
};

const Card = styled.article`
  display: grid;
  gap: 1rem;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 28px;
  padding: 1rem;
  background: ${({ theme }) => theme.gradients.panel};
  box-shadow: ${({ theme }) => theme.shadows.card};
  min-height: 100%;
  backdrop-filter: blur(14px);
`;

const Visual = styled.div<{ $gradient: string }>`
  min-height: 250px;
  border-radius: 22px;
  padding: 1rem;
  background: ${({ $gradient }) => $gradient};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    inset: auto -10% -30% 30%;
    height: 180px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.35), transparent 70%);
    filter: blur(12px);
  }
`;

const Badge = styled.span`
  border-radius: 999px;
  padding: 0.45rem 0.8rem;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(12px);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.16em;
`;

const Category = styled.span`
  align-self: flex-end;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.4rem, 8vw, 4.5rem);
  line-height: 0.92;
  letter-spacing: 0.04em;
  max-width: 170px;
  text-align: right;
`;

const Content = styled.div`
  display: grid;
  gap: 0.75rem;
  padding: 0.25rem 0.5rem 0.5rem;
`;

const Meta = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.16em;
  font-size: 0.72rem;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 1.45rem;
`;

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.5rem;
`;

const Price = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2rem;
  letter-spacing: 0.04em;
`;

const Action = styled.button`
  border: 1px solid rgba(241, 24, 64, 0.18);
  border-radius: 999px;
  padding: 0.85rem 1.2rem;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.white};
  font-weight: 800;
  cursor: pointer;
`;
