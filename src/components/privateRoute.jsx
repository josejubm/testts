import { Navigate } from "react-router-dom";
import keycloak from "../utils/keycloak";

const PrivateRoute = ({ children }) => {
    if (!keycloak.authenticated) {
  console.warn("Usuario no autenticado");
  return <Navigate to="/login" />;
}
}

export default PrivateRoute;