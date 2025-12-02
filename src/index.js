import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

document.addEventListener("click", (event) => {
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImage");
  const close = document.querySelector(".close-modal");

  if (event.target.classList.contains("clickable-image")) {
    modal.style.display = "block";
    modalImg.src = event.target.src;
  }

  if (event.target === modal || event.target === close) {
    modal.style.display = "none";
  }
});

