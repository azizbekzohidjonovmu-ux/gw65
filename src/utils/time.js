const UZ_MONTHS = [
  'yanvar',
  'fevral',
  'mart',
  'aprel',
  'may',
  'iyun',
  'iyul',
  'avgust',
  'sentabr',
  'oktabr',
  'noyabr',
  'dekabr',
];

const UZ_WEEKDAYS = [
  'Yakshanba',
  'Dushanba',
  'Seshanba',
  'Chorshanba',
  'Payshanba',
  'Juma',
  'Shanba',
];

export function padTwo(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

/**
 * Returns remaining days, hours, minutes, seconds until targetMs.
 */
export function getTimeRemaining(targetMs, nowMs) {
  const diff = Math.max(0, targetMs - nowMs);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalMs: diff,
    isStarted: diff <= 0,
    days,
    hours,
    minutes,
    seconds,
  };
}

/**
 * Formats a compact live countdown string for event cards.
 */
export function formatCompactCountdown(targetMs, nowMs) {
  const { isStarted, days, hours, minutes, seconds } = getTimeRemaining(targetMs, nowMs);
  if (isStarted) {
    return 'Hozir boshlandi';
  }
  if (days > 0) {
    return `${days} kun ${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`;
  }
  return `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`;
}

/**
 * Formats a timestamp into a readable Uzbek date + time string.
 */
export function formatEventDate(timestampMs) {
  const date = new Date(timestampMs);
  const day = date.getDate();
  const month = UZ_MONTHS[date.getMonth()];
  const weekday = UZ_WEEKDAYS[date.getDay()];
  const hours = padTwo(date.getHours());
  const minutes = padTwo(date.getMinutes());
  return `${day}-${month}, ${weekday} • ${hours}:${minutes}`;
}

export function formatShortDate(timestampMs) {
  const date = new Date(timestampMs);
  const day = date.getDate();
  const month = UZ_MONTHS[date.getMonth()];
  const hours = padTwo(date.getHours());
  const minutes = padTwo(date.getMinutes());
  return `${day}-${month}, ${hours}:${minutes}`;
}

/**
 * Formats Uzbek so'm prices cleanly.
 */
export function formatPrice(price) {
  if (!price || price === 0) {
    return 'Bepul';
  }
  return `${price.toLocaleString('uz-UZ').replaceAll(',', ' ')} so‘m`;
}
