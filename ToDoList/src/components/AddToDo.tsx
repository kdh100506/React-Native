import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

interface AddToDoProps {
  onCreate: (content: string) => void;
}

export default function AddToDo({ onCreate }: AddToDoProps) {
  const [content, setContent] = useState('');

  function submitTodo() {
    const trimmed = content.trim();
    if (!trimmed) return;

    onCreate(trimmed);
    setContent('');
  }

  return (
    <View style={styles.add_container}>
      <TextInput
        accessibilityLabel="새 할 일"
        placeholder="할 일을 추가하세요."
        style={styles.add_input_box}
        value={content}
        onChangeText={setContent}
        onSubmitEditing={submitTodo}
        returnKeyType="done"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="할 일 추가"
        style={styles.add_button}
        onPress={submitTodo}
      >
        <Image source={require('../../assets/images/add.svg')} style={styles.add_button_icon} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  add_container: {
    display: 'flex',
    flexDirection: 'row',
    width: '80%',
    gap: 10,
  },

  add_input_box: {
    flex: 1,
    height: 50,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
  },

  add_button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#006aff',
  },

  add_button_icon: {
    width: 30,
    height: 30,
  },
});
