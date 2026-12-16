import Ionicons from '@expo/vector-icons/Ionicons';
import * as ImagePicker from 'expo-image-picker';
import { useRef, useState } from 'react';
import {
  Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet,
  Text, TextInput, View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { deleteEntry, photoUri, saveEntry, type Entry } from '@/lib/journal';

type Props = {
  date: string;
  initial?: Entry;
  onClose: () => void;
  onDone: (entry?: Entry) => void;
};

export default function DiaryEditor({ date, initial, onClose, onDone }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [body, setBody] = useState(initial?.body ?? '');
  const [photo, setPhoto] = useState(initial?.photo);
  const [asset, setAsset] = useState<ImagePicker.ImagePickerAsset>();
  const [busy, setBusy] = useState(false);
  const [confirmation, setConfirmation] = useState<'delete' | 'discard'>();
  const [error, setError] = useState('');
  const pending = useRef(false);
  const preview = asset?.uri ?? (photo ? photoUri(photo) : undefined);
  const dirty = title !== (initial?.title ?? '') || body !== (initial?.body ?? '') ||
    photo !== initial?.photo || Boolean(asset);

  function close() {
    if (pending.current) return;
    if (dirty) setConfirmation('discard');
    else onClose();
  }

  async function run(action: () => Promise<void>, message: string) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError('');
    try {
      await action();
    } catch {
      setError(message);
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  function pickPhoto() {
    return run(async () => {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.8,
      });
      if (!result.canceled) setAsset(result.assets[0]);
    }, '사진을 열 수 없어요. 다른 사진을 선택해 주세요.');
  }

  function save() {
    if (!body.trim()) {
      setError('일기 내용을 입력해 주세요.');
      return;
    }
    return run(async () => {
      const entry = await saveEntry(date, { title: title.trim(), body: body.trim(), photo }, initial, asset);
      onDone(entry);
    }, '일기를 저장하지 못했어요. 저장 공간을 확인하고 다시 시도해 주세요.');
  }

  function remove() {
    if (!initial) return;
    setConfirmation(undefined);
    return run(async () => {
      await deleteEntry(date, initial);
      onDone();
    }, '일기를 삭제하지 못했어요. 다시 시도해 주세요.');
  }

  return (
    <Modal visible animationType="slide" onRequestClose={close}>
      <SafeAreaView style={styles.screen}>
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.page}>
            <View style={styles.toolbar}>
              <Pressable accessibilityRole="button" accessibilityLabel="닫기" style={styles.iconButton} onPress={close}>
                <Ionicons name="close" size={25} color="#224333" />
              </Pressable>
              <Text style={styles.date}>{date.replaceAll('-', '. ')}</Text>
              <Pressable accessibilityRole="button" disabled={busy} style={styles.primary} onPress={save}>
                <Text style={styles.primaryText}>저장</Text>
              </Pressable>
            </View>
            {confirmation && (
              <View style={styles.confirm}>
                <Text style={styles.date}>{confirmation === 'delete' ? '이 일기를 삭제할까요?' : '작성 중인 변경 내용을 버릴까요?'}</Text>
                <View style={styles.actions}>
                  <Pressable accessibilityRole="button" style={styles.secondary} onPress={() => setConfirmation(undefined)}>
                    <Text style={styles.actionText}>계속 작성</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" disabled={busy} style={styles.secondary} onPress={confirmation === 'delete' ? remove : onClose}>
                    <Text style={styles.danger}>{confirmation === 'delete' ? '삭제하기' : '변경 버리기'}</Text>
                  </Pressable>
                </View>
              </View>
            )}
            <Text style={styles.heading}>{initial ? '일기 수정' : '새 일기'}</Text>
            <View style={styles.paper}>
              <TextInput
                accessibilityLabel="제목" placeholder="제목 (선택)" placeholderTextColor="#65736a"
                maxLength={100} value={title} onChangeText={setTitle} editable={!busy} style={styles.title}
              />
              <TextInput
                accessibilityLabel="일기 내용" placeholder="오늘은 어떤 하루였나요?" placeholderTextColor="#65736a"
                multiline value={body} onChangeText={setBody} editable={!busy} style={styles.body}
              />
            </View>
            {preview && <Image accessibilityLabel="일기 사진" source={{ uri: preview }} style={styles.photo} />}
            <View style={styles.actions}>
              <Pressable accessibilityRole="button" accessibilityLabel={preview ? "사진 바꾸기" : "사진 첨부"} disabled={busy} style={styles.secondary} onPress={pickPhoto}>
                <Ionicons name="image-outline" size={19} color="#244436" />
                <Text style={styles.actionText}>{preview ? '사진 바꾸기' : '사진 첨부'}</Text>
              </Pressable>
              {preview && (
                <Pressable accessibilityRole="button" disabled={busy} style={styles.secondary} onPress={() => { setAsset(undefined); setPhoto(undefined); }}>
                  <Text style={styles.actionText}>사진 제거</Text>
                </Pressable>
              )}
            </View>
            {error ? <Text accessibilityRole="alert" style={styles.danger}>{error}</Text> : null}
            {initial && (
              <Pressable accessibilityRole="button" accessibilityLabel="일기 삭제" disabled={busy} style={styles.secondary} onPress={() => setConfirmation('delete')}>
                <Ionicons name="trash-outline" size={18} color="#a04437" />
                <Text style={styles.danger}>일기 삭제</Text>
              </Pressable>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f6f5ed' },
  page: { width: '100%', maxWidth: 600, alignSelf: 'center', padding: 22, paddingBottom: 44, gap: 18 },
  toolbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  iconButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center' },
  date: { color: '#425a4a', fontSize: 15, fontWeight: '700' },
  primary: { paddingHorizontal: 19, minHeight: 44, justifyContent: 'center', borderRadius: 14, backgroundColor: '#28523c' },
  primaryText: { color: '#fff', fontWeight: '700' },
  heading: { color: '#193a2b', fontSize: 30, fontWeight: '800' },
  paper: { backgroundColor: '#fffefa', borderColor: '#e6e5da', borderWidth: 1, borderRadius: 20, paddingHorizontal: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#193a2b', paddingVertical: 16, borderBottomWidth: 1, borderColor: '#e6e5da' },
  body: { fontSize: 17, lineHeight: 26, minHeight: 180, textAlignVertical: 'top', color: '#233c2e', paddingVertical: 14 },
  photo: { width: '100%', height: 220, borderRadius: 18, backgroundColor: '#e4e9db' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  secondary: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 13, minHeight: 44, alignSelf: 'flex-start', borderRadius: 14, backgroundColor: '#e8ebdf' },
  actionText: { color: '#244436', fontWeight: '700' },
  danger: { color: '#a04437', fontWeight: '700' },
  confirm: { gap: 12, backgroundColor: '#fffefa', borderRadius: 14, padding: 14 },
});
