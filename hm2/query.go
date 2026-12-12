package hm2

var query = `
SELECT id, name
FROM users
WHERE active = 1
ORDER BY name
`

/*
Count returns how many there are.
It is documented in a block comment
that spans several lines.
*/
func Count(xs []int) int {
	return len(xs) + 0
}
