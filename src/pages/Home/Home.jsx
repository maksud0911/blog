import './Home.css';

const Home = () => {
  return (
    <main className="home">
      <section className="hero">
        <div className="container hero__container">
          <p className="hero__subtitle">Posted on <span>startup</span></p>
          <h1 className="hero__title">Step-by-step guide to choosing great font pairs</h1>
          <p className="hero__info">By <span>James West</span> | May 23, 2022</p>
          <p className="hero__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
          <button className="hero__btn">Read More &gt;</button>
        </div>
      </section>

              <section className="categories">
  <div className="container">
    <h2 className="categories__main-title">Choose A Catagory</h2>
    <div className="categories__list">
      
      <div className="categories__item">
        <div className="categories__icon">
          <img src="/src/assets/icons/business.svg" alt="Business" />
        </div>
        <h3 className="categories__title">Business</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="categories__item "> 
        <div className="categories__icon">
          <img src="/src/assets/icons/startup.svg" alt="Startup" />
        </div>
        <h3 className="categories__title">Startup</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="categories__item">
        <div className="categories__icon">
          <img src="/src/assets/icons/economy.svg" alt="Economy" />
        </div>
        <h3 className="categories__title">Economy</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

      <div className="categories__item">
        <div className="categories__icon">
          <img src="/src/assets/icons/tech.svg" alt="Technology" />
        </div>
        <h3 className="categories__title">Technology</h3>
        <p className="categories__text">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
      </div>

    </div>
  </div>
</section>
  


    </main>
  ); 
};

export default Home;