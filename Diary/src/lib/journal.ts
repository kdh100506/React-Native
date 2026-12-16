import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';
import type { ImagePickerAsset } from 'expo-image-picker';
import { Platform } from 'react-native';

export type Entry = { title: string; body: string; photo?: string };
export type Entries = Record<string, Entry>;

const prefix = 'diary:entry:';

export function dateKey(date: Date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((part, index) => String(part).padStart(index === 0 ? 4 : 2, '0'))
    .join('-');
}

export async function loadEntries(): Promise<Entries> {
  const keys = (await AsyncStorage.getAllKeys()).filter(key => key.startsWith(prefix));
  if (!keys.length) return {};
  const pairs = await AsyncStorage.multiGet(keys);
  return Object.fromEntries(
    pairs.flatMap(([key, value]) => value ? [[key.slice(prefix.length), JSON.parse(value)]] : [])
  );
}

export function photoUri(photo: string) {
  return Platform.OS === 'web' ? photo : new File(Paths.document, photo).uri;
}

function removePhoto(photo?: string) {
  if (!photo || Platform.OS === 'web') return;
  try {
    const file = new File(Paths.document, photo);
    if (file.exists) file.delete();
  } catch (error) {
    console.warn('Could not remove diary photo', error);
  }
}

export async function saveEntry(date: string, entry: Entry, previous?: Entry, asset?: ImagePickerAsset) {
  let newPhoto: string | undefined;
  try {
    if (asset && Platform.OS === 'web') {
      if (!asset.file) throw new Error('Missing photo file');
      const file = asset.file;
      newPhoto = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
      });
    } else if (asset) {
      const extension = asset.uri.match(/\.([a-z0-9]+)(?:\?|$)/i)?.[1] ?? 'jpg';
      newPhoto = `diary-${date}-${Date.now()}.${extension}`;
      await new File(asset.uri).copy(new File(Paths.document, newPhoto));
    }

    const saved = { ...entry, photo: newPhoto ?? entry.photo };
    await AsyncStorage.setItem(prefix + date, JSON.stringify(saved));
    if (previous?.photo !== saved.photo) removePhoto(previous?.photo);
    return saved;
  } catch (error) {
    removePhoto(newPhoto);
    throw error;
  }
}

export async function deleteEntry(date: string, entry: Entry) {
  await AsyncStorage.removeItem(prefix + date);
  removePhoto(entry.photo);
}
