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
  
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  statPrimary: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  statSecondary: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
  },
  statValuePrimary: { fontSize: 24, fontWeight: '700', color: COLORS.surface, marginBottom: 4 },
  statLabelPrimary: { fontSize: 12, color: COLORS.primaryLight, textAlign: 'center' },
  statValueSec: { fontSize: 24, fontWeight: '700', color: COLORS.primary, marginBottom: 4 },
  statLabelSec: { fontSize: 12, color: COLORS.textSecondary, textAlign: 'center' },
  
  sectionTitle: {
    fontSize: 18, fontWeight: '700', color: COLORS.text,
    marginBottom: 16, paddingHorizontal: 24,
  },
  
  activityCard: {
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
  iconContainer: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  activityInfo: { flex: 1 },
  activityTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 2 },
  activityTime: { fontSize: 13, color: COLORS.textSecondary },
});
