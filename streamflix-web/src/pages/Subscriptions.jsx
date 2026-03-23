import { useState } from 'react';
import { MonitorPlay, Plus, Star, Users } from 'lucide-react';
import PlanCard from '../components/PlanCard';
import './Subscriptions.css';

const Subscriptions = () => {
  const [currentPlan, setCurrentPlan] = useState('Premium');
  const [showFamilyMembers, setShowFamilyMembers] = useState(false);
  const [familyMembers, setFamilyMembers] = useState([
    { id: 1, name: 'Mom', email: 'mom@example.com' },
    { id: 2, name: 'Dad', email: 'dad@example.com' }
  ]);
  const [newMemberEmail, setNewMemberEmail] = useState('');

  const plans = [
    {
      name: 'Basic',
      price: 99,
      icon: <MonitorPlay className="icon-xl" />,
      popular: false,
      features: [
        'HD quality',
        '1 screen',
        'Ads supported',
        'Monthly cancellation'
      ]
    },
    {
      name: 'Premium',
      price: 149,
      icon: <Star className="icon-xl" />,
      popular: true,
      features: [
        'Full HD quality',
        '2 screens',
        'No ads',
        'Watch Parties (up to 10 members)',
        'Monthly cancellation'
      ]
    },
    {
      name: 'Family',
      price: 199,
      icon: <Users className="icon-xl" />,
      popular: false,
      features: [
        '4K Ultra HD',
        '4 screens',
        'No ads',
        'Watch Parties (up to 50 members)',
        'Family member management',
        'Monthly cancellation'
      ]
    }
  ];

  const handlePlanSelect = (plan) => {
    setCurrentPlan(plan.name);
    if (plan.name === 'Family') {
      setShowFamilyMembers(true);
    } else {
      setShowFamilyMembers(false);
    }
  };

  const handleAddMember = () => {
    if (newMemberEmail.trim() && familyMembers.length < 4) {
      setFamilyMembers([
        ...familyMembers,
        { id: Date.now(), name: newMemberEmail.split('@')[0], email: newMemberEmail }
      ]);
      setNewMemberEmail('');
    }
  };

  const handleRemoveMember = (id) => {
    setFamilyMembers(familyMembers.filter(m => m.id !== id));
  };

  return (
    <div className="subscriptions-page page-transition">
      <div className="subscriptions-container">
        <h1 className="subscriptions-title">Plans & Subscriptions</h1>

        {/* Current Plan Banner */}
        <div className="current-plan-banner">
          <div className="current-plan-info">
            <h3 className="current-plan-label">Current Plan</h3>
            <div className="current-plan-details">
              <span className="plan-name-badge">Student Plan</span>
              <span className="plan-price-text">₹79/month</span>
              <span className="plan-expiry mono">Expires: 30 March 2026</span>
            </div>
          </div>
          <div className="current-plan-note">
            <p>You're currently on a special student discount plan. Upgrade anytime to get more features!</p>
          </div>
        </div>

        {/* Plans Comparison */}
        <div className="plans-section">
          <h2 className="section-header">Choose Your Plan</h2>
          <div className="plans-grid">
            {plans.map((plan) => (
              <PlanCard
                key={plan.name}
                plan={plan}
                isCurrentPlan={currentPlan === plan.name}
                onSelect={handlePlanSelect}
              />
            ))}
          </div>
        </div>

        {/* Family Plan Member Management */}
        {showFamilyMembers && currentPlan === 'Family' && (
          <div className="family-section">
            <h2 className="section-header">Family Members</h2>
            <div className="family-members-container">
              <p className="family-hint">
                Add up to 4 family members to share your plan. Each member gets their own profile and recommendations.
              </p>

              <div className="family-members-list">
                {familyMembers.map((member) => (
                  <div key={member.id} className="family-member-item">
                    <div className="member-avatar">{member.name[0].toUpperCase()}</div>
                    <div className="member-info">
                      <span className="member-name">{member.name}</span>
                      <span className="member-email mono">{member.email}</span>
                    </div>
                    <button
                      className="btn-remove-member"
                      onClick={() => handleRemoveMember(member.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {familyMembers.length < 4 && (
                <div className="add-member-form">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={newMemberEmail}
                    onChange={(e) => setNewMemberEmail(e.target.value)}
                    className="add-member-input"
                  />
                  <button
                    className="btn-add-member"
                    onClick={handleAddMember}
                  >
                    <Plus className="icon-sm" />
                    Add Member
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Subscriptions;
