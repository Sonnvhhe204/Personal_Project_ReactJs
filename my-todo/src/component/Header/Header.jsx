import React from 'react';
import './Header.css'; // <--- Nhớ import CSS nhé

const Header = () => {
  return (
    <header className="header-wrapper">
      <div className="logo-text">My ToDo App</div>
      <nav>
        <ul className="menu">
          <li className="menu-item">
            <a href="#">Trang chủ</a>
          </li>
          <li className="menu-item">
            <a href="#">Sản phẩm</a>
          </li>
          <li className="menu-item">
            <a href="#">Liên hệ</a>
          </li>
        </ul>
      </nav>

    </header>
  );
};

export default Header;