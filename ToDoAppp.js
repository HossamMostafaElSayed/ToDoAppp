import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Keyboard,
  Alert,
} from 'react-native';

// Simple, natural colors
const COLORS = {
  primary: '#5B4C8A',      // Purple
  secondary: '#7B9A7F',    // Sage Green
  accent: '#D4A574',       // Tan
  dark: '#3C3C3C',         // Dark Gray
  light: '#F5F3F0',        // Off-white
  white: '#FFFFFF',
  border: '#D1CCC7',       // Muted gray
};

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  // Add task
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

  // Toggle done
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete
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

  // Render item
  const renderTodo = ({ item }) => (
    <View style={styles.todoItem}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => toggleTodo(item.id)}
      >
        {item.completed && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>

      <View style={styles.todoText}>
        <Text
          style={[
            styles.title,
            item.completed && styles.titleDone,
          ]}
        >
          {item.title}
        </Text>
        <Text style={styles.date}>
          {item.createdAt.toLocaleDateString()}
        </Text>
      </View>

      <TouchableOpacity onPress={() => deleteTodo(item.id)}>
        <Text style={styles.delete}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title2}>my to do list</Text>
        <Text style={styles.count}>{todos.length} things</Text>
      </View>

      {/* Input */}
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="add something..."
          placeholderTextColor={COLORS.border}
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={handleAddTodo}
          multiline
        />
        <TouchableOpacity style={styles.btn} onPress={handleAddTodo}>
          <Text style={styles.btnText}>add</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      {todos.length > 0 && (
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>
              {todos.filter((t) => t.completed).length}
            </Text>
            <Text style={styles.statLabel}>done</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>
              {todos.filter((t) => !t.completed).length}
            </Text>
            <Text style={styles.statLabel}>to do</Text>
          </View>
        </View>
      )}

      {/* List */}
      {todos.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>📌</Text>
          <Text style={styles.emptyMsg}>nothing here yet</Text>
          <Text style={styles.emptySub}>add a task above</Text>
        </View>
      ) : (
        <FlatList
          data={todos}
          renderItem={renderTodo}
          keyExtractor={(item) => item.id}
          scrollEnabled={true}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.light,
  },

  // Header
  header: {
    backgroundColor: COLORS.primary,
    paddingLeft: 20,
    paddingRight: 20,
    paddingTop: 20,
    paddingBottom: 25,
    marginBottom: 20,
  },
  title2: {
    fontSize: 28,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 3,
  },
  count: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.75)',
  },

  // Input
  inputBox: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginBottom: 20,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    alignItems: 'flex-end',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.dark,
    paddingVertical: 10,
    paddingRight: 10,
    maxHeight: 80,
  },
  btn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.secondary,
    borderRadius: 6,
  },
  btnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },

  // Stats
  stats: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 20,
    gap: 15,
  },
  stat: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.secondary,
    marginBottom: 3,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.border,
  },

  // Todo Item
  todoItem: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    marginHorizontal: 15,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderLeftWidth: 3,
    borderLeftColor: COLORS.secondary,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    backgroundColor: COLORS.light,
  },
  check: {
    color: COLORS.secondary,
    fontSize: 14,
    fontWeight: '700',
  },
  todoText: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.dark,
    marginBottom: 3,
  },
  titleDone: {
    textDecorationLine: 'line-through',
    color: COLORS.border,
  },
  date: {
    fontSize: 11,
    color: COLORS.border,
  },
  delete: {
    fontSize: 18,
    color: COLORS.border,
    marginLeft: 8,
  },

  // Empty
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyText: {
    fontSize: 60,
    marginBottom: 15,
  },
  emptyMsg: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.dark,
    marginBottom: 5,
  },
  emptySub: {
    fontSize: 13,
    color: COLORS.border,
  },
});
