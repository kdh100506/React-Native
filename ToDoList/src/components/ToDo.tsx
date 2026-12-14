import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

interface ToDoProps {
  content: string;
  checked: boolean;
  onToggle: () => void;
  onUpdate: (content: string) => void;
  onDelete: () => void;
}

export default function ToDo({ content, checked, onToggle, onUpdate, onDelete }: ToDoProps) {
  const [draft, setDraft] = useState<string | null>(null);

  function saveEdit() {
    const trimmed = draft?.trim();
    if (!trimmed) return;

    onUpdate(trimmed);
    setDraft(null);
  }

  return (
    <View style={[styles.todo_container, checked && styles.disabled]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={content}
        accessibilityState={{ checked }}
        style={checked ? styles.checked : styles.no_checked}
        onPress={onToggle}
      >
        {checked && (
          <Image
            source={require('../../assets/images/check.svg')}
            style={styles.checked_icon}
            tintColor="#fff"
          />
        )}
      </Pressable>
      {draft === null ? (
        <>
          <Text style={[styles.todo_text, checked && styles.disabled_text]}>{content}</Text>
          <Pressable
            accessibilityRole="button"
            style={styles.action}
            onPress={() => setDraft(content)}
          >
            <Text style={[styles.action_text, checked ? styles.disabled_action : undefined]}>
              수정
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            style={[styles.action, checked ? styles.disabled_action : undefined]}
            onPress={onDelete}
          >
            <Text style={[styles.delete_text, checked ? styles.disabled_action : undefined]}>
              삭제
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <TextInput
            accessibilityLabel="할 일 수정"
            autoFocus
            style={styles.edit_input}
            value={draft}
            onChangeText={setDraft}
            onSubmitEditing={saveEdit}
            returnKeyType="done"
          />
          <Pressable
            accessibilityRole="button"
            style={styles.action}
            onPress={saveEdit}
            disabled={!draft.trim()}
          >
            <Text style={styles.action_text}>저장</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            style={styles.action}
            onPress={() => setDraft(null)}
          >
            <Text>취소</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  disabled: {
    backgroundColor: '#eee',
  },

  todo_container: {
    paddingHorizontal: 20,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    width: '100%',
    minHeight: 60,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },

  checked: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#006aff',
    borderRadius: 10,
  },

  no_checked: {
    width: 25,
    height: 25,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#eee',
    borderRadius: 10,
  },

  checked_icon: {
    width: 20,
    height: 20,
  },

  todo_text: {
    flex: 1,
    fontSize: 15,
  },

  edit_input: {
    flex: 1,
    minWidth: 0,
    height: 40,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },

  action: {
    paddingVertical: 8,
  },

  action_text: {
    color: '#0055cc',
  },

  delete_text: {
    color: '#b42318',
  },

  disabled_action: {
    color: '#999',
    cursor: 'not-allowed',
  },

  disabled_text: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
});
