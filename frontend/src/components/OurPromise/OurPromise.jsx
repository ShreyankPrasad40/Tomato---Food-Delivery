import React from 'react';
import './OurPromise.css';

const OurPromise = () => {
    const promises = [
        {
            icon: "fa-solid fa-utensils",
            title: "Quality Food",
            desc: "We prioritize freshness and quality in every dish we deliver."
        },
        {
            icon: "fa-solid fa-bolt",
            title: "Super Fast Delivery",
            desc: "Hot and fresh food delivered to your doorstep in record time."
        },
        {
            icon: "fa-solid fa-leaf",
            title: "Pure & Healthy",
            desc: "Nutritious options prepared with the finest natural ingredients."
        },
        {
            icon: "fa-solid fa-shield-halved",
            title: "Safe & Hygienic",
            desc: "Strict hygiene standards maintained from kitchen to delivery."
        }
    ];

    return (
        <div className='our-promise'>
            <div className="promise-header">
                <h2>Our Promise to You</h2>
                <p>Delivering excellence in every bite</p>
            </div>
            <div className="promise-container">
                {promises.map((item, index) => (
                    <div key={index} className="promise-card">
                        <div className="icon-wrapper">
                            <i className={item.icon}></i>
                        </div>
                        <h3>{item.title}</h3>
                        <p>{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OurPromise;
