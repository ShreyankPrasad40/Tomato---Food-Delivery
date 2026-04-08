import React, { useContext } from 'react';
import './HealthySelection.css';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const HealthySelection = () => {
    const { food_list } = useContext(StoreContext);

    // Pick top salads/healthy items
    const healthyItems = food_list.filter(item => item.category === "Salad").slice(0, 4);

    return (
        <div className='healthy-selection'>
            <div className="healthy-header">
                <div className="healthy-title-group">
                    <h2>Healthy Choices</h2>
                    <p>Fuel your body with our nutritious and fresh selections</p>
                </div>
                <button className="view-all-btn">View All Salads</button>
            </div>
            <div className="healthy-grid">
                {healthyItems.map((item, index) => (
                    <FoodItem 
                        key={index}
                        id={item._id}
                        name={item.name}
                        description={item.description}
                        price={item.price}
                        image={item.image}
                    />
                ))}
            </div>
        </div>
    );
};

export default HealthySelection;
