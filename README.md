# LeetCode Java Suggestions

A lightweight Chrome extension that adds VS Code style **Java autocomplete** to the LeetCode code editor.

LeetCode's editor gives almost no Java suggestions. This extension plugs into the editor (Monaco) and adds them, so you can type `Integer.` and see `MAX_VALUE`, `MIN_VALUE`, `parseInt(...)` and more.

## Features

- **Class members**: `Integer.`, `Long.`, `Double.`, `Character.`, `Math.`, `Arrays.`, `Collections.`, `String.`, `System.`, `Objects.`, `Collectors.`, `IntStream.` and more
- **Variable type detection**: after `List<Integer> res = ...`, typing `res.` suggests `add`, `get`, `size`, etc. Works for lists, maps, sets, queues, `StringBuilder`, arrays, `ListNode` and `TreeNode`
- **Snippets**: type a shortcut and press `Tab`

| Shortcut | Expands to |
|----------|------------|
| `fori` | `for` loop with index |
| `foreach` | enhanced `for` loop |
| `sout` | `System.out.println(...)` |
| `hm` | `Map<> map = new HashMap<>();` |
| `al` | `List<> list = new ArrayList<>();` |
| `hs` | `Set<> set = new HashSet<>();` |
| `pq` | `PriorityQueue` declaration |
| `dq` | `Deque<> dq = new ArrayDeque<>();` |
| `imax` / `imin` | `Integer.MAX_VALUE` / `Integer.MIN_VALUE` |

## Installation

1. Clone or download this repository.
   ```bash
   git clone https://github.com/tanishqmaheshwari07/leetcode-java-suggest.git
   ```
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the project folder (the one containing `manifest.json`).
5. Open a problem on [leetcode.com](https://leetcode.com), set the language to **Java**, and refresh the page.

> Keep the folder where it is. Chrome loads the extension from it.

## Usage

- Click in the editor and type `Integer.`. The suggestion list appears.
- Press `Tab` or `Enter` to accept a suggestion.
- Press `Ctrl + Space` to open the list manually.
- If suggestions are off, press `Ctrl + I` in the editor to turn on LeetCode's code suggestions.

## Customizing

Open `content.js` and edit the lists at the top:

- `S`: static members (`Integer.MAX_VALUE`, `Math.max(...)`)
- `INST`: instance members by type (`List`, `Map`, `StringBuilder`, ...)
- `SNIPPETS`: shortcut snippets

Entries use Monaco snippet syntax, for example `'max(${1:a}, ${2:b})'`. After editing, refresh the extension in `chrome://extensions` and reload LeetCode.

## How it works

The content script runs in the page's main world, finds LeetCode's Monaco instance, and registers a Java `CompletionItemProvider`. It also enables quick suggestions on the editor. No data is collected and no network requests are made.

## Limitations

- It uses fixed member lists, not a full Java language server.
- Variable type detection is regex based and can miss unusual declarations.
- If LeetCode changes how its editor is loaded, the extension may need an update.

## Troubleshooting

Open DevTools (`F12`) and check the Console for `[LC Java Suggest]` messages:

- `loaded` and `Java provider registered`: the extension is working.
- `Monaco not found yet`: LeetCode's editor was not detected. Please open an issue.

## Contributing

Pull requests are welcome, especially for new classes, methods and snippets.

## License

MIT, see [LICENSE](LICENSE).
#
