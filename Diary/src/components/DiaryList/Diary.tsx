import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

interface diaryProps {
  img: string;
  title: string;
  date: string;
}

export default function Diary({ img, title, date }: diaryProps) {
  return (
    <Pressable style={styles.diary_container}>
      <View>
        {Boolean(img) ? (
          <Image source={{ uri: img }} style={styles.image}></Image>
        ) : (
          <View style={[styles.image, styles.no_image]}>
            <Text style={styles.no_image_text}>이미지를 업로드해주세요.</Text>
          </View>
        )}
        <View style={styles.info_container}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  diary_container: {
    display: 'flex',
    gap: 10,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEF0F2',
    overflow: 'hidden',
  },

  image: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 125,
  },

  no_image: {
    backgroundColor: '#EEF0F2',
  },

  no_image_text: {
    fontSize: 16,
  },

  info_container: {
    display: 'flex',
    gap: 10,
    paddingHorizontal: 30,
    paddingVertical: 20,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  date: {
    fontSize: 13,
  },
});
