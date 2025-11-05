import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <h1>Mioto</h1>
                </div>

                <nav className="nav">
                    <ul className="nav-list">
                        <li><a href="#home">Trang chủ</a></li>
                        <li><a href="#find">Tìm xe</a></li>
                        <li><a href="#about">Về chúng tôi</a></li>
                        <li><a href="#contact">Liên hệ</a></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <button className="btn-login">Đăng nhập</button>
                    <button className="btn-register">Đăng ký</button>
                </div>
            </div>
        </header>
    );
};

export default Header;
