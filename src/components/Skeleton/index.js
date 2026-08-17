import React from 'react';
import './style.css';

export const Skeleton = ({ className = '', style = {} }) => (
  <div className={`skeleton ${className}`} style={style} />
);

export const SkeletonText = ({ lines = 1, className = '' }) => (
  <>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton key={i} className={`skeleton-text ${className}`} />
    ))}
  </>
);

export const SkeletonCard = ({ className = '' }) => (
  <div className={`project-card ${className}`}>
    <Skeleton className="project-media skeleton-rect" />
    <div className="project-summary">
      <Skeleton className="skeleton-text" style={{ width: '30%' }} />
      <Skeleton className="skeleton-title" />
      <SkeletonText lines={3} />
    </div>
  </div>
);
