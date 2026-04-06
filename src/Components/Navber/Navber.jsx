import React from 'react';
import Logo from "../../assets/logo.png"
import Coin from "../../assets/dollar-1.png"
const Navber = ({coin}) => {
    return (
      <div className="flex justify-between items-center p-2">
        <div>
          <img src={Logo} alt="" />
        </div>
        <ul className="flex gap-15 items-center">
          <li>
            <a className="text-gray-600" href="">
              Home
            </a>
          </li>
          <li>
            <a className="text-gray-600" href="">
              Fixture
            </a>
          </li>
          <li>
            <a className="text-gray-600" href="">
              Teams
            </a>
          </li>
          <li>
            <a className="text-gray-600" href="">
              Schedules
            </a>
          </li>

          <li>
            <button className="btn rounded-xl font-bold">
              {coin}  Coin  <img src={Coin} alt="" />
            </button>
          </li>
        </ul>
      </div>
    );
};

export default Navber;