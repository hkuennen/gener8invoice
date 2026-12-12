from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import TableStyle

# IBM Plex Sans, the same typeface the editor uses (SIL Open Font License, see fonts/OFL.txt)
FONT_REGULAR = "IBM Plex Sans"
FONT_SEMIBOLD = "IBM Plex Sans SemiBold"
pdfmetrics.registerFont(TTFont(FONT_REGULAR, "pdf_generation/fonts/IBMPlexSans-Regular.ttf"))
pdfmetrics.registerFont(TTFont(FONT_SEMIBOLD, "pdf_generation/fonts/IBMPlexSans-SemiBold.ttf"))

# Neutral palette, mirrored in the editor's SCSS so the page on screen matches the PDF
TEXT_COLOR = "#0F172A"
HEADER_TEXT_COLOR = "#334155"
HEADER_BACKGROUND = "#F1F5F9"
SUBTOTAL_BACKGROUND = "#F8FAFC"
RULE_COLOR = "#E2E8F0"

# ---------- Page geometry ----------
# The editor (src/App.scss) draws this A4 page 955 px wide; px() converts its pixel values
# to points. Content starts 51.35 pt below the top of the page (frame + its padding).
PAGE_WIDTH, PAGE_HEIGHT = A4
PT_PER_PX = PAGE_WIDTH / 955


def px(value):
    return value * PT_PER_PX


MIN_FONT_SIZE = 6  # long text shrinks down to this size before it is cut short

# Positions and totals: 17.7 cm wide, centred on the page (ReportLab centres tables in the frame)
COLUMN_WIDTHS = [1.3 * cm, 1.5 * cm, 8.9 * cm, 3.2 * cm, 2.8 * cm]
TABLE_WIDTH = sum(COLUMN_WIDTHS)
PAGE_MARGIN_SIDE = (PAGE_WIDTH - TABLE_WIDTH) / 2  # the frame is exactly as wide as the tables

# Vertical rhythm of the positions and totals tables. The editor uses the same values
# ($row-height in App.scss); the rows-per-page limits in utils/constants.js derive from them.
ROW_HEIGHT = 24
FONT_SIZE = 9  # positions and totals; the total is one point larger ($table-font-size in App.scss)

# Base commands for every table: one line of text per cell, vertically centred
_BASE_TABLE_COMMANDS = [
    ("FONT", (0, 0), (-1, -1), FONT_REGULAR, FONT_SIZE),
    ("TEXTCOLOR", (0, 0), (-1, -1), TEXT_COLOR),
    ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ("TOPPADDING", (0, 0), (-1, -1), 0),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
]

# Tables centre a line by its leading. With this leading the baseline lands where browsers put
# it for IBM Plex Sans (ascent 1.02 em, descent 0.27 em), so header text lines up with the editor.
BROWSER_LEADING = 1.25

# ---------- First-page header (.page__head in App.scss) ----------
HEAD_HEIGHT = 228  # title and addresses, down to the positions table
ADDRESS_TOP = px(48)  # the address grid starts this far below the top of the header
FIELD_HEIGHT = px(28)  # one line of the address grid
FIELD_TEXT_INSET = px(9)  # a field's border and padding, before its text
ADDRESS_FONT_SIZE = 10

title_style = ParagraphStyle(
    "title",
    fontName=FONT_SEMIBOLD,
    fontSize=16,
    leading=16 * 1.2,
    textColor=TEXT_COLOR,
)

# Sender line above the recipient (underlined in create.py)
sender_style = ParagraphStyle(
    "sender",
    fontName=FONT_REGULAR,
    fontSize=7.5,
    leading=px(14),
    textColor=TEXT_COLOR,
)

# The address grid is one table of 7 rows: recipient on the left, labels and values on the right
#   row 0-2: biller | row 3: sender line | row 4-6: recipient, date, invoice no., PO number
ADDRESS_ROWS = 7
RECIPIENT_FIELD_WIDTH = px(300)
BILLER_FIELD_WIDTH = 5.9 * cm
LABEL_GAP = px(10)  # between a label and its field
CONTACT_INFOS_COLUMN_WIDTHS = [
    RECIPIENT_FIELD_WIDTH,
    TABLE_WIDTH - RECIPIENT_FIELD_WIDTH - BILLER_FIELD_WIDTH,  # labels, right-aligned
    BILLER_FIELD_WIDTH,
]

# Space below the title and below the address grid, so the positions start at HEAD_HEIGHT
TITLE_SPACE_AFTER = ADDRESS_TOP - title_style.leading
CONTACT_INFOS_SPACE_AFTER = HEAD_HEIGHT - ADDRESS_TOP - ADDRESS_ROWS * FIELD_HEIGHT

