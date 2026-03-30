import React from "react";
import styles from "./Input.module.css";

function Input({ label, type = "text", value, onChange, placeholder, error, name }) {
  return (
    <div className={styles.inputGroup}>
      {label && <label className={styles.label}>{label}</label>}

      <input
        type={type}
        name={name}  // <-- THIS LINE IS ESSENTIAL
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${styles.input} ${error ? styles.errorInput : ""}`}
      />

      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}

export default Input