import { colors } from '@/constants/color'
import { StyleSheet, Text, TouchableHighlight } from 'react-native'

type ButtonProps = {
    children: React.ReactNode
    onPress: () => void
}

export default function Button({ children, onPress }: ButtonProps) {
    return (
        <TouchableHighlight onPress={onPress} style={styles.background}>
            <Text style={styles.text}> {children} </Text>
        </TouchableHighlight>
    )
}

const styles = StyleSheet.create({
    background: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 44,
        borderRadius: 8,
        backgroundColor: colors.primary,
    },
    text: {
        color: colors.primaryContrast,
        fontSize: 16,
        fontWeight: 600,
    },
})
