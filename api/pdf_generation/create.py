import datetime
from io import BytesIO
from xml.sax.saxutils import escape

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from pdf_generation.styles import (
    ACCOUNT_BOTTOM,
    ACCOUNT_DETAILS_STYLE,
    ACCOUNT_FIELD_WIDTH,
    ACCOUNT_FONT_SIZE,
    ACCOUNT_GROUP_GAP,
    ACCOUNT_LABEL_GAP,
    ACCOUNT_ROW_GAP,
    ADDRESS_FONT_SIZE,
    COLUMN_WIDTHS,
    CONTACT_INFOS_COLUMN_WIDTHS,
    CONTACT_INFOS_SPACE_AFTER,
    CONTACT_INFOS_STYLE,
    FIELD_HEIGHT,
    FIELD_TEXT_INSET,
    FONT_REGULAR,
    FONT_SEMIBOLD,
    FONT_SIZE,
    MIN_FONT_SIZE,
    PAGE_MARGIN_SIDE,
    PAGE_WIDTH,
    ROW_HEIGHT,
    TABLE_STYLE_SUM,
    TITLE_SPACE_AFTER,
    positions_table_style,
    sender_style,
    title_style,
)

CELL_PADDING = 6  # ReportLab's default LEFTPADDING and RIGHTPADDING


