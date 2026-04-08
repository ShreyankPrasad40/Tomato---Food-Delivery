import React, { useState, useEffect, useRef } from 'react';
import './BetterFood.css';
import { assets } from '../../assets/frontend_assets/assets';

const AnimatedNumber = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease out cubic function for smooth deceleration
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        window.requestAnimationFrame(animate);
      } else {
        setCount(end); 
      }
    };
    
    window.requestAnimationFrame(animate);
  }, [hasAnimated, end, duration]);

  // Format with en-IN locale to get Indian numbering system (3,00,000)
  const formattedCount = new Intl.NumberFormat('en-IN').format(count);
  return <span ref={ref}>{formattedCount}{suffix}</span>;
};

const BetterFood = () => {
  return (
    <div className="better-food-container">
      <div className="better-food-content">
        <h2 className="better-food-title">
          <span>Better food for</span>
          <br />
          <span>more people</span>
        </h2>
        <p className="better-food-subtitle">
          For over a decade, we've enabled our<br />
          customers to discover new tastes,<br />
          delivered right to their doorstep
        </p>

        {/* Floating food items (using new custom assets) */}
        <img src={assets.custom_burger} alt="Burger" className="floating-img img-1" />
        <img src={assets.custom_pizza} alt="Pizza" className="floating-img img-2" />
        <img src={assets.custom_dumplings} alt="Dumplings" className="floating-img img-3" />
        <img src={assets.custom_tomato} alt="Tomato" className="floating-img img-4" />
        <img src={assets.custom_leaf} alt="Leaf" className="floating-img img-5" />
        
        {/* Decorative lines (using new custom asset) */}
        <img src={assets.custom_line} alt="Decor Line" className="decorative-line line-1" />
        <img src={assets.custom_line} alt="Decor Line" className="decorative-line line-2" />

      </div>

      <div className="stats-container">
        <div className="stat-item">
          <div className="stat-text">
            <h3><AnimatedNumber end={300000} suffix="+" /></h3>
            <p>restaurants</p>
          </div>
          <img src={assets.parcel_icon} alt="restaurants" className="stat-icon" />
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-text">
            <h3><AnimatedNumber end={800} suffix="+" /></h3>
            <p>cities</p>
          </div>
          <div className="stat-icon-map">
             📍
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-text">
            <h3><AnimatedNumber end={3} suffix=" billion+" /></h3>
            <p>orders delivered</p>
          </div>
          <img src={assets.bag_icon} alt="orders" className="stat-icon" />
        </div>
      </div>
    </div>
  );
};

export default BetterFood;
