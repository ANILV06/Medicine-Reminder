import "./Header.css";

function HeaderReminder() {
  return (
    <header className="header">
      <h2>Medicine Reminder</h2>
      <nav>
        <a href="/">Home</a>
        <a href="/drug-info">Drug Info</a>
      </nav>
    </header>
  );
}

export default HeaderReminder;
