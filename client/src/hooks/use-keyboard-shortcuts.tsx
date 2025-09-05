import { useEffect } from "react";
import { useLocation } from "wouter";

export function useKeyboardShortcuts() {
  const [location, navigate] = useLocation();

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // Home page shortcuts
      if (location === "/") {
        switch (event.key) {
          case "1":
            navigate("/recurring-donation");
            break;
          case "2":
            navigate("/seva-booking");
            break;
          case "3":
            navigate("/material-donation");
            break;
          case "4":
            navigate("/custom-donation");
            break;
        }
      }
      
      // Global shortcuts
      if (event.key === "Escape") {
        navigate("/");
      }
      
      // Form submit shortcut
      if (event.key === "Enter" && event.target instanceof HTMLInputElement && event.target.form) {
        const form = event.target.form;
        if (event.target.tagName !== "TEXTAREA" && !event.shiftKey) {
          event.preventDefault();
          const submitButton = form.querySelector('button[type="submit"]') as HTMLButtonElement;
          if (submitButton) {
            submitButton.click();
          }
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [location, navigate]);
}
