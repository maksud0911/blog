import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <div className="container contact__container">
        <div className="contact__header">
          <p className="contact__subtitle">Register</p>
          
        </div>
        <form className="contact__form">
          <input type="text" placeholder="Full Name" className="contact__input" />
          <input type="email" placeholder="Your Email" className="contact__input" />
          <select className="contact__input contact__select">
          
            
          </select>
          <textarea placeholder="Message" className="contact__textarea"></textarea>
          <button type="submit" className="contact__btn">Register</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;