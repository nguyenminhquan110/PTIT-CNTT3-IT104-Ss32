// components/ThemeSwitcher.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";

export default function ThemeSwitcher() {
  const darkMode = useSelector((state: any) => state.theme.darkMode);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };

  const styles = {
    backgroundColor: darkMode ? "#333" : "#fff",
    color: darkMode ? "#fff" : "#000",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column" as "column",
    alignItems: "center",
    justifyContent: "center",
    transition: "0.3s"
  };

  return (
    <div style={styles}>
      <h1>{darkMode ? "Chế độ tối" : "Chế độ sáng"}</h1>
      <label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={handleToggle}
        />
        Dark mode
      </label>
    </div>
  );
}
