import { StyleSheet } from 'react-native';
import { COLORS } from '../../../theme/colors';

export const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  header: { padding: 24, paddingBottom: 16 },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.text },
  
  uploadBtn: {
    marginHorizontal: 24,
    marginBottom: 24,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderStyle: 'dashed',
  },
  uploadBtnText: {
    marginLeft: 8,
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
  },

  listContent: { paddingHorizontal: 24, paddingBottom: 40 },
  
  reportCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48, height: 48, borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  reportTitle: { fontSize: 16, fontWeight: '700', color: COLORS.text, marginBottom: 4 },
  patientName: { fontSize: 13, color: COLORS.textSecondary },
  reportDate: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  
  actionContainer: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 8,
    marginLeft: 8,
    backgroundColor: COLORS.background,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  }
});
