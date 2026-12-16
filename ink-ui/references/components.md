# Ink UI components: what to use when

Every entry is a real Mantine 9 component, restyled by `src/css/ink.css` through Mantine's static class names (`.mantine-Button-root`) and state attributes (`[data-variant]`, `[data-checked]`, `[data-error]`). You write plain Mantine; the look comes from the stylesheet and the theme. Each entry is shown, with every variant and state, in `src/showcase/` (the `/ink` screen of the app it came from; `chapters/<Name>.tsx` is the code to copy from).

Without Mantine, the same parts exist as plain HTML with ink-* classes: see `plain-html.md` and `../reference.html`. The advice below (when to use what) holds for both.

Format: **Name** (`the Mantine API to use`): when to use it and how it looks.

Ink-specific classes you can put on components:

| Class | Where | Does |
|---|---|---|
| `ink-tone-k` / `-c` / `-m` / `-y` / `-ok` | Alert, Notification, Badge, ThemeIcon, Menu.Item, Button | Prints it in that ink: words in the 900 shade on a 100–300 tint |
| `ink-state-warning` / `ink-state-valid` | a field's root (`className` on TextInput etc.) | Yellow `?` or green `✓` marker and frame; `error` prop gives magenta `!` |
| `ink-status` + `data-status` | Badge `variant="filled"` | Order status badge: `quote`, `open`, `shipped`, `invoiced`, `late` (`StatusBadge`) |
| `ink-frame` | any block | The registered frame: soft hairline, plus mark at each corner |
| `ink-sheet` | a page's main block | White sheet on the grey board |
| `ink-rows-clickable` | Table | Row under the pointer gets a cyan edge |
| `ink-mono` | text | The mono face, for codes and machine-printed things |

## Foundations

- **Inks** (`--ink-k`, `--ink-c`, `--ink-m`, `--ink-y`, `--ink-spot`)
- **Tints** (`color-mix`, `--ink-k-5 … --ink-y-80`): A lighter colour is a percentage of the ink, printed solid. Disabled things are 5% black; a range of dates is 15% cyan; a selected row is 80% yellow.
- **Yellow scale** (`--ink-y-50 … --ink-y-900`): Process yellow in ten steps. Yellow is too light to see as a line or read as text, so it has shades as well as tints: below 700 it is only ever a fill.
- **Words on colour** (`--ink-*-100`, `-200`, `-300`, `-900`, `ink-tone-*`): Text on a colour is always that colour's own deep shade (900), printed on a tint of it (100–300): 5.6:1 or better for every ink, in both palettes. A full-strength fill carries words only where its shade still reads on it: yellow; and paper words on the black spot.
- **Text** (`--ink-text`, `-2`, `-3`): Three steps of black, and two inks dark enough to set text in on paper. Pure cyan, magenta and yellow are never used for text; on a colour, words take its shade (Words on colour).
- **Type** (`Archivo`, `system mono`): One family, and mono for anything a machine would print: codes, column titles, the slug.
- **Spacing** (`theme.spacing`, `xxs … xxl`): The brand's scale, unchanged. Blocks 32px apart, a group's parts 24px, controls 12px.
- **Frames and rules** (`--ink-rule`, `--ink-rule-soft`, `--ink-float-shadow`): A black hairline frames what you can use. A container (Card, Paper, Fieldset, a panel) is a soft frame registered with a black plus mark at each corner. A soft rule separates rows. Things that float get a hard 4px offset. Corners are square.
- **Focus** (`--ink-focus`): Everything that takes the keyboard shows a 2px cyan ring, 2px out. A field shows a square on each of its four corners instead: cyan, or the colour of its state.
- **Motion** (`theme/motion.ts`): Every timing has a name; nothing has its own number. Things arrive with a curve that settles and leave with one that gets out of the way. With reduced motion nothing is fed, stamped or slid: things fade, or simply appear.

## Buttons