class PDFCreator:
    def __init__(self, data):
        self.data = data

    def create_pdf(self):
        buffer = BytesIO()
        doc = BaseDocTemplate(
            buffer,
            pagesize=A4,
            rightMargin=PAGE_MARGIN_SIDE,
            leftMargin=PAGE_MARGIN_SIDE,
            topMargin=0 * cm,
            bottomMargin=1.6 * cm,
        )

        Story = []

        # Title
        Story.append(Paragraph("INVOICE", title_style))
        Story.append(Spacer(1, TITLE_SPACE_AFTER))

        # Contact Infos
        Story = self.generate_contact_infos(Story)
        Story.append(Spacer(1, CONTACT_INFOS_SPACE_AFTER))

        # Invoice Positions
        Story = self.generate_invoice_positions(Story)

        # Account Details
        doc = self.generate_account_details(doc)

        # Building document
        doc.build(Story)
        return buffer

    def generate_contact_infos(self, Story):
        infos = self.data["infos"]
        date = datetime.datetime.strptime(infos["date"], "%Y-%m-%d").strftime("%d.%m.%Y")
        sender = f"{infos['biller_name']}, {infos['biller_street']}, {infos['biller_location']}"
        po_number = self.value_of("po_number")

        # One row per line of the address grid: recipient | label | value
        rows = [
            ["", "Biller:", infos["biller_name"]],
            ["", "", infos["biller_street"]],
            ["", "", infos["biller_location"]],
            [Paragraph(f"<u>{escape(sender)}</u>", sender_style), "", ""],
            [self.value_of("recipient_name"), "Date:", date],
            [self.value_of("recipient_street"), "Invoice No.:", infos["inv_number"]],
            [self.value_of("recipient_location"), self.label_for("po_number", "PO number:"), po_number],
        ]

        style = TableStyle(parent=CONTACT_INFOS_STYLE)  # a copy, as fit_column adds to it
        for column in (0, 2):  # recipient and values
            fit_column(rows, style, column, CONTACT_INFOS_COLUMN_WIDTHS[column] - 2 * FIELD_TEXT_INSET, ADDRESS_FONT_SIZE)

        t_contact_infos = Table(rows, colWidths=CONTACT_INFOS_COLUMN_WIDTHS, rowHeights=FIELD_HEIGHT)
        t_contact_infos.setStyle(style)
        Story.append(t_contact_infos)
        return Story

    def generate_invoice_positions(self, Story):
        positions = self.data["positions"]
        table_invoice_positions_data = [["Pos", "Qty", "Item", "Unit price", "Amount"]]
        for idx in range(len(positions)):
            arr = []
            for key, value in positions[idx].items():
                if key == "pos":
                    value = idx + 1
                if key in ("price", "amount"):
                    value = f"€ {format(float(value), '.2f')}"
                arr.append(value)
            table_invoice_positions_data.append(arr)

        MAX_ROWS_FIRST_PAGE_WITH_TOTALS = self.data["maxPositionsPerPage"][
            "firstPageBeforePagination"
        ]
        MAX_ROWS_FIRST_PAGE = self.data["maxPositionsPerPage"][
            "firstPageAfterPagination"
        ]
        MAX_ROWS_OTHER_PAGES_WITH_TOTALS = self.data["maxPositionsPerPage"][
            "otherPagesBeforePagination"
        ]
        MAX_ROWS_OTHER_PAGES = self.data["maxPositionsPerPage"][
            "otherPagesAfterPagination"
        ]

        def paginate_positions():
            max_rows_first_page = MAX_ROWS_FIRST_PAGE
            max_rows_other_pages = MAX_ROWS_OTHER_PAGES

            positions_per_page = []
            i = 0

            # Iterate over the positions to split into pages
            while i < len(table_invoice_positions_data):
                # Determine the maximum rows for the current page
                max_rows = (
                    max_rows_first_page + 1
                    if len(positions_per_page) == 0
                    else max_rows_other_pages
                )

                # Slice the positions data
                page_rows = table_invoice_positions_data[i : i + max_rows]
                positions_per_page.append(page_rows)

                # Move to the next chunk
                i += max_rows

            return positions_per_page

        def generate_paginated_tables(Story):
            paginated_positions = paginate_positions()
            item_column = 2

            for idx, page_rows in enumerate(paginated_positions):
                # Only the first page carries the column header row
                table_style = positions_table_style(len(page_rows), has_header=idx == 0)

                # Shrink an overlong item description instead of letting it run into "Unit price"
                fit_column(page_rows, table_style, item_column, COLUMN_WIDTHS[item_column] - 2 * CELL_PADDING, FONT_SIZE)

                # Generate the table for the current page
                self.generate_table(page_rows, table_style, Story)

                # Break the page when the totals no longer fit below its rows. The first
                # page's rows include the header row, hence the + 1.
                if (
                    idx == 0
                    and len(page_rows) > MAX_ROWS_FIRST_PAGE_WITH_TOTALS + 1
                ) or (
                    idx > 0
                    and len(page_rows) > MAX_ROWS_OTHER_PAGES_WITH_TOTALS
                ):
                    Story.append(PageBreak())

        generate_paginated_tables(Story)

        amount = self.data["amount"]
        table_invoice_sum_data = [
            ["", "", "", "", ""],
            ["", "", "", "Subtotal", f"€ {amount['subtotal']:.2f}"],
            ["", "", "", f"Tax {self.data['tax']} %", f"€ {amount['tax']:.2f}"],
            ["", "", "", "Total", f"€ {amount['total']:.2f}"],
        ]

        self.generate_table(table_invoice_sum_data, TABLE_STYLE_SUM, Story)
        return Story

    def generate_account_details(self, doc):
        # Two groups of label + value; a label only shows when its value is filled in
        table_account_details_data = [
            [self.label_for("acc_holder", "Account holder:"), self.value_of("acc_holder"), "",
             self.label_for("iban", "IBAN:"), self.value_of("iban")],
            [self.label_for("bank_name", "Bank name:"), self.value_of("bank_name"), "",
             self.label_for("bic", "BIC:"), self.value_of("bic")],
        ]

        # Label columns are as wide as their widest label, filled in or not (as in the editor)
        def label_column_width(*labels):
            return max(stringWidth(label, FONT_SEMIBOLD, ACCOUNT_FONT_SIZE) for label in labels) + ACCOUNT_LABEL_GAP

        col_widths_account_details = [
            label_column_width("Account holder:", "Bank name:"),
            ACCOUNT_FIELD_WIDTH,
            ACCOUNT_GROUP_GAP,
            label_column_width("IBAN:", "BIC:"),
            ACCOUNT_FIELD_WIDTH,
        ]

        style = TableStyle(parent=ACCOUNT_DETAILS_STYLE)  # a copy, as fit_column adds to it
        for column in (1, 4):  # values
            fit_column(table_account_details_data, style, column, ACCOUNT_FIELD_WIDTH - 2 * FIELD_TEXT_INSET, ACCOUNT_FONT_SIZE)

        t_account_details = Table(
            table_account_details_data,
            colWidths=col_widths_account_details,
            rowHeights=[FIELD_HEIGHT + ACCOUNT_ROW_GAP, FIELD_HEIGHT],
        )
        t_account_details.setStyle(style)

        # Drawn at a fixed position at the bottom of every page, centred
        def fixed_position(canvas, doc):
            width, _ = t_account_details.wrapOn(canvas, doc.width, doc.height)
            t_account_details.drawOn(canvas, (PAGE_WIDTH - width) / 2, ACCOUNT_BOTTOM)

        frame = Frame(doc.leftMargin, 0, doc.width, doc.height, leftPadding=0, rightPadding=0, id="fixed_frame")
        template = PageTemplate(
            id="fixed_template", frames=[frame], onPage=fixed_position
        )

        doc.addPageTemplates([template])
        return doc

    # helper methods
    def value_of(self, name):
        """The field's value, or "" when it is not filled in."""
        return self.data["infos"].get(name) or ""

    def label_for(self, name, label):
        """The label, or "" when its field is not filled in."""
        return label if self.value_of(name) else ""

    def generate_table(self, rows, style, Story):
        page_table = Table(rows, colWidths=COLUMN_WIDTHS, rowHeights=[ROW_HEIGHT] * len(rows))
        page_table.setStyle(style)
        Story.append(page_table)
        return Story


def fit_column(rows, style, column, max_width, size, font=FONT_REGULAR):
    """Keep every cell of a column on one line within max_width: shrink the font size of
    text that is too wide, down to MIN_FONT_SIZE, and cut it short if it still doesn't fit."""
    for row, cells in enumerate(rows):
        text = cells[column]
        if not isinstance(text, str):
            continue
        fitted = size
        while fitted > MIN_FONT_SIZE and stringWidth(text, font, fitted) > max_width:
            fitted -= 0.25
        while len(text) > 1 and stringWidth(text, font, fitted) > max_width:
            text = text[:-2] + "…"
        cells[column] = text
        if fitted < size:
            style.add("FONTSIZE", (column, row), (column, row), fitted)
