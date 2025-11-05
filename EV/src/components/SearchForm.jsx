import React, { useState } from 'react';
import './SearchForm.css';

const SearchForm = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    location: '',
    startDate: '',
    endDate: '',
    carType: 'all'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchData);
  };

  return (
    <div className="search-form-container">
      <div className="search-form-wrapper">
        <h2>Tìm xe tự lái phù hợp với bạn</h2>
        <form className="search-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Địa điểm nhận xe</label>
            <input
              type="text"
              name="location"
              value={searchData.location}
              onChange={handleInputChange}
              placeholder="Nhập địa điểm nhận xe"
              required
            />
          </div>

          <div className="form-group">
            <label>Ngày nhận xe</label>
            <input
              type="date"
              name="startDate"
              value={searchData.startDate}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Ngày trả xe</label>
            <input
              type="date"
              name="endDate"
              value={searchData.endDate}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Loại xe</label>
            <select
              name="carType"
              value={searchData.carType}
              onChange={handleInputChange}
            >
              <option value="all">Tất cả loại xe</option>
              <option value="sedan">Sedan</option>
              <option value="suv">SUV</option>
              <option value="hatchback">Hatchback</option>
              <option value="coupe">Coupe</option>
            </select>
          </div>

          <button type="submit" className="search-btn">
            Tìm xe
          </button>
        </form>
      </div>
    </div>
  );
};

export default SearchForm;
