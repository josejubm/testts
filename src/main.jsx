
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import keycloak from "./utils/keycloak"; // asegúrate que este archivo exporta la instancia

keycloak.init({ onLoad: "login-required" }).then((authenticated) => {
  if (authenticated) {
    ReactDOM.createRoot(document.getElementById("root")).render(
      <React.StrictMode>
        <App keycloak={keycloak} />
      </React.StrictMode>
    );
  } else {
    console.error("Usuario no autenticado");
  }
}).catch(error => {
  console.error("Error durante la inicialización de Keycloak:", error);
});