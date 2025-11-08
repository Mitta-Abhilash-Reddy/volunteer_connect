import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="navbar bg-primary text-primary-content">
      <div className="navbar-start">
        <Link to="/" className="btn btn-ghost normal-case text-xl">
          Volunteer Connect
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link to="/events">Events</Link></li>
          {user && (
            <>
              {user.role === 'volunteer' && (
                <li><Link to="/volunteer/dashboard">Dashboard</Link></li>
              )}
              {user.role === 'organization' && (
                <li><Link to="/org/dashboard">Dashboard</Link></li>
              )}
              {user.role === 'admin' && (
                <li><Link to="/admin/dashboard">Admin</Link></li>
              )}
            </>
          )}
        </ul>
      </div>
      <div className="navbar-end">
        {user ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} />
                ) : (
                  <div className="bg-neutral text-neutral-content rounded-full w-10 h-10 flex items-center justify-center">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
            </label>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 text-base-content rounded-box w-52">
              <li><Link to="/profile">Profile</Link></li>
              <li><a onClick={handleLogout}>Logout</a></li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-ghost">Login</Link>
            <Link to="/register" className="btn">Sign Up</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;