CONTACT_INFOS_STYLE = TableStyle(
    _BASE_TABLE_COMMANDS
    + [
        ("FONTSIZE", (0, 0), (-1, -1), ADDRESS_FONT_SIZE),
        ("LEADING", (0, 0), (-1, -1), ADDRESS_FONT_SIZE * BROWSER_LEADING),
        # recipient and values: text inset like in the editor's fields
        ("LEFTPADDING", (0, 0), (-1, -1), FIELD_TEXT_INSET),
        ("RIGHTPADDING", (0, 0), (-1, -1), FIELD_TEXT_INSET),
        # labels: semibold, right-aligned just before their field
        ("FONTNAME", (1, 0), (1, -1), FONT_SEMIBOLD),
        ("ALIGN", (1, 0), (1, -1), "RIGHT"),
        ("RIGHTPADDING", (1, 0), (1, -1), LABEL_GAP),
        # sender line: across the whole width, flush left
        ("SPAN", (0, 3), (-1, 3)),
        ("LEFTPADDING", (0, 3), (0, 3), 0),
    ]
)

# ---------- Account details, pinned to the bottom of every page (.account_details in App.scss) ----------
ACCOUNT_FONT_SIZE = 9
ACCOUNT_FIELD_WIDTH = px(260)
ACCOUNT_LABEL_GAP = px(8)  # between a label and its field
ACCOUNT_GROUP_GAP = px(24)  # between "Account holder / Bank name" and "IBAN / BIC"
ACCOUNT_ROW_GAP = px(6)
ACCOUNT_BOTTOM = 0.6 * cm

# Columns: label | value | gap | label | value. The label columns are sized in create.py.
ACCOUNT_DETAILS_STYLE = TableStyle(
    _BASE_TABLE_COMMANDS
    + [
        ("FONTSIZE", (0, 0), (-1, -1), ACCOUNT_FONT_SIZE),
        ("LEADING", (0, 0), (-1, -1), ACCOUNT_FONT_SIZE * BROWSER_LEADING),
        # labels: semibold, right-aligned just before their field
        ("FONTNAME", (0, 0), (0, -1), FONT_SEMIBOLD),
        ("FONTNAME", (3, 0), (3, -1), FONT_SEMIBOLD),
        ("ALIGN", (0, 0), (0, -1), "RIGHT"),
        ("ALIGN", (3, 0), (3, -1), "RIGHT"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), ACCOUNT_LABEL_GAP),
        # values: text inset like in the editor's fields
        ("LEFTPADDING", (1, 0), (1, -1), FIELD_TEXT_INSET),
        ("LEFTPADDING", (4, 0), (4, -1), FIELD_TEXT_INSET),
        ("RIGHTPADDING", (1, 0), (1, -1), FIELD_TEXT_INSET),
        ("RIGHTPADDING", (4, 0), (4, -1), FIELD_TEXT_INSET),
        # gap between the two rows
        ("BOTTOMPADDING", (0, 0), (-1, 0), ACCOUNT_ROW_GAP),
    ]
)


# ---------- Positions and totals ----------
def positions_table_style(row_count, has_header):
    """Style for one page of positions. Built per table, so nothing leaks between requests."""
    commands = list(_BASE_TABLE_COMMANDS)
    first_body_row = 0
    if has_header:
        first_body_row = 1
        commands += [
            ("FONT", (0, 0), (-1, 0), FONT_SEMIBOLD, FONT_SIZE),
            ("TEXTCOLOR", (0, 0), (-1, 0), HEADER_TEXT_COLOR),
            ("BACKGROUND", (0, 0), (-1, 0), HEADER_BACKGROUND),
        ]
    for row in range(first_body_row, row_count):
        commands.append(("LINEBELOW", (0, row), (-1, row), 0.5, RULE_COLOR))
    return TableStyle(commands)


# Rows: gap (where the editor shows "+ Add position"), subtotal, tax, total.
# Labels sit in the "Unit price" column and amounts in the "Amount" column, as in the editor.
TABLE_STYLE_SUM = TableStyle(
    _BASE_TABLE_COMMANDS
    + [
        ("BACKGROUND", (3, 1), (4, 1), SUBTOTAL_BACKGROUND),
        ("LINEBELOW", (3, 1), (4, 2), 0.5, RULE_COLOR),
        ("FONT", (3, 3), (4, 3), FONT_SEMIBOLD, FONT_SIZE + 1),
        # double rule under the total
        ("LINEBELOW", (3, 3), (4, 3), 0.6, TEXT_COLOR, None, None, None, 2, 1.6),
    ]
)
