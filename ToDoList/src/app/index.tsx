import AddToDo from '@/components/AddToDo';
import ToDoList, { type Todo } from '@/components/ToDoList';
import { useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const nextId = useRef(0);

  function createTodo(content: string) {
    const todo = { id: String(nextId.current++), content, checked: false };
    setTodos((previous) => [...previous, todo]);
  }

  function toggleTodo(id: string) {
    setTodos((previous) =>
      previous.map((todo) => (todo.id === id ? { ...todo, checked: !todo.checked } : todo)),
    );
  }

  function updateTodo(id: string, content: string) {
    setTodos((previous) => previous.map((todo) => (todo.id === id ? { ...todo, content } : todo)));
  }

  function deleteTodo(id: string) {
    setTodos((previous) => previous.filter((todo) => todo.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To Do List</Text>
      <AddToDo onCreate={createTodo} />
      <ToDoList todos={todos} onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 100,
    flex: 1,
    alignItems: 'center',
    gap: 50,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
  },
});
