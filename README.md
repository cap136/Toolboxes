# Toolboxes

Every bank from Caitlin's work sites in one place, as toolboxes with drawers.
Live at https://cap136.github.io/Toolboxes/

Nothing is copied. Each toolbox reads the bank straight from the site it belongs to when it opens, so a change there shows here.
Hubs are left out on purpose: Hiram Farm, I.S. Dash, ycarehub, LPYCare, SchoolHub, Teacher Hub, Girls Hub, Teacher Dash, Control Center.

| File | What it is |
|---|---|
| `boxes.js` | The toolboxes and how each one reads its site. Add a toolbox here |
| `app.js`, `toolbox.css` | The pages and the toolbox look |
| `app.css` | The PATHS look, from Meaning Making Media |
| `edit.js`, `pe-editor.js`, `pe-editor.css` | Admin and the page editor, from Meaning Making Media |
| `cards.js`, `video.js` | Same-size cards with Expand, and the video popup |
| `data/site.js`, `data/pages.json` | Changes made on the site. The editor writes these |

| Toolbox | Reads from |
|---|---|
| Visuals | VisualsStudio (`hubs/shared/timers.js`), aac4me, SocialStoryBuilder pictures |
| Staff trainings | staff-training (`data/banks.js`, `slides/index.js`, `data/unit*.js`) and its Page Edits sheet |
| Meaning making media | meaningmakingmedia (`data/bank.js`, `data/books.js`, `data/site.js`) |
| Feelings and calm | thrive (`data.js`, `calm.js`) and its Page Edits sheet, brain-games |
| Behavior lessons | behavior-lessons, behavior-sim, `staff-training/studio/otr.js` |
| PATHS | paths-extended (`data/unit*.js`) |
| IEP goals | IEPGoalBank (`index.html`: BUILTIN, LEVEL_GOALS) |
| Reinforcers | Reinforcers (`data.js`) |
| Lesson resources | LessonPlanner (`banks/*.json`), resources (its Google Sheet) |
| Activities and crafts | ActivityRecipes (`data/activities.json`) |
| Worksheets and adapting | made4u (`data/bank.js`), adapt_studio |
| Social stories | SocialStoryBuilder (TEMPLATES) |
| Planners and room setup | Links |

- If a list is renamed in one of those files, its toolbox says it couldn't open. Fix the name in `boxes.js`.
- Never shown: private and licensed handouts, drafts, removed or hidden things, and anything from My Thoughts, the Board or Examples on Meaning Making Media.
- A site on hold in Control Center drops out of its toolbox.
- Toolboxes made on the site are saved in `data/site.js` (`bank.boxes`) and are public.
