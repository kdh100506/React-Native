import { StyleSheet, Text, TextInput, View } from 'react-native';

interface InputProps {
  label: string;
  placeholder: string;
}

export default function PasswordInput({ label, placeholder }: InputProps) {
  return (
    <View style={styles.input_container}>
      <Text style={styles.input_label}>{label}</Text>
      <TextInput placeholder={placeholder} style={styles.input_box} secureTextEntry></TextInput>
    </View>
  );
}

const styles = StyleSheet.create({
  input_container: {
    display: 'flex',
    gap: 5,
  },

  input_label: {
    paddingLeft: 7.5,
  },

  input_box: {
    width: 300,
    height: 50,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 15,
  },
});
