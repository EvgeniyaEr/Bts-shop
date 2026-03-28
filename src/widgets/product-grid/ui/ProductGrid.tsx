import styled from 'styled-components';

import { ProductCard } from '../../../entities/product/ui/ProductCard';
import { selectProducts } from '../../../entities/product/model/selectors';
import { useAppSelector } from '../../../shared/lib/hooks';

export const ProductGrid = () => {
  const products = useAppSelector(selectProducts);

  return (
    <Section id="collection">
      <Heading>
        <Eyebrow>Curated products</Eyebrow>
        <Title>Карточки товаров для high-end BTS storefront.</Title>
      </Heading>
      <Grid>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Grid>
    </Section>
  );
};

const Section = styled.section`
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 3rem 0;
  display: grid;
  gap: 1.6rem;
`;

const Heading = styled.div`
  display: grid;
  gap: 0.6rem;
`;

const Eyebrow = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.24em;
  font-size: 0.74rem;
`;

const Title = styled.h2`
  margin: 0;
  font-size: clamp(2rem, 4vw, 3.4rem);
  max-width: 720px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;
