import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { dateKey, type Entries } from '@/lib/journal';

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

type Props = {
  month: Date;
  selected: string;
  today: string;
  entries: Entries;
  onMonth: (offset: number) => void;
  onSelect: (date: Date) => void;
};

export default function DiaryCalendar({ month, selected, today, entries, onMonth, onSelect }: Props) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();

  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Text style={styles.month}>{year}년 {monthIndex + 1}월</Text>
        <View style={styles.row}>
          <Pressable accessibilityRole="button" accessibilityLabel="이전 달" style={styles.arrow} onPress={() => onMonth(-1)}>
            <Ionicons name="chevron-back" size={21} color="#244436" />
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="다음 달" style={styles.arrow} onPress={() => onMonth(1)}>
            <Ionicons name="chevron-forward" size={21} color="#244436" />
          </Pressable>
        </View>
      </View>
      <View style={styles.row}>
        {weekdays.map((day, index) => (
          <Text key={day} style={[styles.weekday, index === 0 && styles.sunday]}>{day}</Text>
        ))}
      </View>
      {Array.from({ length: Math.ceil((firstWeekday + days) / 7) }, (_, week) => (
        <View key={week} style={styles.row}>
          {weekdays.map((_, column) => {
            const day = week * 7 + column - firstWeekday + 1;
            if (day < 1 || day > days) return <View key={column} style={styles.cell} />;
            const date = new Date(year, monthIndex, day);
            const key = dateKey(date);
            const active = key === selected;
            const hasEntry = Boolean(entries[key]);

            return (
              <Pressable
                key={column}
                style={styles.cell}
                accessibilityRole="button"
                accessibilityLabel={`${monthIndex + 1}월 ${day}일${hasEntry ? ', 일기 있음' : ''}`}
                accessibilityState={{ selected: active }}
                onPress={() => onSelect(date)}
              >
                <View style={[styles.day, key === today && styles.today, active && styles.active]}>
                  <Text style={[styles.dayText, column === 0 && styles.sunday, active && styles.activeText]}>{day}</Text>
                  {hasEntry && <View style={[styles.dot, active && styles.activeDot]} />}
                </View>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fffefa', borderColor: '#e6e5da', borderWidth: 1, borderRadius: 24, padding: 16 },
  heading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, paddingLeft: 5 },
  month: { color: '#193a2b', fontSize: 22, fontWeight: '800' },
  row: { flexDirection: 'row' },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  weekday: { flex: 1, textAlign: 'center', color: '#59685f', paddingVertical: 9, fontWeight: '600' },
  cell: { flex: 1, minHeight: 46, alignItems: 'center', justifyContent: 'center' },
  day: { width: '92%', maxWidth: 40, minHeight: 38, borderRadius: 14, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  today: { borderColor: '#9baa8f' },
  active: { backgroundColor: '#28523c', borderColor: '#28523c' },
  dayText: { color: '#253a2c', fontSize: 15, fontWeight: '600' },
  sunday: { color: '#aa5145' },
  activeText: { color: '#fff' },
  dot: { position: 'absolute', bottom: 4, width: 4, height: 4, borderRadius: 2, backgroundColor: '#568443' },
  activeDot: { backgroundColor: '#d4e9ab' },
});
