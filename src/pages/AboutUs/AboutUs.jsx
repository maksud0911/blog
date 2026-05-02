import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page">

      <section className="about-mission">
        <div className="container about-mission__container">
          <div className="mission-card">
            <span className="mission-card__label">OUR MISSION</span>
            <h3 className="mission-card__title">Creating valuable content for creatives all around the world</h3>
            <p className="mission-card__text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.
            </p>
          </div>
          <div className="mission-card">
            <span className="mission-card__label">OUR VISION</span>
            <h3 className="mission-card__title">A platform that empowers individuals to improve</h3>
            <p className="mission-card__text">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.
            </p>
          </div>
        </div>
      </section>

<section className="about-team">
  <div className="container about-team__container">
    <div className="about-team__content">
      <h2 className="about-team__title">Our team of creatives</h2>
      <h4 className="about-team__subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
      </h4>
      <p className="about-team__text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
    <div className="about-team__image-wrapper">
      <img src="/src/assets/team-creatives.svg" alt="Our Team" className="about-team__img" />
      <div className="about-team__decor-shape"></div>
    </div>
  </div>
</section>

<section className="about-story">
  <div className="container about-story__container">
    <div className="about-story__image-wrapper">
      <img src="/src/assets/story-image.svg" alt="Our Story" className="about-story__img" />
      <div className="about-story__decor-circle"></div>
    </div>
    
    <div className="about-story__content">
      <h2 className="about-story__title">Why we started this blog</h2>
      <h4 className="about-story__subtitle">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
      </h4>
      <p className="about-story__text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
      </p>
    </div>
  </div>
</section>


       
    </div>
  );
};

export default AboutUs;