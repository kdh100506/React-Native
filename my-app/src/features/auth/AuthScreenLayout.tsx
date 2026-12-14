import Header from '@/components/Header';
import type { Href } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AuthScreenLayoutProps {
  title: string;
  backFallback?: Href;
  children: ReactNode;
}

export default function AuthScreenLayout({ title, backFallback, children }: AuthScreenLayoutProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header title={title} backFallback={backFallback} />
      <View style={styles.main}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#fff',
  },
  main: {
    flex: 1,
    padding: 50,
  },
});
