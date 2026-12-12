/*
 * A block comment that opens here
 * and runs on for a while,
 * past where the hunk starts.
 */
pub fn greet() -> &'static str {
    r#"
    Hello, "world"!
    This raw string spans lines.
    It has "quotes" inside.
    "#
}

pub fn add(a: i32, b: i32) -> i32 {
    a.saturating_add(b)
}
