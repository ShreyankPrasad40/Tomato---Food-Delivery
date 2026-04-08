import React from 'react';
import './ChefSelection.css';
import { assets } from '../../assets/frontend_assets/assets';

const ChefSelection = () => {
    return (
        <div className='chef-selection'>
            <div className="chef-container">
                <div className="chef-left">
                    <div className="chef-badge">Chef's Special</div>
                    <h2>Experience the Art of <br/> <span>Fine Dining</span> at Home</h2>
                    <p>Our head chefs prepare each meal with passion and precision, ensuring a restaurant-quality experience delivered straight to your table. From signature pastas to hand-crafted desserts, discover the flavor of excellence.</p>
                    <div className="chef-points">
                        <div className="point">
                            <i className="fa-solid fa-check"></i>
                            <span>Fresh Organic Ingredients</span>
                        </div>
                        <div className="point">
                            <i className="fa-solid fa-check"></i>
                            <span>Authentic World Cuisines</span>
                        </div>
                        <div className="point">
                            <i className="fa-solid fa-check"></i>
                            <span>Exclusive Seasonal Recipes</span>
                        </div>
                    </div>
                </div>
                <div className="chef-right">
                    <div className="chef-img-wrapper">
                        <img src={assets.food_28} alt="Main Dish" className="main-dish" />
                        <div className="floating-plate p1">
                            <img src={assets.food_12} alt="Dessert" />
                        </div>
                        <div className="floating-plate p2">
                            <img src={assets.food_5} alt="Appetizer" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChefSelection;
