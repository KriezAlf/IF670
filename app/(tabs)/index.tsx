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
  Text,
  View,
} from 'react-native'
import { supabase } from '@/utils/supabase'
import { layout, typography, buttons, homeStyles } from '@/stylesheet'

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
})

async function notifyUploadResult(
  success: boolean,
  latitude: string,
  longitude: string,
  errorMessage?: string
) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: success ? 'Upload Berhasil' : 'Upload Gagal',
      body: success
        ? `Foto berhasil diunggah.\nLat: ${latitude}\nLng: ${longitude}`
        : `Gagal mengunggah foto.\n${errorMessage ?? 'Terjadi kesalahan.'}\nLat: ${latitude}\nLng: ${longitude}`,
      data: { latitude, longitude },
    },
    trigger: null,
  })
}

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

    const notificationListener = Notifications.addNotificationReceivedListener(() => {})
    const responseListener = Notifications.addNotificationResponseReceivedListener(() => {})

    return () => {
      notificationListener.remove()
      responseListener.remove()
    }
  }, [])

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

      await notifyUploadResult(true, latitude, longitude)
    } catch (error: any) {
      await notifyUploadResult(false, latitude, longitude, error?.message)
      Alert.alert('Upload Failed', error?.message ?? 'Something went wrong.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={[layout.scrollContent, homeStyles.background]}>
      <Text style={typography.title}>Photo Upload</Text>
      <Text style={typography.subtitle}>Take or select a photo to upload with location</Text>

      <View style={homeStyles.previewContainer}>
        {image ? (
          <Image source={{ uri: image.uri }} style={homeStyles.preview} />
        ) : (
          <View style={homeStyles.placeholder}>
            <Text style={homeStyles.placeholderIcon}>📷</Text>
            <Text style={homeStyles.placeholderText}>No image selected</Text>
          </View>
        )}
      </View>

      <View style={layout.row}>
        <Pressable style={buttons.secondary} onPress={openCamera}>
          <Text style={buttons.secondaryText}>OPEN CAMERA</Text>
        </Pressable>
        <Pressable style={buttons.secondary} onPress={openGallery}>
          <Text style={buttons.secondaryText}>OPEN GALLERY</Text>
        </Pressable>
      </View>

      {coords && (
        <View style={[layout.card, homeStyles.coordsCardColor]}>
          <Text style={[typography.label, homeStyles.coordsLabelColor]}>Location</Text>
          <Text style={[typography.caption, homeStyles.coordsText]}>Lat  {coords.latitude}</Text>
          <Text style={[typography.caption, homeStyles.coordsText]}>Lng  {coords.longitude}</Text>
        </View>
      )}

      {image && (
        <View style={layout.group}>
          <Pressable style={buttons.outline} onPress={saveImage}>
            <Text style={buttons.outlineText}>SAVE IMAGE</Text>
          </Pressable>
          <Pressable
            style={[buttons.primary, uploading && buttons.disabled]}
            onPress={uploadToSupabase}
            disabled={uploading}
          >
            {uploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={buttons.primaryText}>UPLOAD TO SUPABASE</Text>
            )}
          </Pressable>
        </View>
      )}
    </ScrollView>
  )
}
