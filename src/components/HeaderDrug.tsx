import "./Header.css";

function HeaderDrug() {
  return (
    <header className="header">
      <h2>Drug Search</h2>
      <nav>
        <a href="/">Home</a>
        <a href="/reminder">Reminder</a>
      </nav>
    </header>
  );
}

export default HeaderDrug;
