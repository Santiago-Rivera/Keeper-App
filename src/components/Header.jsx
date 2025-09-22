import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <header>
      <div className="header-content">
        <h1>
          <span className="logo">K</span>
        </h1>
        <ThemeToggle />
      </div>
    </header>
  );
}

export default Header;
