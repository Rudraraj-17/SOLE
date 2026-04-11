export default function ProfileButton({ onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        position: "fixed",
        right: "28px",
        bottom: "28px",
        width: "64px",
        height: "64px",
        borderRadius: "50%",
        background: "rgba(255,255,255,0.9)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        color: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: "26px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
        transition: "all .25s ease",
        zIndex: 1000
      }}
      onMouseEnter={(e)=>{
        e.currentTarget.style.transform = "scale(1.08)"
      }}
      onMouseLeave={(e)=>{
        e.currentTarget.style.transform = "scale(1)"
      }}
    >
      👤
    </div>
  );
}
