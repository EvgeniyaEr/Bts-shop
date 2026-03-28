import styled from 'styled-components';

export const Footer = () => {
  return (
    <Wrap>
      <Brand>BTS Universe</Brand>
      <Meta>Branded commerce landing on React, TypeScript, styled-components and Redux Toolkit.</Meta>
    </Wrap>
  );
};

const Wrap = styled.footer`
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 0 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  color: ${({ theme }) => theme.colors.textMuted};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Brand = styled.strong`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: 0.08em;
`;

const Meta = styled.p`
  margin: 0;
`;
