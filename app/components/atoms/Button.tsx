import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'danger' | 'warning';
    className?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
    let baseStyle = "px-4 py-2 rounded-lg font-semibold transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed text-center";

    switch (variant) {
        case 'primary':
            baseStyle += " bg-blue-600 hover:bg-blue-700 text-white shadow-md";
            break;
        case 'secondary':
            baseStyle += " bg-gray-200 hover:bg-gray-300 text-gray-800";
            break;
        case 'danger':
            baseStyle += " bg-red-600 hover:bg-red-700 text-white shadow-md";
            break;
        case 'warning':
            baseStyle += " bg-yellow-500 hover:bg-yellow-600 text-gray-900 shadow-md";
            break;
    }

    return (
        <button className={`${baseStyle} ${className}`} {...props}>
            {children}
        </button>
    );
};