import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import FilterSidebar from './components/FilterSidebar';
import CarList from './components/CarList';
import './App.css';

// Mock data for cars
const mockCars = [
  {
    id: 1,
    name: "Vios",
    brand: "Toyota",
    type: "Sedan",
    price: 450000,
    image: "https://images.unsplash.com/photo-1549317336-206569e8475c?w=400",
    features: ["Bluetooth", "GPS", "Camera"],
    rating: 4.8,
    reviews: 156,
    location: "Quận 1, TP.HCM",
    transmission: "Số tự động",
    fuel: "Xăng",
    seats: 5
  },
  {
    id: 2,
    name: "CR-V",
    brand: "Honda",
    type: "SUV",
    price: 650000,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400",
    features: ["Bluetooth", "GPS", "Camera", "Cruise"],
    rating: 4.9,
    reviews: 203,
    location: "Quận 3, TP.HCM",
    transmission: "Số tự động",
    fuel: "Xăng",
    seats: 7
  },
  {
    id: 3,
    name: "Forte",
    brand: "Kia",
    type: "Sedan",
    price: 380000,
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=400",
    features: ["Bluetooth", "GPS"],
    rating: 4.6,
    reviews: 89,
    location: "Quận 7, TP.HCM",
    transmission: "Số sàn",
    fuel: "Xăng",
    seats: 5
  },
  {
    id: 4,
    name: "Accent",
    brand: "Hyundai",
    type: "Sedan",
    price: 420000,
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400",
    features: ["Bluetooth", "Camera", "ABS"],
    rating: 4.7,
    reviews: 134,
    location: "Quận 2, TP.HCM",
    transmission: "Số tự động",
    fuel: "Xăng",
    seats: 5
  },
  {
    id: 5,
    name: "CX-5",
    brand: "Mazda",
    type: "SUV",
    price: 720000,
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400",
    features: ["Bluetooth", "GPS", "Camera", "Cruise", "ABS"],
    rating: 4.9,
    reviews: 178,
    location: "Quận 1, TP.HCM",
    transmission: "Số tự động",
    fuel: "Xăng",
    seats: 7
  },
  {
    id: 6,
    name: "City",
    brand: "Honda",
    type: "Sedan",
    price: 480000,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",
    features: ["Bluetooth", "GPS", "Camera"],
    rating: 4.8,
    reviews: 167,
    location: "Quận 4, TP.HCM",
    transmission: "Số tự động",
    fuel: "Xăng",
    seats: 5
  }
];

function App() {
  const [cars, setCars] = useState(mockCars);
  const [filteredCars, setFilteredCars] = useState(mockCars);
  const [loading, setLoading] = useState(false);
  const [searchParams, setSearchParams] = useState({});

  const handleSearch = (searchData) => {
    setSearchParams(searchData);
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // In real app, this would filter based on search params
      setFilteredCars(cars);
    }, 1000);
  };

  const handleFilterChange = (filters) => {
    let filtered = [...cars];

    // Filter by price range
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 2000000) {
      filtered = filtered.filter(car =>
        car.price >= filters.priceRange[0] && car.price <= filters.priceRange[1]
      );
    }

    // Filter by car type
    if (filters.carType !== 'all') {
      filtered = filtered.filter(car =>
        car.type.toLowerCase() === filters.carType
      );
    }

    // Filter by transmission
    if (filters.transmission !== 'all') {
      const transmissionMap = {
        'manual': 'Số sàn',
        'automatic': 'Số tự động'
      };
      filtered = filtered.filter(car =>
        car.transmission === transmissionMap[filters.transmission]
      );
    }

    // Filter by fuel
    if (filters.fuel !== 'all') {
      const fuelMap = {
        'gasoline': 'Xăng',
        'diesel': 'Dầu',
        'hybrid': 'Hybrid',
        'electric': 'Điện'
      };
      filtered = filtered.filter(car =>
        car.fuel === fuelMap[filters.fuel]
      );
    }

    // Filter by seats
    if (filters.seats !== 'all') {
      filtered = filtered.filter(car =>
        car.seats === parseInt(filters.seats)
      );
    }

    // Filter by features
    if (filters.features.length > 0) {
      filtered = filtered.filter(car =>
        filters.features.every(feature => car.features.includes(feature))
      );
    }

    setFilteredCars(filtered);
  };

  return (
    <div className="app">
      <Header />
      <SearchForm onSearch={handleSearch} />

      <div className="main-content">
        <div className="content-wrapper">
          <div className="sidebar">
            <FilterSidebar onFilterChange={handleFilterChange} />
          </div>

          <div className="content">
            <CarList cars={filteredCars} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
