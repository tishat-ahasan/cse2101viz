# CSE2101 Data Structures — Visualizations

Interactive, step-by-step simulations of the data structures and algorithms taught in **CSE2101 (Data Structures)** at the Department of Computer Science and Engineering.

**Live site:** https://tishat-ahasan.github.io/cse2101viz/

Each page lets you step through an algorithm one operation at a time and see the data change as it runs. The goal is to help you understand *why* an algorithm works, not just memorize its code.

## Visualizations

| # | Topic | What it covers |
|---|-------|----------------|
| 01 | [Binary Search](https://tishat-ahasan.github.io/cse2101viz/binary_search_suite.html) | Searching a sorted array, finding the n-th root of a number, and finding the root of an equation, all with the same halving idea. |
| 02 | [Lower & Upper Bound](https://tishat-ahasan.github.io/cse2101viz/binary_search_lower-upper-bounds.html) | The first position where a value could go and the first position past it. Includes duplicates, side-by-side runs, and C++ STL `lower_bound` / `upper_bound`. |
| 03 | [Sorting Algorithms](https://tishat-ahasan.github.io/cse2101viz/sorting.html) | Insertion, selection, bubble, merge, quick, counting, radix, and bucket sort. Includes complexity, correctness proofs, and the Ω(n log n) lower bound. |
| 04 | [Circular Queue](https://tishat-ahasan.github.io/cse2101viz/circular_queue.html) | Enqueue and dequeue on a fixed-size array that wraps around, shown as a ring and as an array, with the matching C++ code highlighted. |
| 05 | [Heap: Insert & Delete](https://tishat-ahasan.github.io/cse2101viz/heap_simulator.html) | Max-heap and min-heap insertion (sift up) and root removal (sift down), with the tree and array kept in sync. |
| 06 | [Huffman Coding](https://tishat-ahasan.github.io/cse2101viz/huffman_coding.html) | Building an optimal prefix-free code by repeatedly merging the two least frequent symbols, then reading off the codes, encoding a message, and decoding it bit by bit. |

## How to use

1. Open the [live site](https://tishat-ahasan.github.io/cse2101viz/) and pick a topic. The visualizations follow the order the topics are taught.
2. Before each step, predict what the algorithm will do, then press **Next** to check.
3. Step through one operation at a time, or use **Auto / Play** to watch a full run.
4. Change the input to try edge cases: empty, full, duplicates, already sorted, or a value that isn't there.

Everything runs in the browser, so there's nothing to install. The site works best on a laptop or tablet and supports light and dark themes.

## Running locally

The site is plain HTML, CSS, and JavaScript with no build step. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/tishat-ahasan/cse2101viz.git
cd cse2101viz
open index.html        # macOS; on Windows use: start index.html
```

## Project structure

```
index.html                              Home page with an overview and links to every visualization
site.css                                Shared design: colors, fonts, light/dark theme, top bar, page header, footer
site.js                                 Shared script: theme toggle, top bar and previous/next footer, list of topics
binary_search_suite.html                01 Binary Search
binary_search_lower-upper-bounds.html   02 Lower & Upper Bound
sorting.html                            03 Sorting Algorithms
circular_queue.html                     04 Circular Queue
heap_simulator.html                     05 Heap: Insert & Delete
huffman_coding.html                     06 Huffman Coding
```

Each visualization is a single self-contained HTML file that also loads `site.css` and `site.js`.

## Adding a new visualization

1. Create the page as a new HTML file. In its `<head>`, link `site.css` and `site.js` (copy the lines from an existing page).
2. Give the page's `<body>` a `data-topic` attribute, for example `<body data-topic="stack">`, and start the content with a `page-head` block, as the other pages do.
3. Add the topic to the `TOPICS` list in `site.js`. This updates the top bar and the previous/next links on every page.
4. Add a topic color in `site.css` (light and dark values, plus a `body[data-topic="..."]` rule).
5. Add a card for it in `index.html` and to the suggested order on the home page.

## Author

**Md. Ahasanul Alam**, Lecturer, Department of Computer Science and Engineering.

More visualizations will be added as the course progresses.
