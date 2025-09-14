import React from 'react';
import AuthContext from '../context/AuthContext';

function Header() {
  const { user } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      {/* ... other header content ... */}
      {user && (
        <div>
          Credits: {user.credits}
        </div>
      )}
    </nav>
  );
}

export default Header;