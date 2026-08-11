interface HamburgerMenuProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const HamburgerMenu = ({
  mobileMenuOpen,
  setMobileMenuOpen,
}: HamburgerMenuProps) => {
  return (
    <button
      type="button"
      className={`mobile-drawer-backdrop ${mobileMenuOpen ? "is-visible" : ""}`}
      onClick={() => setMobileMenuOpen(false)}
      aria-label="Close navigation menu"
      tabIndex={mobileMenuOpen ? 0 : -1}
    />
  );
};

export default HamburgerMenu;
