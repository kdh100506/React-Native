import { Pressable, Text, StyleSheet } from 'react-native';

interface ButtonProps {
  type: 'primary' | 'secondary' | 'danger' | 'ghost' | 'text';
  size: 'large' | 'medium' | 'small';
  content: string;
  onPress: any;
}

export default function Button({ type, size, content, onPress }: ButtonProps) {
  return (
    <Pressable style={[buttonStyles[type], buttonStyles[size]]} onPress={()=>onPress()}>
      <Text style={[buttonContentStyles[type], buttonContentStyles[size]]}>{content}</Text>
    </Pressable>
  );
}

const buttonStyles = StyleSheet.create({
  primary: {
    backgroundColor: '#3555B0',
  },

  secondary: {
    backgroundColor: '#EEF0F2',
  },

  danger: {
    backgroundColor: '#C8323B',
  },

  ghost: {
    borderWidth: 2,
    borderColor: '#3555B0',
  },

  text: {},

  large: {
    borderRadius: 12,
    paddingHorizontal: 20,
    height: 48,
    display: 'flex',
    justifyContent: 'center',
  },

  medium: {
    borderRadius: 10,
    paddingHorizontal: 16,
    height: 40,
    display: 'flex',
    justifyContent: 'center',
  },

  small: {
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 32,
    display: 'flex',
    justifyContent: 'center',
  },
});

const buttonContentStyles = StyleSheet.create({
  primary: {
    color: '#E8EDF8',
  },

  secondary: {
    color: '#4D545C',
  },

  danger: {
    color: '#FBE9EA',
  },

  ghost: {
    color: '#3555B0',
  },

  text: {
    color: '#3555B0',
  },

  large: {
    fontSize: 16,
    fontWeight: 700,
  },

  medium: {
    fontSize: 14,
    fontWeight: 600,
  },

  small: {
    fontSize: 13,
    fontWeight: 500,
  },
});
