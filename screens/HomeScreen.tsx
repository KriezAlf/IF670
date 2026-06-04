import * as ImagePicker from 'expo-image-picker'
import * as Location from 'expo-location'
import * as MediaLibrary from 'expo-media-library'
import * as Notifications from 'expo-notifications'
import React, { useState, useEffect } from 'react'
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { useSelector } from 'react-redux'
import { supabase } from '../utils/supabase'
import { useAppDispatch } from '../store/hooks'
import { dbSuccess, dbFail, notificationSuccess, notificationFail } from '../store/uploadStats.slice'
import type { RootState } from '../store/store'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
})

type Coordinates = {
  latitude: string
  longitude: string
}

function decode(base64: string): ArrayBuffer {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes.buffer
}

export default function HomeScreen() {
  const dispatch = useAppDispatch()
  const stats = useSelector((state: RootState) => state.uploadStats)

  const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null)
  const [coords, setCoords] = useState<Coordinates | null>(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    async function setup() {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'default',
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: '#FF231F7C',
        })
      }
      await Notifications.requestPermissionsAsync()
    }
    setup()

    const notifListener = Notifications.addNotificationReceivedListener(() => {})
    const responseListener = Notifications.addNotificationResponseReceivedListener(() => {})

    return () => {
      notifListener.remove()
      responseListener.remove()
    }
  }, [])

  const sendNotification = async (success: boolean, latitude: string, longitude: string, errorMessage?: string) => {
    const { db, notification } = stats
    const dbSuccessCount = success ? db.success + 1 : db.success
    const dbFailCount = success ? db.fail : db.fail + 1

    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: success ? 'Upload Berhasil' : 'Upload Gagal',
          body: success
            ? `Lat: ${latitude}, Lng: ${longitude}\nDB: ${dbSuccessCount} successful, ${dbFailCount} unsuccessful`
            : `${errorMessage ?? 'Terjadi kesalahan.'}\nLat: ${latitude}, Lng: ${longitude}\nDB: ${dbSuccessCount} successful, ${dbFailCount} unsuccessful`,
          data: { latitude, longitude },
        },
        trigger: null,
      })
      dispatch(notificationSuccess())
    } catch {
      dispatch(notificationFail())
    }
  }

  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Camera permission is required.')
      return
    }
    const result = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 1, base64: true })
    if (!result.canceled) setImage(result.assets[0])
  }

  const openGallery = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Gallery permission is required.')
      return
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1, base64: true })
    if (!result.canceled) setImage(result.assets[0])
  }

  const saveImage = async () => {
    if (!image) return
    const { status } = await MediaLibrary.requestPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'Media library permission is required.')
      return
    }
    await MediaLibrary.saveToLibraryAsync(image.uri)
    Alert.alert('Saved', 'Image saved to gallery.')
  }

  const uploadToSupabase = async () => {
    if (!image) return
    setUploading(true)
    let latitude = ''
    let longitude = ''
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required.')
        return
      }

      const loc = await Location.getCurrentPositionAsync({})
      latitude = loc.coords.latitude.toString()
      longitude = loc.coords.longitude.toString()
      setCoords({ latitude, longitude })

      if (!image.base64) throw new Error('Image base64 data is not available.')

      const timestamp = Date.now()
      const path = `camera/photo-${timestamp}.jpeg`
      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(path, decode(image.base64), { contentType: 'image/jpeg' })

      if (uploadError) throw uploadError

      const { data: urlData } = supabase.storage.from('images').getPublicUrl(path)
      const image_url = urlData.publicUrl

      const { error: insertError } = await supabase
        .from('photo')
        .insert([{ latitude, longitude, image_url }])

      if (insertError) throw insertError

      dispatch(dbSuccess())
      await sendNotification(true, latitude, longitude)
    } catch (error: any) {
      dispatch(dbFail())
      await sendNotification(false, latitude, longitude, error?.message)
      Alert.alert('Upload Failed', error?.message ?? 'Something went wrong.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.title}>Photo Upload</Text>
      <Text style={styles.subtitle}>Take or select a photo to upload with location</Text>

      <View style={styles.previewContainer}>
        {image ? (
          <Image source={{ uri: image.uri }} style={styles.preview} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>📷</Text>
            <Text style={styles.placeholderText}>No image selected</Text>
          </View>
        )}
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Upload Stats</Text>
        <Text style={styles.statsText}>DB: {stats.db.success} successful, {stats.db.fail} unsuccessful</Text>
        <Text style={styles.statsText}>Notif: {stats.notification.success} successful, {stats.notification.fail} unsuccessful</Text>
      </View>

      <View style={styles.row}>
        <Pressable style={styles.secondaryBtn} onPress={openCamera}>
          <Text style={styles.secondaryBtnText}>OPEN CAMERA</Text>
        </Pressable>
        <Pressable style={styles.secondaryBtn} onPress={openGallery}>
          <Text style={styles.secondaryBtnText}>OPEN GALLERY</Text>
        </Pressable>
      </View>

      {coords && (
        <View style={styles.coordsCard}>
          <Text style={styles.coordsLabel}>Location</Text>
          <Text style={styles.coordsText}>Lat  {coords.latitude}</Text>
          <Text style={styles.coordsText}>Lng  {coords.longitude}</Text>
        </View>
      )}

      {image && (
        <View style={styles.group}>
          <Pressable style={styles.outlineBtn} onPress={saveImage}>
            <Text style={styles.outlineBtnText}>SAVE IMAGE</Text>
          </Pressable>
          <Pressable
            style={[styles.primaryBtn, uploading && styles.disabledBtn]}
            onPress={uploadToSupabase}
            disabled={uploading}
          >
            {uploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.primaryBtnText}>UPLOAD TO SUPABASE</Text>
            )}
          </Pressable>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20 },
  previewContainer: { alignItems: 'center', marginBottom: 16 },
  preview: { width: 280, height: 280, borderRadius: 12 },
  placeholder: { width: 280, height: 280, borderRadius: 12, backgroundColor: '#e0e0e0', alignItems: 'center', justifyContent: 'center' },
  placeholderIcon: { fontSize: 48 },
  placeholderText: { color: '#999', marginTop: 8 },
  statsCard: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 16, elevation: 2 },
  statsTitle: { fontWeight: '600', marginBottom: 6, fontSize: 14 },
  statsText: { fontSize: 13, color: '#444', marginBottom: 2 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  secondaryBtn: { flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#e3f2fd', alignItems: 'center' },
  secondaryBtnText: { color: '#1565c0', fontWeight: '600', fontSize: 13 },
  coordsCard: { backgroundColor: '#e8f5e9', borderRadius: 10, padding: 12, marginBottom: 16 },
  coordsLabel: { fontWeight: '600', color: '#2e7d32', marginBottom: 4 },
  coordsText: { color: '#1b5e20', fontSize: 13 },
  group: { gap: 10 },
  outlineBtn: { padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#1565c0', alignItems: 'center' },
  outlineBtnText: { color: '#1565c0', fontWeight: '600' },
  primaryBtn: { padding: 14, borderRadius: 8, backgroundColor: '#1565c0', alignItems: 'center' },
  primaryBtnText: { color: '#fff', fontWeight: '600' },
  disabledBtn: { opacity: 0.5 },
})
