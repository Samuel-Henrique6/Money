import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from 'expo-router'
import React from 'react'
import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

// Importa as funções de utilidade e tipos
import {
    calculateSummary,
    CATEGORY_CONFIG,
    formatToBRL,
    TransactionProps,
    type CategoryTotal,
} from '@/utils/finance'

import FontAwesome from '@expo/vector-icons/FontAwesome'

export default function SummaryPage() {
    const [transactions, setTransactions] = React.useState<TransactionProps[]>(
        []
    )

    // 1. Busca os dados no foco (para garantir atualização)
    useFocusEffect(
        React.useCallback(() => {
            const getTransactions = async () => {
                try {
                    const jsonValue = await AsyncStorage.getItem(
                        '@transactions'
                    )
                    const parsedTransactions: TransactionProps[] =
                        jsonValue != null ? JSON.parse(jsonValue) : []

                    setTransactions(parsedTransactions)
                } catch (error) {
                    console.error(
                        'Error fetching transactions for summary:',
                        error
                    )
                }
            }
            getTransactions()
            return () => {}
        }, [])
    )

    // 2. Calcula o resumo financeiro (usando useMemo para performance)
    const summary = React.useMemo(() => {
        return calculateSummary(transactions)
    }, [transactions])

    // 3. Define a cor do saldo (verde ou vermelho)
    const balanceColor = summary.balance >= 0 ? '#4CAF50' : '#F44336'

    // --- Componente de Item de Categoria ---
    const CategoryItem = ({ item }: { item: CategoryTotal }) => {
        const config = CATEGORY_CONFIG[item.categoria] || {
            icon: 'tag',
            color: '#888',
        }

        // Use a cor vermelha para despesas e verde para receita (se for Renda)
        const totalColor = item.type === 'income' ? '#4CAF50' : '#F44336'

        // Converte a primeira letra da categoria para maiúscula para exibição
        const displayName =
            item.categoria.charAt(0).toUpperCase() + item.categoria.slice(1)

        return (
            <View style={styles.categoryRow}>
                <View style={styles.categoryInfo}>
                    <View
                        style={[
                            styles.iconContainer,
                            { backgroundColor: config.color + '33' },
                        ]}
                    >
                        <FontAwesome
                            name={config.icon as any}
                            size={18}
                            color={config.color}
                        />
                    </View>
                    <Text style={styles.categoryName}>{displayName}</Text>
                </View>
                <Text style={[styles.categoryTotal, { color: totalColor }]}>
                    {formatToBRL(item.total)}
                </Text>
            </View>
        )
    }

    // --------------------------------------------------------------------------------

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                {/* LISTAGEM DOS TOTAIS POR CATEGORIA */}
                <View style={styles.categoryList}>
                    {summary.categoryTotals.map((item: CategoryTotal) => (
                        <CategoryItem key={item.categoria} item={item} />
                    ))}
                </View>

                {/* SALDO GERAL */}
                <View style={styles.saldoContainer}>
                    <Text style={styles.saldoLabel}>Saldo</Text>
                    <Text style={[styles.saldoValue, { color: balanceColor }]}>
                        {formatToBRL(summary.balance)}
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#fff',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        backgroundColor: '#f8f8f8',
    },
    container: {
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    // --- Estilos para o Item de Categoria ---
    categoryList: {
        marginBottom: 30,
    },
    categoryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    categoryInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24, // Deixa o container do ícone redondo
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    categoryName: {
        fontSize: 16,
        color: '#333',
    },
    categoryTotal: {
        fontSize: 16,
        fontWeight: '600',
    },
    // --- Estilos para o Saldo ---
    saldoContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 20,
        paddingHorizontal: 5,
        borderTopWidth: 2,
        borderTopColor: '#ccc',
    },
    saldoLabel: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    saldoValue: {
        fontSize: 20,
        fontWeight: 'bold',
    },
})
