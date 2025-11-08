import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { eventsAPI } from '../services/api';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    type: '',
    causeArea: '',
    city: '',
    page: 1
  });
  const searchTimeoutRef = useRef(null);
  const cityTimeoutRef = useRef(null);
  const isInitialMount = useRef(true);
  const searchInputRef = useRef(null);
  const cityInputRef = useRef(null);

  const fetchEvents = async (customFilters = null) => {
    try {
      // Only show loading spinner if we have no events (initial load)
      if (events.length === 0) {
        setLoading(true);
      }
      setError(null);
      const filtersToUse = customFilters || filters;
      console.log('Fetching events with filters:', filtersToUse);
      const response = await eventsAPI.getAll(filtersToUse);
      console.log('Events response:', response.data);
      const eventsList = response.data.events || [];
      setEvents(eventsList);
      if (eventsList.length === 0 && !loading) {
        console.warn('No events found. Check if events exist in database with status: published');
      }
    } catch (error) {
      console.error('Error fetching events:', error);
      setError(error.response?.data?.message || 'Failed to load events');
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  // Initial load on mount
  useEffect(() => {
    fetchEvents();
    isInitialMount.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounced search effect - only triggers fetch, doesn't cause re-render
  useEffect(() => {
    if (isInitialMount.current) return;

    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    // Set new timeout for search
    searchTimeoutRef.current = setTimeout(() => {
      // Use current filters state from closure
      fetchEvents();
    }, 500); // Wait 500ms after user stops typing

    // Cleanup
    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.search]);

  // Debounced city effect - only triggers fetch, doesn't cause re-render
  useEffect(() => {
    if (isInitialMount.current) return;

    // Clear previous timeout
    if (cityTimeoutRef.current) {
      clearTimeout(cityTimeoutRef.current);
    }

    // Set new timeout for city
    cityTimeoutRef.current = setTimeout(() => {
      // Use current filters state
      fetchEvents();
    }, 500); // Wait 500ms after user stops typing

    // Cleanup
    return () => {
      if (cityTimeoutRef.current) {
        clearTimeout(cityTimeoutRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.city]);

  // Fetch events when other filters change (immediate for dropdowns)
  useEffect(() => {
    if (isInitialMount.current) return;
    fetchEvents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.type, filters.causeArea, filters.page]);

  const handleFilterChange = (key, value) => {
    // Update filters without causing focus loss
    setFilters(prevFilters => ({ ...prevFilters, [key]: value, page: 1 }));
  };

  const causeAreas = ['Education', 'Environment', 'Healthcare', 'Poverty', 'Animal Welfare', 'Arts & Culture', 'Community Development'];

  if (loading && events.length === 0) {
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
      <h1 className="text-3xl font-bold mb-6">Find Volunteer Opportunities</h1>
      
      {error && (
        <div className="alert alert-error mb-4">
          <span>{error}</span>
        </div>
      )}
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Filters</h2>
              {events.length > 0 && (
                <p className="text-sm text-gray-500 mb-2">
                  Showing {events.length} event{events.length !== 1 ? 's' : ''}
                </p>
              )}
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Search</span>
                </label>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={filters.search}
                  onChange={(e) => {
                    const value = e.target.value;
                    handleFilterChange('search', value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                  className="input input-bordered"
                  placeholder="Search events..."
                  autoComplete="off"
                />
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Type</span>
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="select select-bordered"
                >
                  <option value="">All</option>
                  <option value="virtual">Virtual</option>
                  <option value="in-person">In-Person</option>
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Cause Area</span>
                </label>
                <select
                  value={filters.causeArea}
                  onChange={(e) => handleFilterChange('causeArea', e.target.value)}
                  className="select select-bordered"
                >
                  <option value="">All</option>
                  {causeAreas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">City</span>
                </label>
                <input
                  ref={cityInputRef}
                  type="text"
                  value={filters.city}
                  onChange={(e) => {
                    const value = e.target.value;
                    handleFilterChange('city', value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                    }
                  }}
                  className="input input-bordered"
                  placeholder="Enter city"
                  autoComplete="off"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          {loading && events.length === 0 ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.length === 0 ? (
                <div className="col-span-2 text-center py-12">
                  <p className="text-lg font-semibold mb-2">No events found.</p>
                  <p className="text-sm text-gray-500 mb-4">
                    {Object.values(filters).some(v => v && v !== 1) 
                      ? 'Try adjusting your filters or clearing them.' 
                      : 'No events are available in the database. Create events through the organization dashboard.'}
                  </p>
                  {(filters.search || filters.city || filters.type || filters.causeArea) && (
                    <button
                      onClick={() => setFilters({ search: '', type: '', causeArea: '', city: '', page: 1 })}
                      className="btn btn-sm btn-outline"
                    >
                      Clear All Filters
                    </button>
                  )}
                </div>
              ) : (
              events.map(event => (
                <div key={event._id} className="card bg-base-100 shadow-xl">
                  {event.image && (
                    <figure>
                      <img src={event.image} alt={event.title} />
                    </figure>
                  )}
                  <div className="card-body">
                    <h2 className="card-title">{event.title}</h2>
                    <p className="text-sm text-gray-500">
                      {format(new Date(event.date), 'MMM dd, yyyy')} • {event.type}
                    </p>
                    <p className="line-clamp-2">{event.description}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {event.tags?.slice(0, 3).map(tag => (
                        <span key={tag} className="badge badge-primary badge-sm">{tag}</span>
                      ))}
                    </div>
                    <div className="card-actions justify-end mt-4">
                      <Link to={`/events/${event._id}`} className="btn btn-primary btn-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;

