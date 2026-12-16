import { StyleSheet, Text, View, Pressable } from 'react-native';
import Button from './Button';
import { useState } from 'react';

interface HeaderProps {
  leftButton: boolean;
  rightButton: boolean;
  title: string;
}

export default function Header({ leftButton, rightButton, title }: HeaderProps) {
  const [month, setMonth] = useState(() => {
    const today = new Date();
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const [selectedDate, setSelectedDate] = useState<string>();

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = month.getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  function moveMonth(offset: number) {
    setMonth((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }
  return (
    <View style={styles.header_container}>
      <Button type="secondary" size="medium" content="<" onPress={() => moveMonth(-1)}></Button>
      <Text style={styles.title}>
        {year}년 {monthIndex + 1}월
      </Text>
      <Button type="secondary" size="medium" content=">" onPress={() => moveMonth(1)}></Button>
    </View>
  );
}

const styles = StyleSheet.create({
  header_container: {
    width: '100%',
    paddingHorizontal: '15%',
    height: 70,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEF0F2',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    width: '70%',
    textAlign: 'center',
  },
});
