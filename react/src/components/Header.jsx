function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="../index.html" className="brand">QKUK</a>
        <nav aria-label="Navigimi kryesor">
          <a href="../index.html">Ballina</a>
          <a href="./index.html" aria-current="page">Klinikat</a>
          <a href="../pages/mjeket.html">Mjekët</a>
          <a href="../pages/terminet.html">Terminet</a>
          <a href="../pages/kontakti.html">Kontakti</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
