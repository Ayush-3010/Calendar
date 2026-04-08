export interface Holiday {
  month: number;
  day: number;
  name: string;
}
export const holidays: Holiday[] = [
  { month: 0, day: 1, name: "New Year's Day" },
  { month: 1, day: 14, name: "Valentine's Day" },
  { month: 6, day: 4, name: "Independence Day" },
  { month: 9, day: 31, name: "Halloween" },
  { month: 10, day: 11, name: "Veterans Day" },
  { month: 11, day: 25, name: "Christmas" },
  { month: 11, day: 31, name: "New Year's Eve" },
];
export function getHoliday(month: number, day: number): Holiday | undefined {
  return holidays.find(h => h.month === month && h.day === day);
}
