import React, { useContext } from 'react'
import './TrendingGallery.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const TrendingGallery = () => {
    const { food_list } = useContext(StoreContext);

    // Filter products marked as most selling/trending, fallback to first 4 items if none
    let trendingProducts = food_list.filter(item => item.is_most_selling);
    if (trendingProducts.length === 0) {
        trendingProducts = food_list.slice(0, 4);
    }

    if (trendingProducts.length === 0) {
        return null;
    }

    return (
        <div className='trending-gallery' id='trending-gallery'>
            <div className="trending-header">
                <h2>Our most selling products</h2>
                <p>Top-rated by our customers. Handpicked for your satisfaction!</p>
            </div>
            <div className="trending-list">
                {[...trendingProducts, ...trendingProducts].map((item, index) => {
                    return (
                        <FoodItem
                            key={index}
                            id={item._id}
                            name={item.name}
                            description={item.description}
                            price={item.price}
                            image={item.image}
                            hideControls={true}
                            hidePrice={true}
                        />
                    );
                })}
            </div>
        </div>
    )
}

export default TrendingGallery
