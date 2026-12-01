//NavLink from react-router to create links to different pages in the app. 
//The useCart hook is used to get the count of items in the cart and display it in the header.
//NavLink to -> shows the path in the browser

import { NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
  const { count } = useCart()
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <NavLink to="/" className="logo-link"><h1 className="logo">Nayli's Eatery</h1></NavLink>
      <nav className="nav">
        <NavLink to="/" end>Vendors</NavLink>
        <NavLink to="/orders">My Orders</NavLink>
        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        {/* role based link  */}
        { role === 'vendor' && <NavLink to ="/dashboard">Dashboard</NavLink>}
        { role === 'admin' && <NavLink to ="/admin">Admin</NavLink>}
        { role === 'student' && <NavLink to="/become-vendor">Sell food</NavLink>}
        
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email} {role === 'admin' && '(admin)'}</span>
            <button type="button" className="link" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header
