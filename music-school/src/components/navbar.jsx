import React from 'react';
import { Link } from 'react-router-dom';
const Navbar = () => {
   return (
       <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#333', color: '#fff' }}>
           <div><Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>home</Link></div>
           <div>
               <Link to="/about" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>About</Link>
               <Link to="/contact" style={{ margin: '0 1rem', color: '#fff', textDecoration: 'none' }}>Contact</Link>
           </div>
       </nav>
   );
};
export default Navbar;