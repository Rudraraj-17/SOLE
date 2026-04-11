import { useEffect, useRef } from "react";
import gsap from "gsap";
import "../../styles/adminNav.css";

function AdminNav({ page, setPage }) {
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const itemsRef = useRef({});

  const tabs = ["dashboard", "products", "add", "orders", "users"];

  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    const target = itemsRef.current[page];

    if (!nav || !indicator || !target) return;

    const navRect = nav.getBoundingClientRect();
    const itemRect = target.getBoundingClientRect();

    const x = itemRect.left - navRect.left;
    const width = itemRect.width;

    gsap.to(indicator, {
      x,
      width,
      duration: 0.6,
      ease: "elastic.out(0.8,0.7)"
    });
  }, [page]);

  return (
    <div className="nav-wrap">
      <div className="nav-blur"></div>

      <div className="nav" ref={navRef}>
        <div className="nav-indicator" ref={indicatorRef}></div>

        {tabs.map(label => (
          <span
            key={label}
            ref={el => (itemsRef.current[label] = el)}
            className={`nav-item ${page === label ? "active" : ""}`}
            onClick={() => setPage(label)}
            onMouseEnter={e =>
              gsap.to(e.currentTarget, {
                y: -2,
                duration: 0.25
              })
            }
            onMouseLeave={e =>
              gsap.to(e.currentTarget, {
                y: 0,
                duration: 0.25
              })
            }
            style={{ textTransform: "capitalize" }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default AdminNav;