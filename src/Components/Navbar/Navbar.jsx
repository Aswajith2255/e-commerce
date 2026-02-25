import React, { useContext } from 'react';
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import { Link, useLocation } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {

  const { getTotalCartItems } = useContext(ShopContext)
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className='navbar'>

      {/* ✅ Logo clickable */}
      <Link to='/' className='nav-logo' style={{ textDecoration: 'none' }}>
        <p>EasyShop</p>
        <img src={logo} alt='' />
      </Link>

      <ul className='nav-menu'>

        <li>
          <Link style={{ textDecoration: 'none' }} to='/mens'>
            Mens
          </Link>
          {isActive('/mens') && <hr />}
        </li>

        <li>
          <Link style={{ textDecoration: 'none' }} to='/womens'>
            Womens
          </Link>
          {isActive('/womens') && <hr />}
        </li>

        <li>
          <Link style={{ textDecoration: 'none' }} to='/kids'>
            Kids
          </Link>
          {isActive('/kids') && <hr />}
        </li>

      </ul>

      <div className='nav-login-cart'>
        <Link to='/login'>
          <button>Login</button>
        </Link>

        <Link to='/cart'>
          <img src={cart_icon} alt="" />
        </Link>

        <div className="nav-cart-count">
          {getTotalCartItems()}
        </div>
      </div>

    </div>
  )
}

export default Navbar