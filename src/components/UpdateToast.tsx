import { useEffect, useState } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

export function UpdateToast() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);
      const handleOnline = () => setIsOnline(true);
      const handleOffline = () => setIsOnline(false);
      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);
      return () => {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      };
    }
  }, []);

  if (!needRefresh || !isOnline) {
    return null;
  }

  const handleReload = () => {
    updateServiceWorker(true);
  };

  const handleClose = () => {
    setNeedRefresh(false);
  };

  return (
    <div
      className="update-toast"
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
    >
      <span className="update-toast-text">New version ready</span>
      <div className="update-toast-actions">
        <button
          className="update-toast-btn primary"
          onClick={handleReload}
          aria-label="Reload and apply new version"
        >
          Reload
        </button>
        <button
          className="update-toast-btn secondary"
          onClick={handleClose}
          aria-label="Ignore update for now"
        >
          Later
        </button>
      </div>
    </div>
  );
}
export default UpdateToast;
