import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orgAPI, eventsAPI } from '../../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const OrgDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [error, setError] = useState(null);
  const [cancelEventId, setCancelEventId] = useState(null);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      setError(null);
      const response = await orgAPI.getDashboard();
      setDashboard(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      setError(error.response?.data?.message || 'Failed to load dashboard');
      toast.error(error.response?.data?.message || 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  const fetchRegistrations = async (eventId) => {
    try {
      const response = await orgAPI.getEventRegistrations(eventId);
      setRegistrations(response.data);
      setSelectedEvent(eventId);
    } catch (error) {
      toast.error('Failed to load registrations');
    }
  };

  const handleStatusUpdate = async (regId, status) => {
    try {
      await orgAPI.updateRegistrationStatus(regId, status);
      toast.success('Status updated');
      if (selectedEvent) {
        fetchRegistrations(selectedEvent);
      }
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleAttendance = async (regId, attended, hours) => {
    try {
      await orgAPI.trackAttendance(regId, { attended, hours: parseInt(hours) || 0 });
      toast.success('Attendance recorded');
      if (selectedEvent) {
        fetchRegistrations(selectedEvent);
      }
    } catch (error) {
      toast.error('Failed to record attendance');
    }
  };

  const handleExport = async (eventId) => {
    try {
      const response = await orgAPI.exportRegistrations(eventId);
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `event-${eventId}-registrations.csv`;
      a.click();
      toast.success('Export successful');
    } catch (error) {
      toast.error('Export failed');
    }
  };

  const handlePublishEvent = async (eventId) => {
    try {
      await eventsAPI.update(eventId, { status: 'published', isApproved: true });
      toast.success('Event published successfully!');
      fetchDashboard();
    } catch (error) {
      toast.error('Failed to publish event');
    }
  };

  const handleCancelEvent = async () => {
    if (!cancelReason.trim()) {
      toast.error('Please provide a cancellation reason');
      return;
    }
    try {
      await eventsAPI.update(cancelEventId, { 
        status: 'cancelled',
        cancellationReason: cancelReason,
        cancelledAt: new Date().toISOString()
      });
      toast.success('Event cancelled successfully');
      setCancelEventId(null);
      setCancelReason('');
      fetchDashboard();
    } catch (error) {
      toast.error('Failed to cancel event');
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

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-error">
          <span>{error}</span>
          <button onClick={fetchDashboard} className="btn btn-sm">Retry</button>
        </div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="alert alert-warning">
          <span>No dashboard data available</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Organization Dashboard</h1>
        <Link to="/events/new" className="btn btn-primary">
          Create Event
        </Link>
      </div>

      <div className="stats shadow mb-6">
        <div className="stat">
          <div className="stat-title">Total Events</div>
          <div className="stat-value text-primary">{dashboard.events?.length || 0}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Volunteers</div>
          <div className="stat-value text-secondary">{dashboard.totalVolunteers || 0}</div>
        </div>
        <div className="stat">
          <div className="stat-title">Total Hours</div>
          <div className="stat-value">{dashboard.totalHours || 0}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">My Events</h2>
              {dashboard.events?.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-gray-500 mb-4">No events created yet.</p>
                  <Link to="/events/new" className="btn btn-primary">
                    Create Your First Event
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {dashboard.events?.map(event => (
                  <div key={event._id} className="border-b pb-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-sm text-gray-500">
                          {format(new Date(event.date), 'MMM dd, yyyy')} • {event.status}
                        </p>
                        <p className="text-sm">Registered: {event.registeredCount} / {event.capacity}</p>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        {event.status === 'draft' && (
                          <button
                            onClick={() => handlePublishEvent(event._id)}
                            className="btn btn-sm btn-success"
                          >
                            Publish
                          </button>
                        )}
                        {event.status === 'published' && (
                          <button
                            onClick={() => setCancelEventId(event._id)}
                            className="btn btn-sm btn-error"
                          >
                            Cancel Event
                          </button>
                        )}
                        {event.status === 'cancelled' && (
                          <div className="badge badge-error">Cancelled</div>
                        )}
                        <button
                          onClick={() => fetchRegistrations(event._id)}
                          className="btn btn-sm btn-outline"
                        >
                          View Volunteers
                        </button>
                        <button
                          onClick={() => handleExport(event._id)}
                          className="btn btn-sm btn-outline"
                        >
                          Export CSV
                        </button>
                      </div>
                      {event.status === 'cancelled' && event.cancellationReason && (
                        <div className="mt-2 p-2 bg-error bg-opacity-10 rounded">
                          <p className="text-sm font-semibold text-error">Cancellation Reason:</p>
                          <p className="text-sm">{event.cancellationReason}</p>
                          {event.cancelledAt && (
                            <p className="text-xs text-gray-500 mt-1">
                              Cancelled on: {format(new Date(event.cancelledAt), 'MMM dd, yyyy')}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          {selectedEvent && registrations.length > 0 && (
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h2 className="card-title">Volunteers</h2>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {registrations.map(reg => (
                    <div key={reg._id} className="border-b pb-2">
                      <div className="flex items-center gap-2 mb-2">
                        {reg.volunteer?.avatar && (
                          <img src={reg.volunteer.avatar} alt={reg.volunteer.name} className="w-8 h-8 rounded-full" />
                        )}
                        <div>
                          <p className="font-semibold text-sm">{reg.volunteer?.name}</p>
                          <p className="text-xs text-gray-500">{reg.status}</p>
                        </div>
                      </div>
                      {reg.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleStatusUpdate(reg._id, 'approved')}
                            className="btn btn-xs btn-success"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(reg._id, 'rejected')}
                            className="btn btn-xs btn-error"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                      {reg.status === 'approved' && !reg.attended && (
                        <div className="mt-2">
                          <input
                            type="number"
                            placeholder="Hours"
                            className="input input-xs w-20 mr-2"
                            id={`hours-${reg._id}`}
                          />
                          <button
                            onClick={() => {
                              const hours = document.getElementById(`hours-${reg._id}`).value;
                              handleAttendance(reg._id, true, hours);
                            }}
                            className="btn btn-xs btn-primary"
                          >
                            Mark Attended
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cancel Event Modal */}
      {cancelEventId && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Cancel Event</h3>
            <p className="mb-4">Are you sure you want to cancel this event? This action will notify all registered volunteers.</p>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Cancellation Reason *</span>
              </label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="textarea textarea-bordered"
                rows="4"
                placeholder="Please provide a reason for cancellation (e.g., weather, low registration, venue issue)..."
                required
              />
            </div>
            <div className="modal-action">
              <button
                onClick={() => {
                  setCancelEventId(null);
                  setCancelReason('');
                }}
                className="btn btn-ghost"
              >
                Close
              </button>
              <button
                onClick={handleCancelEvent}
                className="btn btn-error"
              >
                Cancel Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrgDashboard;