- **Button** (`Button`, `variant`)
- **Colours** (`Button`, `ActionIcon`, `color`, `ink-tone-*`): Rarely needed: colour on a button says what kind of action it is. A coloured button prints on a tint of its colour, its words and frame in the colour's own deep shade (filled on the 300 tint, light on the 100). Black (the main action, and any button with no colour) keeps a full fill.
- **Sizes** (`Button`, `size xs … xl`): The brand's heights: 44px for every button, 56px for a page's submit.
- **With a section** (`Button`, `leftSection`, `rightSection`, `fullWidth`)
- **Icon buttons** (`ActionIcon`, `ActionIcon.Group`): Only where the icon is unmistakable, and always with an aria-label and a tooltip.
- **Button group** (`Button.Group`): Related actions share their frames.
- **Toggle** (`Toggle`): A button that stays on: printed solid black while on. Use for a setting that applies at once.
- **Copy and file buttons** (`CopyButton`, `FileButton`): Say what happened in the label: Copied, the file's name.
- **Close button** (`CloseButton`): A bare cross, cyan-framed under the pointer. Always labelled.

## Inputs

- **Text field** (`TextInput`, `label`, `description`, `error`): Always a visible label above the field. Help goes in the description, under the label; a problem in the error, under the field. A warning or a check goes under the field too (inputWrapperOrder), starting “Warning:” or saying what was checked. Focus any of them to see its corners. Placeholders only show the shape of an answer.
- **With sections** (`TextInput`, `leftSection`, `rightSection`)
- **Numbers** (`NumberInput`, `prefix`, `thousandSeparator`): Figures right where they line up; money takes a prefix, never a separate $ field.
- **Long text** (`Textarea`, `autosize`)
- **Password** (`PasswordInput`): The show / hide control is labelled for screen readers.
- **Native select** (`NativeSelect`): For a short list on a phone, or where a searchable dropdown would be too much.
- **File** (`FileInput`, `clearable`)
- **Code** (`PinInput`): For a short code you read off something else: a one-time code, a reference.
- **Groups of fields** (`Fieldset`): Group fields that belong together under a legend, set into the frame's top rule.

## Choices

- **Checkbox** (`Checkbox`, `Checkbox.Group`): For things that are independently on or off, or picking several from a short list.
- **Radio** (`Radio.Group`, `Radio`): One answer from two to five; more than that, a Select.
- **Card choices** (`Checkbox.Card`, `Radio.Card`): When each choice needs a sentence. The whole frame is the target; picked, its frame doubles.
- **Switch** (`Switch`): For a setting that takes effect at once. Off is a black block in an empty frame; on, the frame fills cyan.
- **Chips** (`Chip`, `Chip.Group`): Filters you turn on and off above a list. Chosen chips are printed solid black.
- **Segmented control** (`SegmentedControl`): Switching between views of the same thing. Two to four options, all short.
- **Slider** (`Slider`, `RangeSlider`): A rough value where the exact figure matters less. Always say the value in the label.
- **Rating** (`Rating`): A score you give or read. Black, never a colour.

## Pickers

- **Select** (`Select`, `searchable`, `clearable`): One answer from a list too long for radios. Searchable once there are more than about ten.
- **Several answers** (`MultiSelect`, `TagsInput`): Chosen answers become framed pills inside the field; the cross on each removes it.
- **Suggestions** (`Autocomplete`): Free text with suggestions: the answer may be new.
- **Pills** (`Pill`, `Pill.Group`): A framed tag; withRemoveButton when it can be taken away.
- **Dates** (`DateInput`, `DatePickerInput`): Type a date or pick one. Today is underlined in magenta; the chosen day is solid black; a range between is a flat cyan tint.
- **Calendar** (`DatePicker`): Inline, for a screen where the date is the point (the QuickBooks export).

## Navigation

- **Links** (`Anchor`): Black, underlined in its own text colour, so a link reads as text first. Under the pointer the words and underline turn cyan.
- **Breadcrumbs** (`Breadcrumbs`): Only where a page sits inside another one. The page you're on is plain text.
- **Tabs** (`Tabs`, `variant default`, `outline`, `pills`): Parts of one thing. The default is a layout program's panel tabs: the chosen tab framed and open to its panel.
- **Nav links** (`NavLink`): A list of places. The current one is bold with a black rule down its left edge.
- **Pages** (`Pagination`): Framed squares; the current page printed solid. Show where you are in words too (Showing 26–50 of 140).
- **Steps** (`Stepper`): A task done in order. Done steps are solid black with a tick; the current one has a heavy frame; the rest a light one.
- **Tree** (`Tree`): Files and folders, or anything nested. The selected line is highlighted yellow.
- **Menu button** (`Burger`): Opens the menu on a narrow screen. Its label says what it will do.

