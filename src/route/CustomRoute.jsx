// routes/CustomRoute.js

import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { publicRoutes, routes, routesWithSidebar } from "./Routes";
import NotFound from "../pages/not-found/NotFound";
// import ProtectedRoute from "./ProtectedRoute";

const CustomRoute = () => {
  return (
    <Routes>
      {/* Public Routes */}
      {publicRoutes.map((route, index) => (
        <Route
          key={index}
          path={route.path}
          caseSensitive={false}
          element={route.element}
        />
      ))}

      {/* Protected Routes */}
      {/* <Route element={<ProtectedRoute />}> */}
        {/* Sidebar routes (empty for now) */}
        {/* TODO: Header, fooder need to be define here */}
        {/* <Route element={<SidebarLayout />}> */}
          {routesWithSidebar.map((route, index) => (
            <Route
              key={index}
              path={route.path}
              caseSensitive={false}
              element={route.element}
            />
          ))}

      {/* Basic protected routes (home) */}
      {routes.map((route, index) => (
        <Route
          key={index}
          path={route.path}
          caseSensitive={false}
          element={route.element}
        />
      ))}

      {/* Not Found Route */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
};

export default CustomRoute;
