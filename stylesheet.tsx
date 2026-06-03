import { StyleSheet } from 'react-native'

export const layout = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 40,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 16,
  },
  group: {
    width: '100%',
    gap: 10,
  },
  card: {
    width: '100%',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
})

export const typography = StyleSheet.create({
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
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  caption: {
    fontSize: 13,
  },
})

export const buttons = StyleSheet.create({
  primary: {
    backgroundColor: '#0a7ea4',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  secondary: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  secondaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  outline: {
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: '#0a7ea4',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  outlineText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0a7ea4',
  },
  disabled: {
    opacity: 0.6,
  },
})

export const homeStyles = StyleSheet.create({
  background: {
    backgroundColor: '#f5f7fb',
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
  coordsCardColor: {
    backgroundColor: '#e0f2fe',
    gap: 4,
  },
  coordsLabelColor: {
    color: '#0369a1',
  },
  coordsText: {
    color: '#0c4a6e',
  },
})

export const modalStyles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
})