## Feedback

- **Notices** (`Alert`, `className ink-tone-k / -c / -y / -m / -ok`): On the page, above what they're about. Say what happened and what to do; never a colour alone.
- **Messages** (`notifications.show`, `color`, `className`): For something that happened out of view: saved, sent, failed. They float, coloured by their state. Mantine's color prop sets it (green done, blue information, yellow a warning, red a problem), or a tone class.
- **Loader** (`Loader type='ink'`): Three dots printed one after another, then cleared, a new ink each round. Show it only after a moment; if it might take long, say what's happening.
- **Progress** (`Progress`, `Progress.Root / Section`): A frame filling with solid cyan. A split bar gives each part an ink and a label.
- **Ring** (`RingProgress`): One figure out of a whole, with the figure in the middle in words.
- **Placeholders** (`Skeleton`): The shape of what's loading, in flat 10% black, when the layout is known.
- **Covering a part** (`LoadingOverlay`): Only over the part that's busy, never the whole screen. It keeps the layout where it was.
- **Empty** (`EmptyState`): Crossed like an empty picture frame. Say why it's empty and what to do next.

## Overlays

- **Menu** (`Menu`, `Menu.Item`, `leftSection`, `rightSection`): A short list of actions on one thing. The one under the pointer is a cyan bar; one that deletes is magenta.
- **Tooltip** (`Tooltip`): A black slug of mono type, for a name or a shortcut. Never for something the user must read to carry on.
- **Popover** (`Popover`): A small panel tied to a control, for a little more to read or a quick edit.
- **Hover card** (`HoverCard`): A preview of what a link leads to, for pointers only. The link still works on its own.
- **Dialog** (`Modal`): Stops everything for one task. A dialog is its own screen: it gets its own one spot-colour button.
- **Side panel** (`Drawer`): Work on one thing without leaving the list. A sheet along the screen's edge: framed, no shadow.

## Data display

- **Order status** (`Badge`, `ink-status`, `data-status`): A badge in the status's colour with its word on it. A quote is only a frame; open is yellow (work in hand); shipped cyan; invoiced black; late magenta, always saying Late.
- **Badges** (`Badge`, `variant`, `color`, `ink-tone-*`): Facts about an account. A framed tag; filled for the one that matters most. A coloured badge prints on a tint of its colour, worded and framed in its shade; a dot badge's dot is the full ink.
- **Card** (`Card`, `Card.Section`, `Paper`): A container that holds one thing: an order, a customer, a job. A soft frame registered at its corners; no shadow, since it doesn't float.
- **Facts** (`DataList`): Label and value pairs: the order panel's dates, PO, contact and terms.
- **Sections that open** (`Accordion`): Long detail most people don't need. The open section's title is bold.
- **Timeline** (`Timeline`): What has happened to one thing, oldest first. Done steps are solid; to come are a light frame.
- **People** (`Avatar`, `Avatar.Group`, `Indicator`): Square frames with initials in mono. An indicator counts something new.
- **Icons in a frame** (`ThemeIcon`, `className ink-tone-*`): An icon that labels a row or a notice. Framed; filled in the ink of its kind.
- **Keys and swatches** (`Kbd`, `ColorSwatch`)
- **Show more** (`Spoiler`): Cut a long note short; the rest is one click away.
- **A plain frame** (`Paper`, `withBorder`)

## Type and tables

- **Headings** (`Title order 1 … 4`): One page title, condensed; everything below it in plain Archivo.
- **Text** (`Text`, `c='dimmed'`, `fw`): 16px for reading. Secondary text a step lighter; nothing smaller than 13px.
- **Highlighting** (`Mark`, `Highlight`): A yellow highlighter stroke, for the words that matched a search or need a second look.
- **Code** (`Code`, `block`): Codes, numbers people copy, and file names.
- **Lists** (`List`, `List.Item`)
- **Quote** (`Blockquote`, `cite`)
- **Divider** (`Divider`, `label`)
- **Table** (`Table`, `ScrollContainer`, `ink-rows-clickable`): Hairlines between rows, a black rule under the column titles. A row under the pointer gets a cyan edge; a selected row is highlighted yellow. Figures right-aligned and tabular.
