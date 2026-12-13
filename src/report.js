// Report text, kept as one template so translators see it whole.
export const REPORT = `
  Line 1 of the monthly report: totals, averages and what changed since last month.
  Line 2 of the monthly report: totals, averages and what changed since last month.
  Line 3 of the monthly report: totals, averages and what changed since last month.
  Line 4 of the monthly report: totals, averages and what changed since last month.
  Line 5 of the monthly report: totals, averages and what changed since last month.
  Line 6 of the monthly report: totals, averages and what changed since last month.
  Line 7 of the monthly report: totals, averages and what changed since last month.
  Line 8 of the monthly report: totals, averages and what changed since last month.
  Line 9 of the monthly report: totals, averages and what changed since last month.
  Line 10 of the monthly report: totals, averages and what changed since last month.
  Line 11 of the monthly report: totals, averages and what changed since last month.
  Line 12 of the monthly report: totals, averages and what changed since last month.
`;

export function total(rows) {
  return rows.reduce((sum, r) => sum + (r.amount ?? 0), 0);
}

export function average(rows) {
  return total(rows) / rows.length;
}
