import { useEffect, useState } from 'react';

/**
 * Hook that returns a live-updating Date ticking at `intervalMs`.
 */
export function useLiveClock(intervalMs = 1000): Date {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return now;
}

/**
 * Formats a Date or ISO timestamp into `HH:mm WIB` (or `HH:mm:ss WIB`).
 */
export function formatTimeWib(
  dateInput?: string | Date | number | null,
  withSeconds = false,
): string {
  const date = dateInput ? new Date(dateInput) : new Date();
  if (Number.isNaN(date.getTime())) return '';

  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  if (withSeconds) {
    const ss = String(date.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss} WIB`;
  }
  return `${hh}:${mm} WIB`;
}

/**
 * Formats an ISO timestamp into a live Indonesian relative string.
 */
export function formatTimeAgo(
  dateInput?: string | Date | number | null,
  nowMs: number = Date.now(),
): string {
  if (!dateInput) return 'Baru saja';
  const target = new Date(dateInput).getTime();
  if (Number.isNaN(target)) return 'Baru saja';

  const diffSeconds = Math.max(0, Math.floor((nowMs - target) / 1000));
  if (diffSeconds < 60) return 'Baru saja';

  const minutes = Math.floor(diffSeconds / 60);
  if (minutes < 60) return `${minutes} menit lalu`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam lalu`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hari lalu`;

  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks} minggu lalu`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} bulan lalu`;

  const years = Math.floor(days / 365);
  return `${years} tahun lalu`;
}
