import { TextInput, View, Text, StyleSheet } from 'react-native';

interface InputProps {
  size: 'large' | 'medium' | 'small';
  label: string;
}

export default function Input({ size, label }: InputProps) {
  <View>
    <Text>{label}</Text>
    <TextInput></TextInput>
  </View>;
}

const styles = StyleSheet.create({
  input_container: {
    display: 'flex',
    gap: 5,
  },

  label: {
    fontSize: 16,
  },
});
