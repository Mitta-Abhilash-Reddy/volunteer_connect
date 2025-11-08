import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { eventsAPI } from '../../services/api';
import toast from 'react-hot-toast';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'in-person',
    date: '',
    startTime: '',
    endTime: '',
    causeArea: '',
    skillsRequired: [],
    tags: [],
    capacity: 10,
    location: {
      address: '',
      city: '',
      state: '',
      zipCode: '',
      onlineLink: ''
    },
    contactInfo: {
      email: '',
      phone: ''
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        location: { ...formData.location, [field]: value }
      });
    } else if (name.startsWith('contactInfo.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        contactInfo: { ...formData.contactInfo, [field]: value }
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleArrayChange = (field, value) => {
    const current = formData[field] || [];
    if (current.includes(value)) {
      setFormData({
        ...formData,
        [field]: current.filter(item => item !== value)
      });
    } else {
      setFormData({
        ...formData,
        [field]: [...current, value]
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await eventsAPI.create(formData);
      toast.success('Event created successfully!');
      navigate('/org/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create event');
    }
  };

  const commonSkills = ['Teaching', 'Cooking', 'IT Support', 'Event Planning', 'Marketing', 'Fundraising', 'Healthcare', 'Construction', 'Gardening', 'Photography'];
  const causeAreas = ['Education', 'Environment', 'Healthcare', 'Poverty', 'Animal Welfare', 'Arts & Culture', 'Community Development'];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Create New Event</h1>
      <form onSubmit={handleSubmit} className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Event Title *</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="input input-bordered"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Description *</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="textarea textarea-bordered"
              rows="4"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Event Type *</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="select select-bordered"
                required
              >
                <option value="in-person">In-Person</option>
                <option value="virtual">Virtual</option>
              </select>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Cause Area *</span>
              </label>
              <select
                name="causeArea"
                value={formData.causeArea}
                onChange={handleChange}
                className="select select-bordered"
                required
              >
                <option value="">Select cause area</option>
                {causeAreas.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Date *</span>
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Start Time *</span>
              </label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">End Time *</span>
              </label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Capacity *</span>
            </label>
            <input
              type="number"
              name="capacity"
              value={formData.capacity}
              onChange={handleChange}
              className="input input-bordered"
              min="1"
              required
            />
          </div>

          {formData.type === 'virtual' ? (
            <div className="form-control">
              <label className="label">
                <span className="label-text">Online Link *</span>
              </label>
              <input
                type="url"
                name="location.onlineLink"
                value={formData.location.onlineLink}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>
          ) : (
            <>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Address *</span>
                </label>
                <input
                  type="text"
                  name="location.address"
                  value={formData.location.address}
                  onChange={handleChange}
                  className="input input-bordered"
                  required
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">City *</span>
                  </label>
                  <input
                    type="text"
                    name="location.city"
                    value={formData.location.city}
                    onChange={handleChange}
                    className="input input-bordered"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">State *</span>
                  </label>
                  <input
                    type="text"
                    name="location.state"
                    value={formData.location.state}
                    onChange={handleChange}
                    className="input input-bordered"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Zip Code</span>
                  </label>
                  <input
                    type="text"
                    name="location.zipCode"
                    value={formData.location.zipCode}
                    onChange={handleChange}
                    className="input input-bordered"
                  />
                </div>
              </div>
            </>
          )}

          <div className="form-control">
            <label className="label">
              <span className="label-text">Skills Required</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {commonSkills.map(skill => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => handleArrayChange('skillsRequired', skill)}
                  className={`btn btn-sm ${formData.skillsRequired.includes(skill) ? 'btn-primary' : 'btn-outline'}`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Contact Email</span>
            </label>
            <input
              type="email"
              name="contactInfo.email"
              value={formData.contactInfo.email}
              onChange={handleChange}
              className="input input-bordered"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Contact Phone</span>
            </label>
            <input
              type="tel"
              name="contactInfo.phone"
              value={formData.contactInfo.phone}
              onChange={handleChange}
              className="input input-bordered"
            />
          </div>

          <div className="form-control mt-6">
            <button type="submit" className="btn btn-primary">
              Create Event
            </button>
            <button
              type="button"
              onClick={() => navigate('/org/dashboard')}
              className="btn btn-outline mt-2"
            >
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CreateEvent;

