import { StyleSheet } from 'react-native';

import { COLORS } from '../../../theme/colors';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 24, paddingBottom: 16 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  
  // Segmented Control
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    marginHorizontal: 24,
    borderRadius: 12,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: { backgroundColor: COLORS.primaryLight },
  tabText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
  tabTextActive: { color: COLORS.primary },

  // List
  listContent: { paddingHorizontal: 24, paddingBottom: 120 },
  
  // Card
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  doctorInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  doctorName: { fontSize: 16, fontWeight: '700', color: COLORS.text },
  specialty: { fontSize: 14, color: COLORS.textSecondary },
  statusBadge: {
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
  },
  statusText: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  
  // Date/Time row
  dateTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginBottom: 16,
  },
  dateTimeItem: { flexDirection: 'row', alignItems: 'center' },
  dateTimeText: { marginLeft: 8, fontSize: 14, color: COLORS.text, fontWeight: '500' },
  
  // Action Buttons
  actionRow: { flexDirection: 'row', justifyContent: 'space-between' },
  actionButton: {
    flex: 1, paddingVertical: 10, borderRadius: 8,
    alignItems: 'center', borderWidth: 1,
  },
  rescheduleBtn: { borderColor: COLORS.primary, marginRight: 8 },
  rescheduleText: { color: COLORS.primary, fontWeight: '600', fontSize: 14 },
  cancelBtn: { borderColor: COLORS.error, marginLeft: 8, backgroundColor: COLORS.errorLight },
  cancelText: { color: COLORS.error, fontWeight: '600', fontSize: 14 },

  // Book Button (Sticky Bottom)
  bookButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0, right: 0,
    padding: 24,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  bookButton: {
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookButtonText: { color: COLORS.surface, fontSize: 16, fontWeight: '700' },
});
