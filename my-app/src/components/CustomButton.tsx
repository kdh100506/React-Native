import { useNavigation, type NativeStackNavigationProp } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

type ButtonRoutes = {
  'sign-up': undefined;
};

interface CustomButtonProps {
  size: 'large' | 'medium' | 'small';
  type: 'primary' | 'secondary' | 'nagative' | 'goust' | 'text';
  content: string;
  nav?: keyof ButtonRoutes;
}

export default function CustomButton({ size, type, content, nav }: CustomButtonProps) {
  const navigation = useNavigation<NativeStackNavigationProp<ButtonRoutes>>();

  return (
    <Pressable
      style={[styles[size], styles[type]]}
      onPress={nav ? () => navigation.navigate(nav) : undefined}
    >
      <Text style={textStyles[type]}>{content}</Text>
    </Pressable>
  );
}

const textStyles = StyleSheet.create({
  primary: {
    color: '#fff',
  },

  secondary: {
    color: '#000',
  },

  nagative: {
    color: '#fff',
  },

  goust: {
    color: '#006eff',
  },

  text: {
    color: '#006eff',
  },
});

const styles = StyleSheet.create({
  large: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 20,
    width: 350,
    height: 60,
    borderRadius: 20,
  },

  medium: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 15,
    width: 300,
    height: 50,
    borderRadius: 15,
  },

  small: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 10,
    width: 250,
    height: 40,
    borderRadius: 10,
  },

  primary: {
    backgroundColor: '#006eff',
  },

  secondary: {
    backgroundColor: '#ddd',
    // color: '#000',
  },

  nagative: {
    backgroundColor: '#e20000',
    // color: '#fff',
  },

  goust: {
    borderWidth: 2,
    borderColor: '#006eff',
    // color: '#006eff',
  },

  text: {
    // color: '#006eff',
  },
});
