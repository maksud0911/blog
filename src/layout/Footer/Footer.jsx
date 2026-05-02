import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      
       
        <div className="footer__bottom">
  <div className="footer__copy">
    <p>Finstreet 118 2561 Fintown</p>
    <p>Hello@finsweet.com 020 7993 2905</p>
  </div>
  
  <div className="footer__socials">
    <a href="#"><img src="/src/assets/icons/facebook.svg" alt="facebook" /></a>
    <a href="#"><img src="/src/assets/icons/twitter.svg" alt="twitter" /></a>
    <a href="#"><img src="/src/assets/icons/instagram.svg" alt="instagram" /></a>
    <a href="#"><img src="/src/assets/icons/linkedin.svg" alt="linkedin" /></a>
  </div>
</div>
    </footer>
  );
};

export default Footer;