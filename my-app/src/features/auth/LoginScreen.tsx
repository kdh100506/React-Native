import { StyleSheet, Text, View } from 'react-native';
import CustomButton from '@/components/CustomButton';
import Input from '@/components/Input';
import PasswordInput from '@/components/PasswordInput';

import AuthScreenLayout from './AuthScreenLayout';

export default function LoginScreen() {
  return (
    <AuthScreenLayout title="Login">
      <View style={styles.login_container}>
        <Text style={styles.login_title}>Login</Text>
        <View style={styles.input_container}>
          <Input label="아이디" placeholder="아이디를 입력하세요."></Input>
          <PasswordInput label="비밀번호" placeholder="비밀번호를 입력하세요."></PasswordInput>
        </View>
        <View style={styles.button_container}>
          <CustomButton size="medium" type="primary" content="Login"></CustomButton>
          <CustomButton size="medium" type="goust" content="Sign Up" nav="sign-up" />
        </View>
      </View>
    </AuthScreenLayout>
  );
}

const styles = StyleSheet.create({
  login_container: {
    display: 'flex',
    alignItems: 'center',
    gap: 50,
  },

  input_container: {
    display: 'flex',
    gap: 20,
  },

  button_container: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },

  login_title: {
    fontSize: 30,
    fontWeight: 'bold',
  },
});
