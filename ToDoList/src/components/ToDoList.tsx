import { FlatList, StyleSheet } from 'react-native';
import ToDo from './ToDo';

export interface Todo {
  id: string;
  content: string;
  checked: boolean;
}

interface ToDoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
  onDelete: (id: string) => void;
}

export default function ToDoList({ todos, onToggle, onUpdate, onDelete }: ToDoListProps) {
  return (
    <FlatList
      style={styles.list}
      data={todos}
      keyExtractor={(todo) => todo.id}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => (
        <ToDo
          content={item.content}
          checked={item.checked}
          onToggle={() => onToggle(item.id)}
          onUpdate={(content) => onUpdate(item.id, content)}
          onDelete={() => onDelete(item.id)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    width: '80%',
  },
});
