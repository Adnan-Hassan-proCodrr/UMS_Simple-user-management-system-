import React from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <>

<main className="hero">
  <div className="hero-content">
    <h1>User-Management<br/>System</h1>
    <p>Welcome to hassanrpcoder <i>User-Management-System</i></p>

    <div className="cta-group">
      <Link to='/Users' className='cta-button-secondary'>Watch Demo</Link>
    </div>

    <div className="stats-container">
      <div className="stat-item">
        <span className="stat-number">Hassan</span>
      </div>
      <div className="stat-item">
        <span className="stat-number">Pro Coder</span>
      </div>
    </div>
  </div>

  <div className="hero-graphics">
    <div className="gradient-orb"></div>

    <div className="floating-cards">
      <div className="card card-1">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqvjJqoAqTRcMO0gEnmgGL2WR52w2l6W3nJg&s"
          alt=""
        />
      </div>

      <div className="card card-2">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUY6ZLw86eM2r70cSkFQfaCOd-CGWcJkPHAw&s"
          alt=""
        />
      </div>

      <div className="card card-3">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ48JWGkSOWJegd_jiLj6C5cz-Ityd6OMLR-w&s"
          alt=""
        />
      </div>
    </div>
  </div>
</main>

    </>
  )
}

export default Home
