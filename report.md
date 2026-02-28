# Project Report — ToDoAppp

## General Info

| Field | Detail |
|-------|--------|
| Project Name | ToDoAppp |
| File | `ToDoAppp.js` |
| Framework | React Native (Expo) |
| Language | JavaScript (ES6) |
| Lines of Code | 322 |
| Author | Hossam Mostafa |
| Course | React Native Development |
| Instructor | Dr. Rania El-Sayed |
| University | Helwan University (FEHU) |
| Date | February 28, 2026 |

---

## 1. Project Description

ToDoAppp is a mobile to-do list application where users can add, complete, and delete daily tasks. The app tracks how many tasks are done and how many are left. It was built as part of Assignment 01 using React Native with Expo.

---

## 2. Requirements Covered

### Logic (as required by assignment)

| Requirement | Status | Implementation |
|-------------|--------|---------------|
| Text for title | Done | Header displays "my to do list" |
| TextInput for goals | Done | TextInput component with placeholder text |
| Button to add items | Done | TouchableOpacity with "add" label |
| FlatList for scrolling | Done | FlatList renders all tasks with scroll |

### State Management (2 states required)

| State Variable | Type | Purpose |
|---------------|------|---------|
| `todos` | Array | Stores all task objects (id, title, completed, createdAt) |
| `inputValue` | String | Tracks what the user types in the input field |

### Button Handler Function

The `handleAddTodo()` function runs when the user presses the "add" button. It:
1. Checks if input is empty — shows alert if yes
2. Creates a new task object with unique ID and timestamp
3. Adds it to the beginning of the todos array
4. Clears the input field
5. Dismisses the keyboard

---

## 3. App Components

### Header
- Purple background (`#5B4C8A`)
- Shows app title: "my to do list"
- Shows task count: "X things"

### Input Section
- White card with border
- TextInput field (multiline, placeholder: "add something...")
- Green "add" button on the right

### Statistics Panel
- Only appears when tasks exist
- Two cards side by side
- Left: number of completed tasks ("done")
- Right: number of remaining tasks ("to do")

### Task List (FlatList)
- Scrollable list of task items
- Each item has:
  - Checkbox (toggles completion)
  - Task title (strikethrough when done)
  - Creation date
  - Delete button (✕)

### Empty State
- Shown when no tasks exist
- Pin emoji (📌)
- Text: "nothing here yet"
- Subtext: "add a task above"

---

## 4. Functions

### `handleAddTodo()`
Handles the add button press. Validates input, creates task object, updates state, clears input, dismisses keyboard.

```javascript
const handleAddTodo = () => {
  if (inputValue.trim() === '') {
    Alert.alert('oops', 'write something down first');
    return;
  }
  const newTodo = {
    id: Math.random().toString(),
    title: inputValue,
    completed: false,
    createdAt: new Date(),
  };
  setTodos([newTodo, ...todos]);
  setInputValue('');
  Keyboard.dismiss();
};
```

### `toggleTodo(id)`
Flips the `completed` boolean for a specific task using `.map()`.

```javascript
const toggleTodo = (id) => {
  setTodos(
    todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
};
```

### `deleteTodo(id)`
Shows a confirmation alert. If confirmed, removes the task using `.filter()`.

```javascript
const deleteTodo = (id) => {
  Alert.alert('delete?', 'you sure?', [
    { text: 'keep it' },
    {
      text: 'yeah delete',
      onPress: () => setTodos(todos.filter((todo) => todo.id !== id)),
      style: 'destructive',
    },
  ]);
};
```

### `renderTodo({ item })`
Renders each task item inside the FlatList. Shows checkbox, title, date, and delete button.

---

## 5. Color Palette

