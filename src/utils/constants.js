// Rows per page, shared by the editor and the PDF (sent along with every download).
// Derived from the page geometry in api/pdf_generation (points from the top of the A4 page):
//   positions start at 279.35 (first page, after a 24 pt header row) or 51.35 (other pages),
//   every row is 24 pt, and rows must end by 778.88 (12 pt above the account details).
//   The last page also needs one row for "+ Add position" / the gap before the totals,
//   and the totals take 3 more rows.
// If any of those numbers change (App.scss $row-height etc., styles.py ROW_HEIGHT), redo the math.

// Page capacity: how many position rows fit on a page
export const MAX_ROWS_FIRST_PAGE = 18; // (778.88 - 279.35 - 24) / 24 = 19.8, minus the add row
export const MAX_ROWS_OTHER_PAGES = 29; // (778.88 - 51.35) / 24 = 30.3, minus the add row

// How many rows still leave room for the totals on the same page
export const MAX_ROWS_FIRST_PAGE_WITH_TOTALS = 15; // 19.8 minus add row and 3 totals rows
export const MAX_ROWS_OTHER_PAGES_WITH_TOTALS = 26; // 30.3 minus add row and 3 totals rows

// External links shown on the site
export const GITHUB_URL = "https://github.com/hkuennen/gener8invoice";
