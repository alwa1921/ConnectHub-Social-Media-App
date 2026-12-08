
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Connect<span>Hub.</span></h2>
          <p>Connect with people. Share your moments.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com/Zeberga Debilew" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/alwa1921" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ConnectHub.
          All Rights Reserved.
        </p>
        <p>Made with ❤️ using React</p>
      </div>
    </footer>
  );
}

export default Footer;
