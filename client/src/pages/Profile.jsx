import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import api from '../services/api';

const Profile = () => {
  const { user, updateProfile, checkAuth } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    skills: [],
    interests: [],
    location: {
      address: '',
      city: '',
      state: '',
      zipCode: ''
    },
    orgName: '',
    orgDescription: '',
    orgWebsite: '',
    orgPhone: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/auth/me');
      const userData = response.data;
      setFormData({
        name: userData.name || '',
        skills: userData.skills || [],
        interests: userData.interests || [],
        location: userData.location || {
          address: '',
          city: '',
          state: '',
          zipCode: ''
        },
        orgName: userData.orgName || '',
        orgDescription: userData.orgDescription || '',
        orgWebsite: userData.orgWebsite || '',
        orgPhone: userData.orgPhone || ''
      });
    } catch (error) {
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('location.')) {
      const field = name.split('.')[1];
      setFormData({
        ...formData,
        location: { ...formData.location, [field]: value }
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
    setSaving(true);
    try {
      await updateProfile(formData);
      await checkAuth();
      toast.success('Profile updated successfully!');
    } catch (error) {
      // Error handled in context
    } finally {
      setSaving(false);
    }
  };

  const commonSkills = ['Teaching', 'Cooking', 'IT Support', 'Event Planning', 'Marketing', 'Fundraising', 'Healthcare', 'Construction', 'Gardening', 'Photography'];
  const commonInterests = ['Education', 'Environment', 'Healthcare', 'Poverty', 'Animal Welfare', 'Arts & Culture', 'Community Development', 'Youth', 'Elderly', 'Disaster Relief'];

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
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>
        <form onSubmit={handleSubmit} className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered"
                required
              />
            </div>

            {user?.role === 'volunteer' ? (
              <>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Skills</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {commonSkills.map(skill => (
                      <button
                        key={skill}
                        type="button"
                        onClick={() => handleArrayChange('skills', skill)}
                        className={`btn btn-sm ${formData.skills.includes(skill) ? 'btn-primary' : 'btn-outline'}`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Interests</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {commonInterests.map(interest => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleArrayChange('interests', interest)}
                        className={`btn btn-sm ${formData.interests.includes(interest) ? 'btn-primary' : 'btn-outline'}`}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Address</span>
                  </label>
                  <input
                    type="text"
                    name="location.address"
                    value={formData.location.address}
                    onChange={handleChange}
                    className="input input-bordered"
                    placeholder="Street address"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">City</span>
                    </label>
                    <input
                      type="text"
                      name="location.city"
                      value={formData.location.city}
                      onChange={handleChange}
                      className="input input-bordered"
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">State</span>
                    </label>
                    <input
                      type="text"
                      name="location.state"
                      value={formData.location.state}
                      onChange={handleChange}
                      className="input input-bordered"
                    />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Organization Name</span>
                  </label>
                  <input
                    type="text"
                    name="orgName"
                    value={formData.orgName}
                    onChange={handleChange}
                    className="input input-bordered"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Description</span>
                  </label>
                  <textarea
                    name="orgDescription"
                    value={formData.orgDescription}
                    onChange={handleChange}
                    className="textarea textarea-bordered"
                    rows="4"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Website</span>
                  </label>
                  <input
                    type="url"
                    name="orgWebsite"
                    value={formData.orgWebsite}
                    onChange={handleChange}
                    className="input input-bordered"
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Phone</span>
                  </label>
                  <input
                    type="tel"
                    name="orgPhone"
                    value={formData.orgPhone}
                    onChange={handleChange}
                    className="input input-bordered"
                  />
                </div>
              </>
            )}
            <div className="form-control mt-6">
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? 'Saving...' : 'Save Profile'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;

