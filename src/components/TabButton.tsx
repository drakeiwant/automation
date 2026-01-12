import React from "react";

export function TabButton(props: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      className={props.active ? "tabBtn tabBtnActive" : "tabBtn"}
      onClick={props.onClick}
      type="button"
    >
      {props.children}
    </button>
  );
}
