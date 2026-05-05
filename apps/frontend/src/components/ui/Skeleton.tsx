import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  rounded?: 'sm' | 'md' | 'lg' | 'full';
}

export function Skeleton({ className = '', width, height, rounded = 'md' }: SkeletonProps) {
  const roundedMap = {
    sm: 'rounded',
    md: 'rounded-card',
    lg: 'rounded-2xl',
    full: 'rounded-full',
  };

  return (
    <div
      className={`skeleton ${roundedMap[rounded]} ${className}`}
      style={{ width, height }}
    />
  );
}

export function GameCardSkeleton() {
  return (
    <div className="rounded-card overflow-hidden bg-surface-2">
      <Skeleton height="140px" rounded="sm" className="w-full" />
      <div className="p-4 space-y-3">
        <Skeleton height="16px" width="70%" rounded="sm" />
        <Skeleton height="12px" width="40%" rounded="sm" />
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="card space-y-3">
      <Skeleton height="14px" width="50%" rounded="sm" />
      <Skeleton height="28px" width="70%" rounded="sm" />
    </div>
  );
}
