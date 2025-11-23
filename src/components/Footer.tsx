import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="social-icons">
  <a
    href="mailto:anildp2001@gmail.com"
    className="icon1"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="https://img.icons8.com/ios-filled/50/ffffff/new-post.png" alt="email" />
  </a>

  <a
    href="tel:+919901091750"
    className="icon1"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="https://img.icons8.com/ios-filled/50/ffffff/ringer-volume.png" alt="phone" />
  </a>

  <a
    href="https://www.instagram.com/__ani.rahu__?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
    className="icon1"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="https://img.icons8.com/ios-filled/50/ffffff/instagram-new.png" alt="instagram" />
  </a>

  <a
    href="https://www.linkedin.com/in/anil-v-430b44309"
    className="icon1"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="https://img.icons8.com/ios-filled/50/ffffff/linkedin.png" alt="linkedin" />
  </a>

  <a
    href="https://github.com/ANILV06"
    className="icon1"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img src="https://img.icons8.com/ios-glyphs/50/ffffff/github.png" alt="github" />
  </a>
</div>

     <div className="copy">
  <p>
    <img
      src="https://img.icons8.com/ios-filled/20/ffffff/copyright.png"
      alt="copy"
      className="copy-icon"
    />
    <span>2025 Anil V — All Rights Reserved</span>
  </p>
</div>


    </footer>
  );
}

export default Footer;
