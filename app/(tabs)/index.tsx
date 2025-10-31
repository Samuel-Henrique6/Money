import Transaction from '@/components/Transaction'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useFocusEffect } from 'expo-router'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

type TransactionProps = {
    id: number
    descricao: string
    valor: number
    data: string | null
    categoria: string
}

export default function TransactionsPage() {
    const [transactions, setTransactions] = React.useState<TransactionProps[]>(
        []
    )

    useFocusEffect(
        React.useCallback(() => {
            const getTransactions = async () => {
                try {
                    const jsonValue = await AsyncStorage.getItem(
                        '@transactions'
                    )
                    setTransactions(
                        jsonValue != null ? JSON.parse(jsonValue) : []
                    )
                    console.log(
                        'Fetching transactions:',
                        jsonValue != null ? JSON.parse(jsonValue) : []
                    )
                } catch (error) {
                    console.log('Error fetching transactions:', error)
                }
            }
            getTransactions()
        }, [])
    )
    const deleteTransaction = async (id: number) => {
        try {
            const updatedTransactions = transactions.filter((t) => t.id !== id)
            setTransactions(updatedTransactions)
            await AsyncStorage.setItem(
                '@transactions',
                JSON.stringify(updatedTransactions)
            )
            console.log('Transaction deleted:', id)
        } catch (error) {
            console.log('Error deleting transaction:', error)
        }
    }

    // Ordenar por data, mais antigo primeiro
    const sortedTransactions = React.useMemo(() => {
        return [...transactions].sort((a, b) => {
            const dateA = a.data
                ? new Date(a.data.split('/').reverse().join('-'))
                : new Date(0)
            const dateB = b.data
                ? new Date(b.data.split('/').reverse().join('-'))
                : new Date(0)
            return dateA.getTime() - dateB.getTime()
        })
    }, [transactions])

    return (
        <SafeAreaView>
            {sortedTransactions.map((transaction) => (
                <Transaction
                    key={transaction.id}
                    transaction={transaction}
                    deleteTransaction={deleteTransaction}
                />
            ))}
        </SafeAreaView>
    )
}
