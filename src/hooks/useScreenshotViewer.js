import { useEffect, useRef } from "react";

export function useScreenshotViewer({ index, count, onChange }) {
  const dialogRef = useRef(null);
  const touchX = useRef(0);
  const isOpen = index !== null;

  useEffect(() => {
    if (isOpen) dialogRef.current.showModal();
  }, [isOpen]);

  const close = () => dialogRef.current.close();
  const move = (step) => onChange((index + step + count) % count);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  };
  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const moved = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(moved) > 40) move(moved < 0 ? 1 : -1);
  };
  const onClick = (e) => {
    if (!e.target.closest("img, button")) close();
  };

  return { dialogRef, close, move, onKeyDown, onTouchStart, onTouchEnd, onClick };
}
