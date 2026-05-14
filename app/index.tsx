import * as ImagePicker from 'expo-image-picker'
import * as Location from 'expo-location'
import * as MediaLibrary from 'expo-media-library'
import React, { useState } from 'react'
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { supabase } from '../utils/supabase'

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

export default function Index() {
  const [image, setImage] = useState<ImagePicker.ImagePickerAsset | null>(null)
  const [coords, setCoords] = useState<Coordinates | null>(null)
  const [uploading, setUploading] = useState(false)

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
    try {
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Location permission is required.')
        return
      }

      const loc = await Location.getCurrentPositionAsync({})
      const latitude = loc.coords.latitude.toString()
      const longitude = loc.coords.longitude.toString()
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

      Alert.alert('Upload Successful', 'Photo and location saved to database.')
    } catch (error: any) {
      Alert.alert('Upload Failed', error?.message ?? 'Something went wrong.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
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

      <View style={styles.row}>
        <Pressable style={styles.btnSecondary} onPress={openCamera}>
          <Text style={styles.btnSecondaryText}>OPEN CAMERA</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary} onPress={openGallery}>
          <Text style={styles.btnSecondaryText}>OPEN GALLERY</Text>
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
        <View style={styles.actionGroup}>
          <Pressable style={styles.btnOutline} onPress={saveImage}>
            <Text style={styles.btnOutlineText}>SAVE IMAGE</Text>
          </Pressable>
          <Pressable
            style={[styles.btnPrimary, uploading && styles.btnDisabled]}
            onPress={uploadToSupabase}
            disabled={uploading}
          >
            {uploading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnPrimaryText}>UPLOAD TO SUPABASE</Text>
            )}
          </Pressable>
        </View>
      )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 40,
    backgroundColor: '#f5f7fb',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  previewContainer: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    backgroundColor: '#e5e7eb',
  },
  preview: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  placeholder: {
    width: '100%',
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  placeholderIcon: {
    fontSize: 40,
  },
  placeholderText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
    width: '100%',
  },
  coordsCard: {
    width: '100%',
    backgroundColor: '#e0f2fe',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    gap: 4,
  },
  coordsLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#0369a1',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  coordsText: {
    fontSize: 13,
    color: '#0c4a6e',
  },
  actionGroup: {
    width: '100%',
    gap: 10,
  },
  btnSecondary: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  btnSecondaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  btnOutline: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#0a7ea4',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnOutlineText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a7ea4',
  },
  btnPrimary: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  btnPrimaryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  btnDisabled: {
    opacity: 0.6,
  },
})
