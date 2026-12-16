import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import DiaryCalendar from '@/components/DiaryCalendar';
import DiaryEditor from '@/components/DiaryEditor';
import { dateKey, loadEntries, photoUri, type Entries, type Entry } from '@/lib/journal';

const dateLabel = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', weekday: 'short' });

export default function Index() {
  const [selected, setSelected] = useState(() => new Date());
  const [month, setMonth] = useState(selected);
  const [entries, setEntries] = useState<Entries>();
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [editing, setEditing] = useState(false);
  const key = dateKey(selected);
  const today = dateKey(new Date());
  const entry = entries?.[key];

  useEffect(() => {
    let active = true;
    loadEntries()
      .then(result => { if (active) setEntries(result); })
      .catch(() => { if (active) setLoadError(true); });
    return () => { active = false; };
  }, [attempt]);

  function select(date: Date) {
    setSelected(date);
    setMonth(date);
  }

  function moveMonth(offset: number) {
    const next = new Date(month.getFullYear(), month.getMonth() + offset, 1);
    const last = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(selected.getDate(), last));
    select(next);
  }

  function finish(saved?: Entry) {
    setEntries(current => {
      const next = { ...current };
      if (saved) next[key] = saved;
      else delete next[key];
      return next;
    });
    setEditing(false);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.masthead}>
          <View style={styles.brand}>
            <View style={styles.brandIcon}><Ionicons name="book-outline" size={23} color="#fffefa" /></View>
            <Text accessibilityRole="header" style={styles.heading}>나의 일기</Text>
          </View>
          <Pressable accessibilityRole="button" style={styles.today} onPress={() => select(new Date())}>
            <Text style={styles.todayText}>오늘</Text>
          </Pressable>
        </View>

        <DiaryCalendar month={month} selected={key} today={today} entries={entries ?? {}} onMonth={moveMonth} onSelect={select} />

        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>{dateLabel.format(selected)}</Text>
          {entries && (
            <Pressable accessibilityRole="button" accessibilityLabel={entry ? "수정" : "일기 쓰기"} style={styles.write} onPress={() => setEditing(true)}>
              <Ionicons name={entry ? 'create-outline' : 'add'} size={19} color="#fff" />
              <Text style={styles.writeText}>{entry ? '수정' : '일기 쓰기'}</Text>
            </Pressable>
          )}
        </View>

        {loadError ? (
          <View style={styles.empty}>
            <Text accessibilityRole="alert" style={styles.emptyText}>일기를 불러오지 못했어요.</Text>
            <Pressable accessibilityRole="button" style={styles.today} onPress={() => { setLoadError(false); setAttempt(value => value + 1); }}>
              <Text style={styles.todayText}>다시 시도</Text>
            </Pressable>
          </View>
        ) : !entries ? (
          <ActivityIndicator accessibilityLabel="일기 불러오는 중" color="#28523c" />
        ) : entry ? (
          <View style={styles.entry}>
            {entry.photo && <Image accessibilityLabel="일기 사진" source={{ uri: photoUri(entry.photo) }} style={styles.photo} />}
            <View style={styles.entryText}>
              {entry.title ? <Text style={styles.entryTitle}>{entry.title}</Text> : null}
              <Text selectable style={styles.body}>{entry.body}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.empty}>
            <View style={styles.emptyIcon}><Ionicons name="document-text-outline" size={24} color="#56715b" /></View>
            <Text style={styles.emptyText}>이날의 일기가 아직 없어요.</Text>
          </View>
        )}
      </ScrollView>
      {editing && <DiaryEditor date={key} initial={entry} onClose={() => setEditing(false)} onDone={finish} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f5ed' },
  page: { width: '100%', maxWidth: 600, alignSelf: 'center', padding: 22, paddingBottom: 44, gap: 18 },
  masthead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  brandIcon: { width: 43, height: 43, borderRadius: 15, backgroundColor: '#28523c', alignItems: 'center', justifyContent: 'center' },
  heading: { color: '#193a2b', fontSize: 29, fontWeight: '800' },
  today: { minHeight: 44, paddingHorizontal: 15, justifyContent: 'center', borderRadius: 14, backgroundColor: '#e8ebdf' },
  todayText: { color: '#28523c', fontWeight: '700' },
  section: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#193a2b', fontSize: 20, fontWeight: '800' },
  write: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 14, borderRadius: 14, backgroundColor: '#28523c' },
  writeText: { color: '#fff', fontWeight: '700' },
  empty: { alignItems: 'center', gap: 12, backgroundColor: '#eeefe4', borderRadius: 20, padding: 28 },
  emptyIcon: { width: 46, height: 46, borderRadius: 16, backgroundColor: '#e1e8d9', alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#4c6050', fontSize: 15 },
  entry: { borderRadius: 20, borderWidth: 1, borderColor: '#e6e5da', overflow: 'hidden', backgroundColor: '#fffefa' },
  entryText: { padding: 18, gap: 10 },
  entryTitle: { color: '#193a2b', fontSize: 20, fontWeight: '800' },
  body: { color: '#2c4135', fontSize: 16, lineHeight: 25 },
  photo: { width: '100%', height: 220, backgroundColor: '#e4e9db' },
});
