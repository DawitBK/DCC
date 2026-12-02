/**
 * Company time: one clock for everybody (round 1 test finding 4; the team guide T15 item 7 says "DCC works in the company's time, UTC+3,
 * East Africa Time. The time on screen must be the same for everybody"). A post scheduled for 9:00 is 9:00 East Africa Time whether the
 * publisher sits in Addis Ababa or in Dubai, and the calendar shows it at 9:00 on every computer, whatever time zone that computer is set to.
 * East Africa Time has no daylight saving, so the offset is a constant (the same UTC+3 the working-hours clock uses, decision D-31).
 *
 * Two kinds of `Date` meet here, and they must never be mixed up:
 *  - an INSTANT (what the API sends: `2026-12-03T06:00:00.000Z`), the same moment for everybody;
 *  - a WALL date: a `Date` whose LOCAL fields (`getHours()`, `getDate()`...) read the company's clock, made by `toCompanyWall`. The calendar does its
 *    day and week arithmetic on wall dates, so a computer's own time zone never enters it. A wall date is never sent to the API: `fromCompanyWall` first.
 */
export const COMPANY_TIME_ZONE = 'Africa/Addis_Ababa';
export const COMPANY_UTC_OFFSET_MINUTES = 180;
export const COMPANY_TIME_NAME = 'East Africa Time (UTC+3)';

const OFFSET_MS = COMPANY_UTC_OFFSET_MINUTES * 60_000;
const pad = (value: number) => String(value).padStart(2, '0');

function asDate(value: Date | string | null | undefined): Date | null {
  if (value === null || value === undefined || value === '') return null;
  const date = typeof value === 'string' ? new Date(value) : value;
  return Number.isNaN(date.getTime()) ? null : date;
}

/** The wall date (local fields = the company's clock) of an instant. */
export function toCompanyWall(instant: Date): Date {
  const shifted = new Date(instant.getTime() + OFFSET_MS);
  return new Date(
    shifted.getUTCFullYear(),
    shifted.getUTCMonth(),
    shifted.getUTCDate(),
    shifted.getUTCHours(),
    shifted.getUTCMinutes(),
    shifted.getUTCSeconds(),
    shifted.getUTCMilliseconds(),
  );
}

/** The instant at which the company's clock reads what the local fields of `wall` say. The inverse of `toCompanyWall`. */
export function fromCompanyWall(wall: Date): Date {
  return new Date(
    Date.UTC(
      wall.getFullYear(),
      wall.getMonth(),
      wall.getDate(),
      wall.getHours(),
      wall.getMinutes(),
      wall.getSeconds(),
      wall.getMilliseconds(),
    ) - OFFSET_MS,
  );
}

/** Now, as a wall date: "today" and "this hour" on the company's clock. */
export function companyNow(): Date {
  return toCompanyWall(new Date());
}

/** `YYYY-MM-DDTHH:mm` on the company's clock, for an `<input type="datetime-local">`. No value = now. */
export function companyInput(value?: Date | string | null): string {
  const instant = asDate(value) ?? new Date();
  const shifted = new Date(instant.getTime() + OFFSET_MS);
  return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}T${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}`;
}

/**
 * What a person typed (`YYYY-MM-DDTHH:mm`, or a bare `YYYY-MM-DD` meaning the start of that day, or its end with `endOfDay`), read on the
 * company's clock, as the instant the API wants. Null when it is not a real date and time (`2026-02-31` is not).
 */
export function parseCompanyInput(text: string, endOfDay = false): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?)?$/.exec(text.trim());
  if (!match) return null;
  const [, year, month, day, hour, minute, second] = match;
  const clock: [number, number, number, number] =
    hour === undefined
      ? endOfDay
        ? [23, 59, 59, 999]
        : [0, 0, 0, 0]
      : [Number(hour), Number(minute), Number(second ?? 0), 0];
  if (clock[0] > 23 || clock[1] > 59 || clock[2] > 59) return null;
  const wall = new Date(
    Date.UTC(Number(year), Number(month) - 1, Number(day), clock[0], clock[1], clock[2], clock[3]),
  );
  // Date.UTC rolls an impossible day (31 February) over into the next month: that is not what the person typed.
  if (wall.getUTCMonth() + 1 !== Number(month) || wall.getUTCDate() !== Number(day)) return null;
  return new Date(wall.getTime() - OFFSET_MS);
}

/** The input text for the start of the company's day `daysBack` days ago (0 = today). */
export function companyDayStartInput(daysBack = 0): string {
  const wall = companyNow();
  wall.setHours(0, 0, 0, 0);
  wall.setDate(wall.getDate() - daysBack);
  return companyInput(fromCompanyWall(wall));
}

/** A date and time of an instant on the company's clock, with the zone named (`GMT+3`): the same text on every computer. */
export function formatCompanyDateTime(value: Date | string | null | undefined): string {
  const date = asDate(value);
  return date
    ? date.toLocaleString(undefined, { timeZone: COMPANY_TIME_ZONE, timeZoneName: 'short' })
    : '—';
}

/** The time of day of an instant on the company's clock. */
export function formatCompanyTime(value: Date | string | null | undefined): string {
  const date = asDate(value);
  return date
    ? date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: COMPANY_TIME_ZONE,
      })
    : '—';
}

/** The calendar day of an instant on the company's clock. */
export function formatCompanyDate(value: Date | string | null | undefined): string {
  const date = asDate(value);
  return date ? date.toLocaleDateString(undefined, { timeZone: COMPANY_TIME_ZONE }) : '—';
}
