import { StyleSheet } from 'react-native';

import { COLORS } from '../../../theme/colors';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  scrollViewContent: { paddingBottom: 24 },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  greeting: { fontSize: 16, color: COLORS.textSecondary, marginBottom: 4 },
  userName: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  avatarContainer: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
  },
  
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: 16,
    marginRight: 16,
  },
  statCardSecondary: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: 0,
  },
  statValue: { fontSize: 28, fontWeight: '700', color: COLORS.surface, marginBottom: 4 },
  statValueSec: { color: COLORS.primary },
  statLabel: { fontSize: 13, color: COLORS.primaryLight, fontWeight: '500' },
  statLabelSec: { color: COLORS.textSecondary },
  
  sectionTitle: {
    fontSize: 18, fontWeight: '700', color: COLORS.text,
    marginBottom: 16, paddingHorizontal: 24,
  },
  
  consultationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  patientAvatar: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  patientName: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 2 },
  consultTime: { fontSize: 13, color: COLORS.textSecondary },
  actionBtn: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 8, marginLeft: 'auto',
  },
  actionBtnText: { color: COLORS.primary, fontWeight: '600', fontSize: 13 },
});
