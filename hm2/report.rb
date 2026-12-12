class Report
  SQL = <<~SQL
    SELECT id, total
    FROM reports
    WHERE year = 2026
    ORDER BY total
  SQL

=begin
A block comment in Ruby,
several lines long,
so a hunk can start in it.
=end
  def total
    rows.sum(&:amount)
  end
end
