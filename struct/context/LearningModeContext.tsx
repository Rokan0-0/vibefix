"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type LearningMode = "director" | "engineer";

interface LearningModeContextType {
  mode: LearningMode;
  toggleMode: () => void;
  setMode: (mode: LearningMode) => void;
}

const LearningModeContext = createContext<LearningModeContextType | undefined>(
  undefined
);

export const LearningModeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setModeState] = useState<LearningMode>("director");

  useEffect(() => {
    // Persist preference
    const savedMode = localStorage.getItem("vibe_mode") as LearningMode;
    if (savedMode) {
      setModeState(savedMode);
    }
  }, []);

  const setMode = (newMode: LearningMode) => {
    setModeState(newMode);
    localStorage.setItem("vibe_mode", newMode);

    // Haptic feedback if available (Mobile PWA feature)
    if (typeof navigator !== "undefined" && navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const toggleMode = () => {
    setMode(mode === "director" ? "engineer" : "director");
  };

  return (
    <LearningModeContext.Provider value={{ mode, toggleMode, setMode }}>
      {children}
    </LearningModeContext.Provider>
  );
};

export const useLearningMode = () => {
  const context = useContext(LearningModeContext);
  if (context === undefined) {
    throw new Error(
      "useLearningMode must be used within a LearningModeProvider"
    );
  }
  return context;
};
