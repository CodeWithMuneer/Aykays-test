import React from 'react'

const Header = () => {
  return (
    <header>
      <div className="navbar">
        <div className="nav2">
            <img src="Group 12.png" alt='group12'/>
        </div>
        <div className="cont1">
            <div className="cont2">
                <h1>Stay Connected </h1>
             <h1>Stay Social</h1>
             <h1>Stay You!</h1>
             <div className="cont3">
                <p>A place where friendships grow, communities thrive, and moments turn </p>
                <p>into unforgettable experiences. Whether you're looking to reconnect with</p>
                <p>old friends, build new relationships, or share what matters most to you –</p>
                <p>MyBindle is your home on the internet</p>
             </div>
             <button>Get Started</button>
            </div>
            <div className="cont4">
                <img src="card 2.png" className='img1' alt='card1' />
                <img src="card.png" className='img2' alt='card2' />
            
            </div>
        </div>
      </div>
    </header>
  )
}

export default Header;
