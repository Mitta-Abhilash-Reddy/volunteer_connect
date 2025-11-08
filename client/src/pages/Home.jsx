import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold">Volunteer Connect</h1>
          <p className="mb-5">
            Connect with causes that matter. Find volunteer opportunities, join events,
            and make a difference in your community.
          </p>
          <div className="flex gap-4 justify-center">
            {user ? (
              <Link to="/events" className="btn btn-primary">
                Find Opportunities
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary">
                  Get Started
                </Link>
                <Link to="/events" className="btn btn-outline">
                  Browse Events
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

