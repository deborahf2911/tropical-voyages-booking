import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";

import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";

import "./index.css";

import App from "./App";
import theme from "./theme/theme";

import { BookingProvider } from "./context/BookingContext";
import { AuthProvider } from "./context/AuthContext";

if (import.meta.env.DEV) {
  document.addEventListener(
    "keydown",
    (event) => {
      console.log("[DOM keydown]", {
        key: event.key,
        target: (event.target as HTMLElement)?.tagName,
        defaultPrevented: event.defaultPrevented,
      });
    },
    true
  );

  document.addEventListener(
    "beforeinput",
    (event) => {
      console.log("[DOM beforeinput]", {
        data: (event as InputEvent).data,
        target: (event.target as HTMLElement)?.tagName,
        defaultPrevented: event.defaultPrevented,
      });
    },
    true
  );

  document.addEventListener(
    "input",
    (event) => {
      const target = event.target as HTMLInputElement;
      console.log("[DOM input]", {
        type: target.type,
        value: target.value,
      });
    },
    true
  );

  document.addEventListener(
    "keydown",
    (event) => {
      const target = event.target as HTMLElement;

      if (["INPUT", "TEXTAREA"].includes(target?.tagName)) {
        queueMicrotask(() => {
          console.log("[Keyboard event after dispatch]", {
            key: event.key,
            target: target.tagName,
            defaultPrevented: event.defaultPrevented,
            activeElement: document.activeElement?.tagName,
          });
        });
      }
    },
    false
  );

  document.addEventListener(
    "beforeinput",
    (event) => {
      const target = event.target as HTMLElement;

      if (["INPUT", "TEXTAREA"].includes(target?.tagName)) {
        queueMicrotask(() => {
          console.log("[Beforeinput after dispatch]", {
            data: (event as InputEvent).data,
            defaultPrevented: event.defaultPrevented,
          });
        });
      }
    },
    false
  );

  document.addEventListener(
    "pointerdown",
    (event) => {
      const elements = document.elementsFromPoint(
        event.clientX,
        event.clientY
      );

      console.log(
        "[Click stack]",
        elements.slice(0, 6).map((element) => ({
          tag: element.tagName,
          id: element.id,
          className:
            typeof element.className === "string"
              ? element.className
              : "",
          pointerEvents: getComputedStyle(element).pointerEvents,
          position: getComputedStyle(element).position,
          zIndex: getComputedStyle(element).zIndex,
        }))
      );
    },
    true
  );
}

createRoot(document.getElementById("root")!).render(
  <ThemeProvider theme={theme}>
    <AuthProvider>
      <BookingProvider>
        <App />
      </BookingProvider>
    </AuthProvider>
  </ThemeProvider>
);