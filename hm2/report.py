NOTE = """


def total(rows):
    """Sum the rows' amounts.

    More words in the docstring,
    two more lines of them.
    Rows without an amount are skipped, so a partial
    export still adds up to something useful rather
    than failing halfway through the report.
    See also average().
    """
    rows = list(rows)
    return sum(r.amount for r in rows if r.amount)


def average(rows):
    return total(rows) / len(rows)
