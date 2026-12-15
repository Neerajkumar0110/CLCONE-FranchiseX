// Profile picture, kept in this browser per account (the API has no picture field yet).
import { useCallback, useEffect, useState } from "react";

const EVENT = "crm-avatar-changed";
const keyOf = (user) => `crm_avatar_${user?.id || user?._id || user?.email || "me"}`;
const read = (user) => {
  try {
    return localStorage.getItem(keyOf(user)) || "";
  } catch {
    return "";
  }
};

export function initialsOf(user) {
  const name = user?.fullName || user?.email || "";
  return (
    name
      .split(/[\s@.]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || "?"
  );
}

// Crop to a centred square and shrink so it fits comfortably in storage.
function toSquareDataUrl(file, size = 256) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(img.width, img.height);
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      c.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file is not a readable image."));
    };
    img.src = url;
  });
}

export function useAvatar(user) {
  const [src, setSrc] = useState(() => read(user));
  useEffect(() => {
    setSrc(read(user));
    const sync = () => setSrc(read(user));
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, [user]);

  const change = useCallback(
    async (file) => {
      const data = await toSquareDataUrl(file);
      try {
        localStorage.setItem(keyOf(user), data);
      } catch {
        throw new Error("Could not store the picture in this browser.");
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [user],
  );
  const remove = useCallback(() => {
    try {
      localStorage.removeItem(keyOf(user));
    } catch {
      // storage blocked
    }
    window.dispatchEvent(new Event(EVENT));
  }, [user]);

  return { src, change, remove };
}
