"use client";
import { useState, useEffect, useCallback } from "react";
import { Events } from "@/lib/track";

export function useNotification() {
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      setSupported(true);
      setPermission(Notification.permission);
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (!supported) return false;
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result === "granted" && "serviceWorker" in navigator) {
      const registration = await navigator.serviceWorker.ready;
      registration.active?.postMessage({ type: "SCHEDULE_NOTIFICATION" });
      Events.notificationEnabled();
    }
    return result === "granted";
  }, [supported]);

  return { permission, supported, requestPermission };
}
