import React from 'react';

export const PriceDisplay: React.FC<{ price: number; className?: string }> = ({ price, className = '' }) => {
    return (
        <span className={`font-bold ${className}`}>
      ${price.toFixed(2)}
    </span>
    );
};