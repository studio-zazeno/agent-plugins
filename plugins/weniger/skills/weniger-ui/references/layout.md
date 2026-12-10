# Layout

Part of Weniger UI. Read it in rework and build when the interface is a board or a grid of tiles.

## Responsive bento pattern

One grid, 70 px rows, 12 px gap. Make the board a container and switch columns with container queries: 12 columns from 1360 px, 6 from 700 px, 2 below. Place every tile explicitly per layout with CSS variables, so nothing reflows by accident. Keep the same row span across layouts.

Inside a tile, the radii stay concentric (principle 7): with the starter's 26 px tile and 10 px padding, a card inside is 16 px.
