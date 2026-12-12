import { useEffect, useState } from "react";
import { adminMe } from "../lib/api";
import { toast } from "react-toastify";
import "./AdminGuard.css";

function AdminGuard({ children, onNavigate }) {
  const [authState, setAuthState] = useState({
    checking: true,
    authenticated: false,
  });

  useEffect(() => {
    let ignore = false;
    adminMe()
      .then((res) => {
        if (!ignore) {
          if (res && res.authenticated && res.user && res.user.is_staff) {
            setAuthState({ checking: false, authenticated: true });
          } else {
            setAuthState({ checking: false, authenticated: false });
            toast.warn("Administrative session required. Please sign in.");
            if (onNavigate) onNavigate("/admin/login");
            else window.location.href = "/admin/login";
          }
        }
      })
      .catch(() => {
        if (!ignore) {
          setAuthState({ checking: false, authenticated: false });
          toast.warn("Please sign in to access the Admin Console.");
          if (onNavigate) onNavigate("/admin/login");
          else window.location.href = "/admin/login";
        }
      });

    return () => {
      ignore = true;
    };
  }, [onNavigate]);

  if (authState.checking) {
    return (
      <div className="admin-guard-screen">
        <div className="admin-guard-spinner" />
        <strong className="admin-guard-title">Poietik Admin Console</strong>
        <span className="admin-guard-sub">
          Verifying administrative credentials...
        </span>
      </div>
    );
  }

  if (!authState.authenticated) {
    return null;
  }

  return children;
}

export default AdminGuard;
