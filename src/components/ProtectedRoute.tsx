
import { useRBAC } from "../hooks/useRBAC";
const ProtectedComponent = () => {
  const { hasPermission } = useRBAC();
  if (!hasPermission("edit_posts")) {
    return <p>Access Denied</p>;
  }
  return <div>Welcome, you have access to edit posts!</div>;
};

export default ProtectedComponent;
