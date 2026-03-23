import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Globe, Lock, PartyPopper, Users } from 'lucide-react';
import { movies, series, saveWatchParty } from '../data/content';
import { useAuth } from '../context/AuthContext';
import PartyPreview from '../components/PartyPreview';
import Modal from '../components/Modal';
import './CreateWatchParty.css';

const CreateWatchParty = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [newPartyId, setNewPartyId] = useState(null);

  // Initialize form data (can be pre-filled from navigation state)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contentId: location.state?.contentId || '',
    contentType: location.state?.contentType || 'movie',
    date: '',
    time: '',
    privacy: 'PUBLIC',
    maxAttendees: ''
  });

  const [errors, setErrors] = useState({});

  // Get all content for search dropdown
  const allContent = [
    ...movies.map(m => ({ ...m, type: 'movie' })),
    ...series.map(s => ({ ...s, type: 'series' }))
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Party title is required';
    }

    if (!formData.contentId) {
      newErrors.contentId = 'Please select a movie or series';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.time) {
      newErrors.time = 'Time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const partyId = `wp${Date.now()}`;
    const newParty = {
      id: partyId,
      title: formData.title.trim(),
      description: formData.description.trim(),
      contentId: Number(formData.contentId),
      contentType: formData.contentType,
      host: user?.fullName?.trim() || user?.email?.split('@')[0] || 'You',
      date: formData.date,
      time: formData.time,
      privacy: formData.privacy,
      attendees: 1,
      maxAttendees: formData.maxAttendees ? Number(formData.maxAttendees) : null,
    };

    saveWatchParty(newParty);
    setNewPartyId(partyId);
    setShowSuccessModal(true);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    navigate(`/watch-parties/${newPartyId || 'wp1'}`);
  };

  return (
    <div className="create-party-page page-transition">
      <div className="create-party-container">
        <h1 className="create-party-title">Create Watch Party</h1>

        <div className="create-party-layout">
          {/* Form Section */}
          <div className="party-form-section">
            <form onSubmit={handleSubmit} className="party-form">
              {/* Party Title */}
              <div className="form-group">
                <label htmlFor="partyTitle" className="form-label">
                  Party Title *
                </label>
                <input
                  id="partyTitle"
                  type="text"
                  placeholder="e.g. Friday Night Thriller Fest"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className={errors.title ? 'error' : ''}
                />
                {errors.title && <span className="error-message">{errors.title}</span>}
              </div>

              {/* Description */}
              <div className="form-group">
                <label htmlFor="description" className="form-label">
                  Description
                </label>
                <textarea
                  id="description"
                  rows="4"
                  placeholder="Tell people what they can expect..."
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                />
              </div>

              {/* Content Selection */}
              <div className="form-group">
                <label htmlFor="content" className="form-label">
                  Select Movie/Series *
                </label>
                <select
                  id="content"
                  value={`${formData.contentType}-${formData.contentId}`}
                  onChange={(e) => {
                    const [type, id] = e.target.value.split('-');
                    handleChange('contentType', type);
                    handleChange('contentId', parseInt(id));
                  }}
                  className={errors.contentId ? 'error' : ''}
                >
                  <option value="">Choose content...</option>
                  <optgroup label="Movies">
                    {movies.map((movie) => (
                      <option key={movie.id} value={`movie-${movie.id}`}>
                        {movie.title} ({movie.year})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Series">
                    {series.map((show) => (
                      <option key={show.id} value={`series-${show.id}`}>
                        {show.title} ({show.years})
                      </option>
                    ))}
                  </optgroup>
                </select>
                {errors.contentId && <span className="error-message">{errors.contentId}</span>}
              </div>

              {/* Date and Time */}
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="date" className="form-label">
                    Date *
                  </label>
                  <input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className={errors.date ? 'error' : ''}
                  />
                  {errors.date && <span className="error-message">{errors.date}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="time" className="form-label">
                    Time (IST) *
                  </label>
                  <input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleChange('time', e.target.value)}
                    className={errors.time ? 'error' : ''}
                  />
                  {errors.time && <span className="error-message">{errors.time}</span>}
                </div>
              </div>

              {/* Privacy Settings */}
              <div className="form-group">
                <label className="form-label">Privacy Setting</label>
                <div className="privacy-cards">
                  {[
                    { value: 'FRIENDS ONLY', icon: <Users className="icon-lg" />, label: 'Friends Only' },
                    { value: 'PUBLIC', icon: <Globe className="icon-lg" />, label: 'Public' },
                    { value: 'PRIVATE', icon: <Lock className="icon-lg" />, label: 'Private Group' }
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`privacy-card ${formData.privacy === option.value ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="privacy"
                        value={option.value}
                        checked={formData.privacy === option.value}
                        onChange={(e) => handleChange('privacy', e.target.value)}
                      />
                      <span className="privacy-icon">{option.icon}</span>
                      <span className="privacy-label">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Max Attendees */}
              <div className="form-group">
                <label htmlFor="maxAttendees" className="form-label">
                  Max Attendees (optional)
                </label>
                <input
                  id="maxAttendees"
                  type="number"
                  min="2"
                  max="100"
                  placeholder="Leave empty for unlimited"
                  value={formData.maxAttendees}
                  onChange={(e) => handleChange('maxAttendees', e.target.value)}
                />
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn-submit-party">
                <PartyPopper className="icon-sm" />
                Create Watch Party
              </button>
            </form>
          </div>

          {/* Preview Section */}
          <div className="party-preview-section">
            <PartyPreview formData={formData} />
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={handleSuccessClose}
        title="Watch Party Created"
      >
        <div style={{ padding: '20px 0', textAlign: 'center' }}>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            Your watch party has been created successfully!
          </p>
          <p style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
            Share the link with your friends to invite them.
          </p>
          <button className="btn-primary" onClick={handleSuccessClose}>
            View Party Details
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default CreateWatchParty;
