import React, { useContext, useState, useEffect } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = ({ category, search }) => {
  const { food_list } = useContext(StoreContext);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400); // Small delay to show loader
    return () => clearTimeout(timer);
  }, [category, search]);

  const filteredList = food_list.filter(item => {
    // If search is active, show matches across all categories
    const matchesCategory = search || category === "All" || category === item.category;
    const matchesSearch = !search || item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="food-display" id="food-display">
      <h2>{category === "All" ? (search ? `Search results for "${search}"` : "Top dishes near you") : `${category}`}</h2>
      {loading ? (
        <div className="food-display-loader">
          <div className="inner-loader"></div>
        </div>
      ) : (
        <div className="food-display-list">
          {filteredList.length > 0 ? (
            filteredList.map((item, index) => (
              <FoodItem
                key={index}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            ))
          ) : (
            <div className="no-results" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '50px', color: '#676767' }}>
              <i className="fa-solid fa-utensils" style={{ fontSize: '40px', marginBottom: '15px', color: '#ddd' }}></i>
              <p style={{ fontSize: '18px' }}>No dishes match your search.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FoodDisplay;
