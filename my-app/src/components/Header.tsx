import { Image } from 'expo-image';
import { useNavigation, useRouter, type Href } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

interface HeaderProps {
  title: string;
  backFallback?: Href;
}

export default function Header({ title, backFallback }: HeaderProps) {
  const navigation = useNavigation();
  const router = useRouter();
  const [hovered, setHoverd] = useState(false);

  function handleBack() {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else if (backFallback) {
      router.replace(backFallback);
    }
  }

  return (
    <View style={styles.header}>
      <Pressable
        style={[styles.back, hovered && styles.hovered_back]}
        onHoverIn={() => setHoverd(true)}
        onHoverOut={() => setHoverd(false)}
        disabled={!backFallback && !navigation.canGoBack()}
        onPress={handleBack}
      >
        <Image
          source={require('../../assets/images/back_icon.svg')}
          style={styles.back_icon}
        ></Image>
      </Pressable>
      <Text style={styles.header_title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    width: '100%',
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingHorizontal: 10,
  },

  back: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    color: '#000',
    borderRadius: 10,
  },

  hovered_back: {
    backgroundColor: '#eee',
  },

  back_icon: {
    width: 30,
    height: 30,
  },

  header_title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
