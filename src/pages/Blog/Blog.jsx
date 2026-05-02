import React from 'react';
import './Blog.css';

const Blog = () => {
  return (
    <div className="blog-page">
      

                <section className="all-posts">
  <div className="container">
    <h2 className="all-posts__heading">All posts</h2>
    <hr className="all-posts__divider" />
    
    <div className="all-posts__list">
      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-1.svg" alt="Design tips" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">Startup</p>
          <h3 className="post-card__title">Design tips for designers that cover everything you needd</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-2.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">BUSINESS</p>
          <h3 className="post-card__title">How to build rapport with your web design clients</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-3.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">Startup</p>
          <h3 className="post-card__title">Logo design trends to avoid in 2022</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-4.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">TECHNOLOGY</p>
          <h3 className="post-card__title">8 Figma design systems you can download for free today</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>

      
      <div className="post-card">
        <div className="post-card__image">
          <img src="/src/assets/post-1.svg" alt="Web design" />
        </div>
        <div className="post-card__content">
          <p className="post-card__category">ECONOMY</p>
          <h3 className="post-card__title">Font sizes in UI design: The complete guide to follow</h3>
          <p className="post-card__description">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
          </p>
        </div>
      </div>
      
    </div>

    <div className="blog-pagination">
      <button className="pagination__btn prev">{'<'} Prev</button>
      <button className="pagination__btn next">Next {'>'}</button>
    </div>
  </div>
</section>


            


    </div>
    
  );
};

export default Blog;