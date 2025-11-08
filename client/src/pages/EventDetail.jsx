import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const EventDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [registration, setRegistration] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventsAPI.getById(id);
      setEvent(response.data.event);
      setRegistration(response.data.registration);
    } catch (error) {
      toast.error('Failed to load event');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      await eventsAPI.register(id);
      toast.success('Registered successfully!');
      fetchEvent();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  };

  const handleCancel = async () => {
    try {
      await eventsAPI.cancelRegistration(id);
      toast.success('Registration cancelled');
      fetchEvent();
    } catch (error) {
      toast.error('Failed to cancel registration');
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

  if (!event) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card bg-base-100 shadow-xl">
            {event.image && (
              <figure>
                <img src={event.image} alt={event.title} className="w-full h-64 object-cover" />
              </figure>
            )}
            <div className="card-body">
              <h1 className="card-title text-3xl">{event.title}</h1>
              {event.status === 'cancelled' && (
                <div className="alert alert-error mb-4">
                  <div>
                    <h3 className="font-bold">Event Cancelled</h3>
                    {event.cancellationReason && (
                      <p className="text-sm mt-1">{event.cancellationReason}</p>
                    )}
                    {event.cancelledAt && (
                      <p className="text-xs mt-1">
                        Cancelled on: {format(new Date(event.cancelledAt), 'MMMM dd, yyyy')}
                      </p>
                    )}
                  </div>
                </div>
              )}
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span>{format(new Date(event.date), 'MMMM dd, yyyy')}</span>
                <span>{event.startTime} - {event.endTime}</span>
                <span className="badge badge-primary">{event.type}</span>
                {event.status === 'cancelled' && (
                  <span className="badge badge-error">Cancelled</span>
                )}
              </div>
              <p className="mt-4">{event.description}</p>
              
              {event.location && (
                <div className="mt-4">
                  <h3 className="font-semibold">Location</h3>
                  <p>{event.location.address}, {event.location.city}, {event.location.state}</p>
                  {event.type === 'virtual' && event.location.onlineLink && (
                    <a href={event.location.onlineLink} target="_blank" rel="noopener noreferrer" className="link link-primary">
                      Join Online
                    </a>
                  )}
                </div>
              )}

              <div className="mt-4">
                <h3 className="font-semibold">Skills Required</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {event.skillsRequired?.map(skill => (
                    <span key={skill} className="badge badge-outline">{skill}</span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold">Tags</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {event.tags?.map(tag => (
                    <span key={tag} className="badge badge-primary">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <h3 className="font-semibold">Organizer</h3>
                <div className="flex items-center gap-2 mt-2">
                  {event.organizer?.avatar && (
                    <img src={event.organizer.avatar} alt={event.organizer.name} className="w-10 h-10 rounded-full" />
                  )}
                  <div>
                    <p className="font-semibold">{event.organizer?.orgName || event.organizer?.name}</p>
                    <p className="text-sm text-gray-500">{event.organizer?.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-xl sticky top-4">
            <div className="card-body">
              <h2 className="card-title">Event Details</h2>
              <div className="space-y-2">
                <p><strong>Capacity:</strong> {event.registeredCount} / {event.capacity}</p>
                <p><strong>Cause Area:</strong> {event.causeArea}</p>
                <p><strong>Status:</strong> {event.status}</p>
              </div>
              
              {user && user.role === 'volunteer' && (
                <div className="card-actions mt-4">
                  {event.status === 'cancelled' ? (
                    <div className="w-full">
                      <p className="text-sm text-error font-semibold mb-2">This event has been cancelled</p>
                      {registration && (
                        <p className="text-sm">Your registration status: <span className="badge">{registration.status}</span></p>
                      )}
                    </div>
                  ) : registration ? (
                    <div className="w-full">
                      <p className="text-sm mb-2">Status: <span className="badge">{registration.status}</span></p>
                      {registration.status === 'pending' && (
                        <button onClick={handleCancel} className="btn btn-error btn-block">
                          Cancel Registration
                        </button>
                      )}
                    </div>
                  ) : (
                    <button 
                      onClick={handleRegister} 
                      className="btn btn-primary btn-block"
                      disabled={event.registeredCount >= event.capacity}
                    >
                      {event.registeredCount >= event.capacity ? 'Event Full' : 'Register Now'}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;

