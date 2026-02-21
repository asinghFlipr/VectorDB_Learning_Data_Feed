import { Button } from "@mantine/core";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client/react";
import { notifications } from "@mantine/notifications";
import { LogoutDocument } from "../generated/graphql";

const LogoutButton = () => {
  const navigate = useNavigate();

  const [logoutMutation, { loading }] = useMutation(LogoutDocument, {
    errorPolicy: "all",
  });

  const handleLogout = async () => {
    const result = await logoutMutation();

    // Handle errors
    if (result.error) {
      notifications.show({
        title: "Logout Failed",
        message: result.error.message,
        color: "red",
      });
      return;
    }

    // Success: cookie cleared on backend
    notifications.show({
      title: "Logged out",
      message: "You have been logged out successfully",
      color: "green",
    });

    // 🔥 Redirect to login page
    navigate("/", { replace: true });
  };

  return (
    <Button
      color="red"
      onClick={handleLogout}
      loading={loading}
      variant="filled"
    >
      Logout
    </Button>
  );
};

export default LogoutButton;