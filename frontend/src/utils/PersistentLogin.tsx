import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Outlet } from "react-router-dom";
import useRefreshToken from "../hooks/useRefreshToken";
import axios from "axios";
import { TailSpin } from 'react-loader-spinner';



function PersistentLogin() {
  const [loading, setLoading] = useState<boolean>(true);
  const { auth } = useAuth();
  const refresh = useRefreshToken();

  useEffect(() => {
    let isActive = true;

    const verifyRefreshToken = async () => {
      try {
        await refresh();
      } catch (error) {
        if (axios.isAxiosError(error)) {
          console.error("Verify refresh token : ", error);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    if (!auth?.accessToken) {
      verifyRefreshToken();
    } else {
      setLoading(false);
    }

    return () => {
      isActive = false;
    };
  }, [auth?.accessToken, refresh]);

  return (
    loading ? (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-background text-foreground"
        role="status"
        aria-live="polite"
        aria-label="Loading"
      >
        <TailSpin
          visible={true}
          height="48"
          width="48"
          color="var(--primary)"
          ariaLabel="tail-spin-loading"
          radius="1"
        />
      </div>
    ) : (
      <Outlet />
    )
  )
}

export default PersistentLogin;