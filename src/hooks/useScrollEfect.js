import { useEffect, useState } from "react";

export const useScrollEffect = (data) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = document.querySelector(`.${data}`);
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [data]);

  return [visible];
};
