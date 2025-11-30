import { Search } from "lucide-react";
import React from "react";

const Header = () => {
  return (
    <div className="header-container">
      <div className="header-logo">logo</div>
      <div className="header-navbar">
        <div className="">
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>products</li>
            <li>For You</li>
          </ul>
        </div>
      </div>
      <div className="header-action-buttons-section">
        <div className="header-action-button">
          <ul>
            <li>
              <span>
                <Search />
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
