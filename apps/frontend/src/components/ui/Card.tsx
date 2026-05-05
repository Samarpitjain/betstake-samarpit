import React from 'react';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'glass' | 'elevated';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  variant = 'default',
  hover = false,
  padding = 'md',
  className = '',
  onClick,
}: CardProps) {
  const base = 'rounded-card transition-all duration-200';
  const variantClass = {
    default: 'bg-surface-2',
    glass: 'glass shadow-glass',
    elevated: 'bg-surface-3',
  }[variant];

  const hoverClass = hover
    ? 'cursor-pointer hover:-translate-y-1 hover:shadow-card-hover'
    : '';

  return (
    <div
      className={`${base} ${variantClass} ${hoverClass} ${paddingMap[padding]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
