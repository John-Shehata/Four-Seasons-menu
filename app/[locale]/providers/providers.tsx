"use client";

import { MotionConfig } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "@/app/store";

interface ProvidersProps {
  children: ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const [store] = useState(makeStore);

  return (
    <Provider store={store}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Provider>
  );
}
