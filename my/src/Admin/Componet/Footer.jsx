const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer">
      <strong>
        Copyright &copy; {currentYear}
      </strong>
    </footer>
  );
};

export default Footer;