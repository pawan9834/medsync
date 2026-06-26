import { StyleSheet } from 'react-native';

import { COLORS } from '../../../theme/colors';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 24, paddingBottom: 16 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  
  calendarStrip: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
    justifyContent: 'space-between',
  },
  dateCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dateCardActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  dateDay: { fontSize: 12, color: COLORS.textSecondary, marginBottom: 4 },
  dateDayActive: { color: COLORS.primaryLight },
  dateNumber: { fontSize: 18, fontWeight: '700', color: COLORS.text },
  dateNumberActive: { color: COLORS.surface },

  listContent: { paddingHorizontal: 24, paddingBottom: 40 },
  
  appointmentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  timeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  timeText: { fontSize: 14, fontWeight: '600', color: COLORS.text, marginLeft: 8 },
  
  patientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  patientName: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 2 },
  consultType: { fontSize: 13, color: COLORS.textSecondary },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  acceptBtn: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    marginRight: 8,
  },
  acceptBtnText: { color: COLORS.surface, fontWeight: '600', fontSize: 14 },
  rejectBtn: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.error,
    marginLeft: 8,
  },
  rejectBtnText: { color: COLORS.error, fontWeight: '600', fontSize: 14 },
});
