# ToDoAppp

A simple to-do list app built using React Native and Expo. Made for Assignment 01 at Helwan University (FEHU), supervised by Dr. Rania El-Sayed.

## What it does

- Add tasks by typing in the input field and pressing "add"
- Mark tasks as done by tapping the checkbox
- Delete tasks with a confirmation prompt
- Shows a counter of completed vs remaining tasks
- Displays date for each task

## How to run

1. Go to [Expo Snack](https://snack.expo.dev/)
2. Paste the code from `ToDoAppp.js`
3. Preview in browser or scan the QR code with Expo Go on your phone

Or locally:

```bash
npm install -g expo-cli
expo init todo-app
cd todo-app
# replace App.js with the contents of ToDoAppp.js
expo start
```

## Colors used

| Name | Hex | What it looks like |
|------|-----|--------------------|
| Purple | `#5B4C8A` | Header background |
| Sage Green | `#7B9A7F` | Buttons, checkboxes, accents |
| Tan | `#D4A574` | Unused (available for extras) |
| Dark Gray | `#3C3C3C` | Text color |
| Off-white | `#F5F3F0` | Page background |
| White | `#FFFFFF` | Cards |
| Muted Gray | `#D1CCC7` | Borders, secondary text |

## Fonts

System default fonts (no custom fonts loaded). Weights used: 500, 600, 700.

## Tech stack

- React Native
- Expo
- JavaScript (ES6)

## Files

- `ToDoAppp.js` — the full app code
- `report.md` — detailed project report
- `README.md` — this file

## Screenshots

Run the app on Expo Snack to see it in action. The app has:
- A purple header with task count
- White input card with green "add" button
- Stats showing done / to do counts
- Task cards with left green border, checkbox, title, date, and delete button
- Empty state with pin emoji when no tasks exist

## Author

**Hossam Mostafa**  
Helwan University — Faculty of Engineering  
February 2026
