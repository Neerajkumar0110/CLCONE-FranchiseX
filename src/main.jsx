import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./store";
import "./styles/tailwind.css";
import "./styles/enhancements.css";

// Show a clear red alert when native form validation blocks submission.
if (typeof document !== "undefined") {
  document.addEventListener(
    "invalid",
    (event) => {
      const form = event.target?.form;
      if (!form) return;
      let alert = form.querySelector("[data-validation-alert]");
      if (!alert) {
        alert = document.createElement("div");
        alert.dataset.validationAlert = "true";
        alert.className = "form-validation-alert";
        alert.setAttribute("role", "alert");
        alert.setAttribute("aria-live", "assertive");
        alert.textContent =
          "Please correct the highlighted fields before continuing.";
        form.prepend(alert);
      }
      form.classList.add("has-validation-error");
    },
    true,
  );

  document.addEventListener(
    "input",
    (event) => {
      const form = event.target?.form;
      if (!form || !form.querySelector("[data-validation-alert]")) return;
      if (form.checkValidity()) {
        form.querySelector("[data-validation-alert]")?.remove();
        form.classList.remove("has-validation-error");
      }
    },
    true,
  );

  document.addEventListener(
    "change",
    (event) => {
      const form = event.target?.form;
      if (!form || !form.querySelector("[data-validation-alert]")) return;
      if (form.checkValidity()) {
        form.querySelector("[data-validation-alert]")?.remove();
        form.classList.remove("has-validation-error");
      }
    },
    true,
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
);
