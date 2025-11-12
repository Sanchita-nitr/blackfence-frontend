export function formatDate(value, options) {
  if (!value) return '';

  const date = new Date(value);
  if (isNaN(date.getTime())) return '';

  const dateStr = `${date.getDate()} ${date.toLocaleString('en-US', {
    month: 'short',
  })} ${date.getFullYear()}`;

  if (options?.showTime) {
    const timeStr = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const offset = -date.getTimezoneOffset();
    const offsetHours = Math.floor(Math.abs(offset) / 60);
    const offsetMinutes = Math.abs(offset) % 60;
    const offsetSign = offset >= 0 ? '+' : '-';
    const timezone = `UTC ${offsetSign}${offsetHours}.${offsetMinutes
      .toString()
      .padStart(2, '0')}`;

    return `${dateStr}, ${timeStr}, ${timezone}`;
  }

  return dateStr;
}
