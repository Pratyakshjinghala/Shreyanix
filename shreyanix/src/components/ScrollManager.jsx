import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = hash.replace("#", "");

    let attempts = 0;

    const scrollToTarget = () => {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else if (attempts < 20) {
        attempts += 1;
        setTimeout(scrollToTarget, 150);
      }
    };

    scrollToTarget();
  }, [pathname, hash]);

  return null;
};

export default ScrollManager;
