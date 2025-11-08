import { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const [statsRes, usersRes, eventsRes] = await Promise.all([
        adminAPI.getDashboard(),
        adminAPI.getUsers(),
        adminAPI.getEvents({ status: 'published', isApproved: false })
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users);
      setEvents(eventsRes.data.events);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveOrg = async (userId) => {
    try {
      await adminAPI.approveOrganization(userId);
      toast.success('Organization approved');
      fetchDashboard();
    } catch (error) {
      toast.error('Failed to approve organization');
    }
  };

  const handleBlockUser = async (userId, isBlocked) => {
    try {
      await adminAPI.blockUser(userId, isBlocked);
      toast.success(`User ${isBlocked ? 'blocked' : 'unblocked'}`);
      fetchDashboard();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleApproveEvent = async (eventId) => {
    try {
      await adminAPI.approveEvent(eventId);
      toast.success('Event approved');
      fetchDashboard();
    } catch (error) {
      toast.error('Failed to approve event');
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
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="tabs mb-4">
        <a 
          className={`tab tab-bordered ${activeTab === 'overview' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </a>
        <a 
          className={`tab tab-bordered ${activeTab === 'users' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users
        </a>
        <a 
          className={`tab tab-bordered ${activeTab === 'events' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Events
        </a>
      </div>

      {activeTab === 'overview' && stats && (
        <div className="stats shadow mb-6">
          <div className="stat">
            <div className="stat-title">Total Users</div>
            <div className="stat-value text-primary">{stats.totalUsers}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Volunteers</div>
            <div className="stat-value text-secondary">{stats.totalVolunteers}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Organizations</div>
            <div className="stat-value">{stats.totalOrganizations}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Pending Orgs</div>
            <div className="stat-value text-warning">{stats.pendingOrgs}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Total Events</div>
            <div className="stat-value">{stats.totalEvents}</div>
          </div>
          <div className="stat">
            <div className="stat-title">Total Hours</div>
            <div className="stat-value">{stats.totalHours}</div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">All Users</h2>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td><span className="badge">{user.role}</span></td>
                      <td>
                        {user.role === 'organization' && !user.isApproved && (
                          <span className="badge badge-warning">Pending</span>
                        )}
                        {user.isBlocked && (
                          <span className="badge badge-error">Blocked</span>
                        )}
                      </td>
                      <td>
                        <div className="flex gap-2">
                          {user.role === 'organization' && !user.isApproved && (
                            <button
                              onClick={() => handleApproveOrg(user._id)}
                              className="btn btn-xs btn-success"
                            >
                              Approve
                            </button>
                          )}
                          <button
                            onClick={() => handleBlockUser(user._id, !user.isBlocked)}
                            className={`btn btn-xs ${user.isBlocked ? 'btn-success' : 'btn-error'}`}
                          >
                            {user.isBlocked ? 'Unblock' : 'Block'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'events' && (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Pending Events</h2>
            <div className="space-y-4">
              {events.map(event => (
                <div key={event._id} className="border-b pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold">{event.title}</h3>
                      <p className="text-sm text-gray-500">{event.organizer?.name}</p>
                      <p className="text-sm">{event.description}</p>
                    </div>
                    <button
                      onClick={() => handleApproveEvent(event._id)}
                      className="btn btn-sm btn-success"
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

