import React from 'react';
import CarCard from './CarCard';
import './CarList.css';

const CarList = ({ cars, loading }) => {
  if (loading) {
    return (
      <div className="car-list-loading">
        <div className="loading-spinner"></div>
        <p>Đang tìm kiếm xe phù hợp...</p>
      </div>
    );
  }

  if (!cars || cars.length === 0) {
    return (
      <div className="car-list-empty">
        <div className="empty-icon">🚗</div>
        <h3>Không tìm thấy xe phù hợp</h3>
        <p>Hãy thử thay đổi bộ lọc hoặc địa điểm tìm kiếm</p>
      </div>
    );
  }

  return (
    <div className="car-list">
      <div className="car-list-header">
        <h2>Tìm thấy {cars.length} xe phù hợp</h2>
        <div className="sort-options">
          <select className="sort-select">
            <option value="price-low">Giá thấp đến cao</option>
            <option value="price-high">Giá cao đến thấp</option>
            <option value="rating">Đánh giá cao nhất</option>
            <option value="newest">Mới nhất</option>
          </select>
        </div>
      </div>
      
      <div className="car-grid">
        {cars.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
};

export default CarList;
