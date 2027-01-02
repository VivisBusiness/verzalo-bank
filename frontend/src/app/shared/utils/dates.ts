const dateFormatter = new Intl.DateTimeFormat('es-ES', {
  day: '2-digit',
  month: 'short',
  timeZone: 'UTC',
});

const timeFormatter = new Intl.DateTimeFormat('es-ES', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'UTC',
});

export function formatDateLabel(value: string): string {
  return dateFormatter.format(parseDate(value)).replace('.', '');
}

export function formatDateTime(value: string): string {
  const date = parseDate(value);
  return `${formatDateLabel(value)} · ${timeFormatter.format(date)}`;
}

function parseDate(value: string): Date {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('Date value must be a valid ISO-8601 string.');
  }
  return date;
}
