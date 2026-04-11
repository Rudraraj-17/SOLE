import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../../styles/nav.css";

function Nav({ active, onChange }) {
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const itemsRef = useRef({});

  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    const target = itemsRef.current[active];

    if (!nav || !indicator || !target) return;

    const navRect = nav.getBoundingClientRect();
    const itemRect = target.getBoundingClientRect();

    const x = itemRect.left - navRect.left;
    const width = itemRect.width;

    gsap.to(indicator, {
      x,
      width,
      duration: 0.65,
      ease: "elastic.out(0.8, 0.7)"
    });
  }, [active]);

  return (
    <>
      <div className="nav-wrap">
        <div className="nav-blur"></div>

        <div className="nav" ref={navRef}>
          <div className="nav-indicator" ref={indicatorRef}></div>

          {["Home", "Shop", "Cart", "Checkout", "Orders", "Profile"].map(label => (
            <span
              key={label}
              ref={el => (itemsRef.current[label] = el)}
              className={`nav-item ${active === label ? "active" : ""}`}
              onClick={() => onChange(label)}
              onMouseEnter={e =>
                gsap.to(e.currentTarget, {
                  y: -2,
                  duration: 0.3,
                  ease: "power2.out"
                })
              }
              onMouseLeave={e =>
                gsap.to(e.currentTarget, {
                  y: 0,
                  duration: 0.25,
                  ease: "power2.out"
                })
              }
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div
        className="profile-fab"
        onClick={() => onChange("Profile")}
      >
        
      </div>
    </>
  );
}

export default Nav;