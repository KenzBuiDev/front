import React from 'react';
import './CarCard.css';

const CarCard = ({ car }) => {
  const {
    id,
    name,
    brand,
    type,
    price,
    image,
    features,
    rating,
    reviews,
    location,
    transmission,
    fuel,
    seats
  } = car;

  return (
    <div className="car-card">
      <div className="car-image">
        <img src={image} alt={name} />
        <div className="car-badge">
          <span className="car-type">{type}</span>
        </div>
      </div>
      
      <div className="car-info">
        <div className="car-header">
          <h3 className="car-name">{brand} {name}</h3>
          <div className="car-rating">
            <span className="stars">★★★★★</span>
            <span className="rating-text">{rating} ({reviews} đánh giá)</span>
          </div>
        </div>

        <div className="car-specs">
          <div className="spec-item">
            <span className="spec-icon">👥</span>
            <span>{seats} chỗ</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">⚙️</span>
            <span>{transmission}</span>
          </div>
          <div className="spec-item">
            <span className="spec-icon">⛽</span>
            <span>{fuel}</span>
          </div>
        </div>

        <div className="car-features">
          {features.map((feature, index) => (
            <span key={index} className="feature-tag">{feature}</span>
          ))}
        </div>

        <div className="car-location">
          <span className="location-icon">📍</span>
          <span>{location}</span>
        </div>

        <div className="car-footer">
          <div className="price">
            <span className="price-amount">{price.toLocaleString()}đ</span>
            <span className="price-unit">/ngày</span>
          </div>
          <button className="book-btn">Đặt xe</button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
