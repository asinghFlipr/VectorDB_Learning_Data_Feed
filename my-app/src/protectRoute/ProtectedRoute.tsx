import { useQuery } from "@apollo/client/react";
import { Navigate } from "react-router-dom";
import { ProtectedRouteDocument } from "../generated/graphql";
import { Loader, Center } from "@mantine/core";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { loading, error } = useQuery(ProtectedRouteDocument, {
    fetchPolicy: "network-only",
  });

  if (loading) {
    return (
      <Center h="100vh">
        <Loader />
      </Center>
    );
  }

  if (error) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;