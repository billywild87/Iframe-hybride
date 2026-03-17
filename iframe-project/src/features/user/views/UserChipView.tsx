import { useEffect } from "react";
import { useAppSelector } from "../../../app/hooks";
import { selectCurrentUser } from "../userSelectors";

export default function UserChipView() {
  const user = useAppSelector(selectCurrentUser);

  useEffect(() => {
    document.body.style.background = "transparent";
    document.documentElement.style.background = "transparent";
    document.body.style.overflow = "hidden";
    document.body.style.margin = "0";
    document.body.style.float = "right";
  }, []);

  if (!user) return null;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "6px 12px 6px 6px",
        borderRadius: "10px",
        border: "1px solid #e8ece0",
        background: "#f5f6f1",
        cursor: "pointer",
        fontFamily: "'Inter', sans-serif",
        WebkitFontSmoothing: "antialiased",
      }}
    >
      <div
        style={{
          width: "30px",
          height: "30px",
          borderRadius: "8px",
          background: "rgba(144, 181, 9, 0.08)",
          border: "1px solid rgba(144, 181, 9, 0.18)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.65rem",
          fontWeight: 700,
          color: "#90B509",
          letterSpacing: "0.5px",
          flexShrink: 0,
        }}
      >
        {user.avatar}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
        <span
          style={{
            fontSize: "0.78rem",
            fontWeight: 600,
            color: "#0f1a04",
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          {user.name}
        </span>
        <span
          style={{
            fontSize: "0.68rem",
            color: "#b4bea4",
            fontWeight: 400,
            whiteSpace: "nowrap",
          }}
        >
          {user.role}
        </span>
      </div>
    </div>
  );
}
