import { Check } from 'lucide-react';
import './PlanCard.css';

const PlanCard = ({ plan, isCurrentPlan, onSelect }) => {
  const { name, price, features, icon, popular } = plan;

  return (
    <div className={`plan-card ${isCurrentPlan ? 'current-plan' : ''} ${popular ? 'popular' : ''}`}>
      {popular && <div className="popular-badge">POPULAR</div>}

      <div className="plan-header">
        <div className="plan-icon">{icon}</div>
        <h3 className="plan-name">{name}</h3>
        <div className="plan-price">
          <span className="price-amount">₹{price}</span>
          <span className="price-period">/month</span>
        </div>
      </div>

      <div className="plan-features">
        {features.map((feature, index) => (
          <div key={index} className="plan-feature">
            <Check className="feature-icon" />
            <span>{feature}</span>
          </div>
        ))}
      </div>

      <button
        className={`plan-select-btn ${isCurrentPlan ? 'current' : ''}`}
        onClick={() => onSelect(plan)}
        disabled={isCurrentPlan}
      >
        {isCurrentPlan ? 'Current Plan' : 'Select Plan'}
      </button>
    </div>
  );
};

export default PlanCard;
