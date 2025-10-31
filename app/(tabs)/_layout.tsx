import { colors } from '@/constants/color'
import AntDesign from '@expo/vector-icons/AntDesign'
import FontAwesome from '@expo/vector-icons/FontAwesome'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { Tabs } from 'expo-router'
import React from 'react'
import { StyleSheet, View } from 'react-native'

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerStyle: { backgroundColor: colors.primary },
                headerTintColor: colors.primaryContrast,
                headerTitleAlign: 'center',
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.inactive,
                tabBarHideOnKeyboard: true,
                tabBarVisibilityAnimationConfig: {
                    hide: {
                        animation: 'timing',
                        config: { duration: 500 },
                    },
                },
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    title: 'Transações',
                    tabBarIcon: ({ color }) => (
                        <FontAwesome name='dollar' size={24} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name='add'
                options={{
                    headerTitle: 'Adicionar Transação',
                    title: '',
                    tabBarIcon: ({ color }) => (
                        <View style={styles.addButton}>
                            <AntDesign name='plus' size={36} color='#FFFFFF' />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name='resume'
                options={{
                    title: 'Resumo',
                    tabBarIcon: ({ color }) => (
                        <MaterialIcons
                            name='pie-chart'
                            size={24}
                            color={color}
                        />
                    ),
                }}
            />
        </Tabs>
    )
}

const styles = StyleSheet.create({
    tabBar: {
        // Colocamos o fundo da tab bar como transparente
        backgroundColor: 'transparent',
        // Mas adicionamos uma sombra para que o botão flutuante se destaque
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 5,
        position: 'absolute', // Garante que ele flutue
        borderTopWidth: 0,
    },
    addButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20, // faz ele “subir” acima da tab bar
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4, // sombra no Android
    },
})
