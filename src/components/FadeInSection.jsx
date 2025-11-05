
import React, { useEffect, useState } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';

const FadeInSection = ({ children, delay = 0 }) => {
  const [setNode, entry] = useIntersectionObserver({ threshold: 0.1 });
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  const isVisible = entry?.isIntersecting;

  useEffect(() => {
    if (isVisible) {
      setHasBeenVisible(true);
    }
  }, [isVisible]);

  return (
    <div
      ref={setNode}
      className={`fade-in-section ${hasBeenVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default FadeInSection;
