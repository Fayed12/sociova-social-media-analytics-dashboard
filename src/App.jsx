// local
import useTheme from './hooks/useTheme';
import OfflinePage from './pages/offline-page/offlinePage';

// react
import { useEffect, useState } from 'react';

// router
import { Outlet } from 'react-router';


function App() {
  const { themeValue } = useTheme()

  const [isOnline, setIsOnline] = useState(navigator.onLine)

  // handle theme changes
  useEffect(() => {
    if (themeValue === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [themeValue])

  // handle online and offline status
  useEffect(() => {
    window.addEventListener("online", () => setIsOnline(true))
    window.addEventListener("offline", () => setIsOnline(false))

    return () => {
      window.removeEventListener("online", () => setIsOnline(true))
      window.removeEventListener("offline", () => setIsOnline(false))
    }
  }, [])

  return (
    <>
      {!isOnline ? <OfflinePage /> : <Outlet />}
    </>
  )
}

export default App
