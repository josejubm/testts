// src/routes/AppRoutes.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { Suspense } from "react";
import { routes } from "./routes.jsx";      // Tus rutas declaradas
import { AppLayout } from "../layout/AppLayout";  // Layout general
import PrivateRoute from "../components/privateRoute.jsx";

const AppRoutes = () => {
  const loginRoute = routes.find((r) => r.path === "/login");
  const otherRoutes = routes.filter((r) => r.path !== "/login");

  return (
    <BrowserRouter>
      <Suspense fallback={<div>Cargando...</div>}>

        <Routes>
          {/* Login fuera del layout */}
          {loginRoute && (
            <Route
              path={loginRoute.path}
              element={
                React.isValidElement(loginRoute.element)
                  ? loginRoute.element
                  : <div>Componente inválido</div>
              }
            />
          )}

          {/* Todo lo demás dentro del layout */}
          <Route path="/" element={<AppLayout />}>
            {otherRoutes.map((route, index) => (
              <Route
                key={index}
                path={route.path}
                element={
                  React.isValidElement(route.element)
                    ? route.element
                    : <div>Componente inválido</div>
                }
              />
            ))}
          </Route>
        </Routes>

      </Suspense>
    </BrowserRouter>
  );
};

export default AppRoutes;
