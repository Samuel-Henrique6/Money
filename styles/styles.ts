import { colors } from '@/constants/color'
import { StyleSheet } from 'react-native'

const commonInputStyles = {
    height: 40,
    paddingHorizontal: 16,
    borderColor: colors.secondaryText,
    borderWidth: 1,
    borderRadius: 8,
    flexGrow: 1,
}
export const globalStyles = StyleSheet.create({
    screenContainer: {
        display: 'flex',
        flex: 1,
    },
    content: {
        gap: 12,
        paddingVertical: 12,
        paddingHorizontal: 20,
    },
    input: commonInputStyles,
    dateDisplayContainer: {
        ...commonInputStyles,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    inputLabel: {
        fontSize: 16,
        color: colors.primaryText,
        marginBottom: 4,
        alignSelf: 'flex-start',
    },
})