| Color | Hex Code | RGB | Used For |
|-------|----------|-----|----------|
| Purple | `#5B4C8A` | rgb(91, 76, 138) | Header background |
| Sage Green | `#7B9A7F` | rgb(123, 154, 127) | Buttons, checkboxes, stats, task border |
| Tan | `#D4A574` | rgb(212, 165, 116) | Accent (reserved) |
| Dark Gray | `#3C3C3C` | rgb(60, 60, 60) | Primary text |
| Off-white | `#F5F3F0` | rgb(245, 243, 240) | Page background, checkbox fill |
| White | `#FFFFFF` | rgb(255, 255, 255) | Cards, input, buttons text |
| Muted Gray | `#D1CCC7` | rgb(209, 204, 199) | Borders, placeholders, dates, delete icon |

### Why these colors?
- Purple gives it personality without being aggressive
- Sage green is calm and pairs well with purple
- Off-white background is easier on the eyes than pure white
- Muted gray for secondary elements keeps things clean

---

## 6. Fonts

| Property | Value |
|----------|-------|
| Font Family | System default (platform-optimized) |
| Weight 500 | Task titles |
| Weight 600 | Header title, empty state message, button text |
| Weight 700 | Stats numbers, checkmark |
| Sizes used | 11px, 12px, 13px, 15px, 18px, 24px, 28px, 60px |

No custom fonts were loaded. System fonts were used because they render faster, look native on each platform, and keep the app lightweight.

To add custom fonts later, follow: https://docs.expo.dev/develop/user-interface/fonts/

---

## 7. React Native Components Used

| Component | From | Purpose |
|-----------|------|---------|
| `View` | react-native | Container / layout |
| `Text` | react-native | Display text |
| `TextInput` | react-native | User input field |
| `TouchableOpacity` | react-native | Pressable buttons |
| `FlatList` | react-native | Scrollable task list |
| `SafeAreaView` | react-native | Safe area for notches |
| `StyleSheet` | react-native | Style definitions |
| `Keyboard` | react-native | Dismiss keyboard |
| `Alert` | react-native | Confirmation dialogs |

---

## 8. React Hooks Used

| Hook | Usage |
|------|-------|
| `useState` | Managing `todos` array and `inputValue` string |

---

## 9. Data Structure

Each task object:

```javascript
{
  id: "0.123456789",      // unique random string
  title: "buy groceries",  // user-entered text
  completed: false,        // boolean toggle
  createdAt: Date object   // auto-generated timestamp
}
```

---

## 10. User Interactions

| Action | What happens |
|--------|-------------|
| Type in input | `inputValue` state updates via `onChangeText` |
| Press "add" button | `handleAddTodo()` runs — validates, adds task, clears input |
| Press Enter on keyboard | Same as pressing "add" (via `onSubmitEditing`) |
| Tap checkbox | `toggleTodo()` flips `completed` to true/false |
| Tap ✕ button | `deleteTodo()` shows alert — deletes on confirm |

---

## 11. Styling Approach

- `StyleSheet.create()` for performance-optimized styles
- Flexbox for all layouts
- No shadows or elevation — uses simple borders instead
- `borderLeftWidth: 3` on task items for a subtle accent
- Consistent border radius of 4-8px
- Gap property for spacing between stat cards

---

## 12. File Structure

```
ToDoAppp/
├── ToDoAppp.js    # Main app source code (322 lines)
├── README.md      # Project overview and setup instructions
└── report.md      # This file — full project documentation
```

---

## 13. How to Test

1. Open https://snack.expo.dev/
2. Paste `ToDoAppp.js` content
3. Try these actions:
   - Add 3-4 tasks
   - Mark some as done
   - Check stats update correctly
   - Delete a task and confirm
   - Try adding empty task (should show alert)
   - Scroll when many tasks are added

---

## 14. Known Limitations

- Data is not saved — resets when app closes (no AsyncStorage)
- No task editing after creation
- No categories or priority levels
- No dark mode
- No animations

These could be added in future versions.

---

## 15. What I Learned

- How `useState` manages component state in React Native
- How `FlatList` efficiently renders scrollable lists
- How `TextInput` captures user input with `onChangeText`
- How `TouchableOpacity` provides touch feedback for buttons
- How `Alert.alert()` creates native confirmation dialogs
- How `StyleSheet.create()` optimizes styles
- How to structure a simple mobile app with clear separation of UI sections
