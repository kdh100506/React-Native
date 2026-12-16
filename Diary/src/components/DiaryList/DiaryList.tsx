import Diary from './Diary';
import { StyleSheet, View } from 'react-native';

export default function DiaryList() {
  return (
    <View style={styles.diarylist_container}>
      <Diary img="" title="테스트1" date="작성일"></Diary>
      <Diary img="" title="테스트2" date="작성일"></Diary>
      <Diary img="" title="테스트3" date="작성일"></Diary>
    </View>
  );
}

const styles = StyleSheet.create({
  diarylist_container: {
    width: '70%',
    maxWidth: 450,
    display: 'flex',
    gap: 30,
    paddingVertical: 30,
  },
});
