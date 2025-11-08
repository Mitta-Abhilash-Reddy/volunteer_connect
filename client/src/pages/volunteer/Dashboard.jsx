import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { userAPI } from '../../services/api';
import { format } from 'date-fns';

const VolunteerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await userAPI.getVolunteerDashboard();
      setDashboard(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Volunteer Dashboard</h1>
      
      <div className="stats shadow mb-6">
        <div className="stat">
          <div className="stat-title">Total Hours</div>
          <div className="stat-value text-primary">{dashboard.totalHours || 0}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Upcoming Events</div>
          <div className="stat-value text-secondary">{dashboard.upcomingEvents?.length || 0}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Completed Events</div>
          <div className="stat-value">{dashboard.pastEvents?.length || 0}</div>
        </div>
      </div>

      <div className="tabs mb-4">
        <a 
          className={`tab tab-bordered ${activeTab === 'upcoming' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming Events
        </a>
        <a 
          className={`tab tab-bordered ${activeTab === 'cancelled' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('cancelled')}
        >
          Cancelled Events
        </a>
        <a 
          className={`tab tab-bordered ${activeTab === 'past' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('past')}
        >
          Past Events
        </a>
        <a 
          className={`tab tab-bordered ${activeTab === 'certificates' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('certificates')}
        >
          Certificates
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeTab === 'upcoming' && (
          dashboard.upcomingEvents?.length > 0 ? (
            dashboard.upcomingEvents.map(event => (
              <div key={event._id} className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">{event.title}</h2>
                  <p className="text-sm">{format(new Date(event.date), 'MMM dd, yyyy')}</p>
                  <p className="line-clamp-2">{event.description}</p>
                  <div className="card-actions justify-end mt-4">
                    <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p>No upcoming events</p>
            </div>
          )
        )}

        {activeTab === 'cancelled' && (
          dashboard.cancelledEvents?.length > 0 ? (
            dashboard.cancelledEvents.map(event => (
              <div key={event._id} className="card bg-base-100 shadow-xl border-2 border-error">
                <div className="card-body">
                  <div className="flex items-center gap-2 mb-2">
                    <h2 className="card-title">{event.title}</h2>
                    <span className="badge badge-error">Cancelled</span>
                  </div>
                  <p className="text-sm text-gray-500">{format(new Date(event.date), 'MMM dd, yyyy')}</p>
                  {event.cancellationReason && (
                    <div className="alert alert-error mt-2">
                      <div>
                        <h3 className="font-bold">Event Cancelled</h3>
                        <p className="text-sm">{event.cancellationReason}</p>
                        {event.cancelledAt && (
                          <p className="text-xs mt-1">
                            Cancelled on: {format(new Date(event.cancelledAt), 'MMM dd, yyyy')}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                  <div className="card-actions justify-end mt-4">
                    <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p>No cancelled events</p>
            </div>
          )
        )}

        {activeTab === 'past' && (
          dashboard.pastEvents?.length > 0 ? (
            dashboard.pastEvents.map(event => (
              <div key={event._id} className="card bg-base-100 shadow-xl">
                <div className="card-body">
                  <h2 className="card-title">{event.title}</h2>
                  <p className="text-sm">{format(new Date(event.date), 'MMM dd, yyyy')}</p>
                  <div className="card-actions justify-end mt-4">
                    <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p>No past events</p>
            </div>
          )
        )}

        {activeTab === 'certificates' && (
          <div className="col-span-3 text-center py-12">
            <p>Certificates feature coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VolunteerDashboard;

