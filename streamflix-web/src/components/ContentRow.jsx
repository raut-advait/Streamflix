import ContentCard from './ContentCard';
import './ContentRow.css';

const ContentRow = ({ title, items, type }) => {
  return (
    <div className="content-row">
      <h2 className="content-row-title section-header">{title}</h2>

      <div className="content-row-scroll">
        <div className="content-row-items">
          {items.map((item) => (
            <ContentCard key={item.id} content={item} type={type} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContentRow;
