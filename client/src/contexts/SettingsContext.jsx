import { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("app-settings");
    return saved
      ? JSON.parse(saved)
      : {
          darkMode: true,
          glassmorphism: true,
          usageAlerts: true,
          weeklyReports: true,
          name: "Pratham",
          email: "pratham@example.com",
        };
  });

  useEffect(() => {
    localStorage.setItem("app-settings", JSON.stringify(settings));

    if (settings.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    if (settings.glassmorphism) {
      document.body.classList.add("glassmorphism-enabled");
    } else {
      document.body.classList.remove("glassmorphism-enabled");
    }
  }, [settings]);

  const updateSettings = (newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSettings = () => useContext(SettingsContext);
