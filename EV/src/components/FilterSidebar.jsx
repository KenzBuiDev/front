import React, { useState } from 'react';
import './FilterSidebar.css';

const FilterSidebar = ({ onFilterChange }) => {
    const [filters, setFilters] = useState({
        priceRange: [0, 2000000],
        carType: 'all',
        transmission: 'all',
        fuel: 'all',
        seats: 'all',
        features: []
    });

    const handleFilterChange = (filterType, value) => {
        const newFilters = { ...filters, [filterType]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleFeatureToggle = (feature) => {
        const newFeatures = filters.features.includes(feature)
            ? filters.features.filter(f => f !== feature)
            : [...filters.features, feature];

        handleFilterChange('features', newFeatures);
    };

    const handlePriceRangeChange = (index, value) => {
        const newPriceRange = [...filters.priceRange];
        newPriceRange[index] = parseInt(value);
        handleFilterChange('priceRange', newPriceRange);
    };

    return (
        <div className="filter-sidebar">
            <h3>Bộ lọc</h3>

            <div className="filter-section">
                <h4>Khoảng giá (VNĐ/ngày)</h4>
                <div className="price-range">
                    <input
                        type="number"
                        value={filters.priceRange[0]}
                        onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                        placeholder="Từ"
                    />
                    <span>-</span>
                    <input
                        type="number"
                        value={filters.priceRange[1]}
                        onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                        placeholder="Đến"
                    />
                </div>
            </div>

            <div className="filter-section">
                <h4>Loại xe</h4>
                <div className="filter-options">
                    {['all', 'sedan', 'suv', 'hatchback', 'coupe'].map(type => (
                        <label key={type} className="filter-option">
                            <input
                                type="radio"
                                name="carType"
                                value={type}
                                checked={filters.carType === type}
                                onChange={(e) => handleFilterChange('carType', e.target.value)}
                            />
                            <span>{type === 'all' ? 'Tất cả' : type.charAt(0).toUpperCase() + type.slice(1)}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-section">
                <h4>Hộp số</h4>
                <div className="filter-options">
                    {['all', 'manual', 'automatic'].map(type => (
                        <label key={type} className="filter-option">
                            <input
                                type="radio"
                                name="transmission"
                                value={type}
                                checked={filters.transmission === type}
                                onChange={(e) => handleFilterChange('transmission', e.target.value)}
                            />
                            <span>{type === 'all' ? 'Tất cả' : type === 'manual' ? 'Số sàn' : 'Số tự động'}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-section">
                <h4>Nhiên liệu</h4>
                <div className="filter-options">
                    {['all', 'gasoline', 'diesel', 'hybrid', 'electric'].map(type => (
                        <label key={type} className="filter-option">
                            <input
                                type="radio"
                                name="fuel"
                                value={type}
                                checked={filters.fuel === type}
                                onChange={(e) => handleFilterChange('fuel', e.target.value)}
                            />
                            <span>
                                {type === 'all' ? 'Tất cả' :
                                    type === 'gasoline' ? 'Xăng' :
                                        type === 'diesel' ? 'Dầu' :
                                            type === 'hybrid' ? 'Hybrid' : 'Điện'}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-section">
                <h4>Số chỗ ngồi</h4>
                <div className="filter-options">
                    {['all', '4', '5', '7', '9'].map(seat => (
                        <label key={seat} className="filter-option">
                            <input
                                type="radio"
                                name="seats"
                                value={seat}
                                checked={filters.seats === seat}
                                onChange={(e) => handleFilterChange('seats', e.target.value)}
                            />
                            <span>{seat === 'all' ? 'Tất cả' : `${seat} chỗ`}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="filter-section">
                <h4>Tính năng</h4>
                <div className="filter-options">
                    {['bluetooth', 'gps', 'camera', 'airbag', 'abs', 'cruise'].map(feature => (
                        <label key={feature} className="filter-option checkbox">
                            <input
                                type="checkbox"
                                checked={filters.features.includes(feature)}
                                onChange={() => handleFeatureToggle(feature)}
                            />
                            <span>
                                {feature === 'bluetooth' ? 'Bluetooth' :
                                    feature === 'gps' ? 'GPS' :
                                        feature === 'camera' ? 'Camera lùi' :
                                            feature === 'airbag' ? 'Túi khí' :
                                                feature === 'abs' ? 'ABS' : 'Cruise Control'}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <button
                className="clear-filters-btn"
                onClick={() => {
                    const defaultFilters = {
                        priceRange: [0, 2000000],
                        carType: 'all',
                        transmission: 'all',
                        fuel: 'all',
                        seats: 'all',
                        features: []
                    };
                    setFilters(defaultFilters);
                    onFilterChange(defaultFilters);
                }}
            >
                Xóa bộ lọc
            </button>
        </div>
    );
};

export default FilterSidebar;
