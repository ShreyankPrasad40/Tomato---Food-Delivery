import React, { useState } from 'react'
import './Menu.css'
import { menu_list } from '../../assets/frontend_assets/assets'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'

const Menu = () => {
    const [category, setCategory] = useState("All");
    const [search, setSearch] = useState("");

    return (
        <div className='menu-page'>
            <div className="menu-container">
                <div className="menu-sidebar">
                    <h2>Categories</h2>
                    <div className="menu-sidebar-list">
                        <div 
                            onClick={() => setCategory("All")} 
                            className={`menu-sidebar-item ${category === "All" ? "active" : ""}`}
                        >
                            <p>All</p>
                        </div>
                        {menu_list.map((item, index) => {
                            return (
                                <div 
                                    onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} 
                                    key={index} 
                                    className={`menu-sidebar-item ${category === item.menu_name ? "active" : ""}`}
                                >
                                    <img src={item.menu_image} alt="" />
                                    <p>{item.menu_name}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className="menu-content">
                    <div className="menu-search-bar">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input 
                            type="text" 
                            placeholder="Search your favorite food..." 
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                if (e.target.value.trim() !== "") {
                                    setCategory("All");
                                }
                            }}
                        />
                        {search && <i className="fa-solid fa-xmark clear-search" onClick={() => setSearch("")}></i>}
                    </div>
                    <FoodDisplay category={category} search={search} />
                </div>
            </div>
        </div>
    )
}

export default Menu
