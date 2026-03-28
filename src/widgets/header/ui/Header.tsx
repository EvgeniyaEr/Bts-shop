import styled from 'styled-components';

export const Header = () => {
  return (
    <Wrap>
      <Logo>
        <LogoImage src="/assets/echo-logo-banner.png" alt="BTS Echo logo" />
        <LogoText>
          BTS Universe
          <span>Echo Collection</span>
        </LogoText>
      </Logo>
      <Nav>
        <a href="#drops">Drops</a>
        <a href="#collection">Collection</a>
        <a href="#membership">Membership</a>
      </Nav>
      <HeaderAction type="button">Shop Now</HeaderAction>
    </Wrap>
  );
};

const Wrap = styled.header`
  width: min(1200px, calc(100% - 2rem));
  margin: 0 auto;
  padding: 1.2rem 0 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  position: relative;
  z-index: 2;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    flex-wrap: wrap;
  }
`;

const Logo = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.85rem;
`;

const LogoImage = styled.img`
  width: clamp(132px, 16vw, 172px);
  height: auto;
  object-fit: contain;
`;

const LogoText = styled.span`
  display: grid;
  gap: 0.1rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.65rem;
  letter-spacing: 0.08em;

  span {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Nav = styled.nav`
  display: inline-flex;
  align-items: center;
  gap: 1.5rem;
  color: ${({ theme }) => theme.colors.textMuted};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    order: 3;
    width: 100%;
    justify-content: space-between;
  }
`;

const HeaderAction = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 999px;
  padding: 0.8rem 1.2rem;
  background: rgba(255, 255, 255, 0.04);
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
`;
