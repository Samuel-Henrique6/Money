// components/Transaction.tsx

import React from 'react'
import { Animated, StyleSheet, Text, View } from 'react-native'
// Certifique-se de ter instalado o FontAwesome: expo install @expo/vector-icons
import FontAwesome from '@expo/vector-icons/FontAwesome'
import {
    Directions,
    Gesture,
    GestureDetector,
} from 'react-native-gesture-handler'

// Importa as configurações centralizadas
import {
    CATEGORY_CONFIG,
    formatToBRL,
    type TransactionProps,
} from '../utils/finance'
// OBS: Ajuste o caminho '../utils/finance' se o seu utils/finance.ts estiver em outro lugar

type Props = {
    transaction: TransactionProps
    deleteTransaction?: (id: number) => void
}

// Componente para renderizar uma única linha de transação
export default function Transaction({ transaction, deleteTransaction }: Props) {
    const categoryKey = transaction.categoria.toLowerCase()

    // Obtém a configuração de ícone e cor
    const config = CATEGORY_CONFIG[categoryKey] || CATEGORY_CONFIG['default']

    // Lógica de cores: Verde para Receita (Renda), Vermelho para Despesa
    const isIncome = categoryKey === 'renda'
    const valueColor = isIncome ? '#4CAF50' : '#F44336'

    // Formata a data (DD/MM/YYYY)
    const formattedDate = transaction.data
        ? new Date(
              transaction.data.split('/').reverse().join('-')
          ).toLocaleDateString('pt-BR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
          })
        : 'S/ Data'

    // Formata o valor para R$
    const formattedValue = formatToBRL(transaction.valor)

    const swipe = new Animated.Value(0)

    const flingGesture = Gesture.Fling()
        .direction(Directions.RIGHT)
        .onStart((e) => {
            Animated.timing(swipe, {
                toValue: 500,
                duration: 300,
                useNativeDriver: false,
            }).start(() => {
                if (deleteTransaction) {
                    deleteTransaction(transaction.id)
                }
            })
        })
        .runOnJS(true)

    return (
        <GestureDetector gesture={flingGesture}>
            <Animated.View style={styles.container}>
                <View style={styles.leftContent}>
                    {/* Ícone (com fundo mais claro) */}
                    <View
                        style={[
                            styles.iconContainer,
                            { backgroundColor: config.color + '33' },
                        ]}
                    >
                        <FontAwesome
                            name={config.icon as any}
                            size={22}
                            color={config.color}
                        />
                    </View>

                    {/* Data e Descrição */}
                    <View style={styles.textContainer}>
                        <Text style={styles.dateText}>{formattedDate}</Text>
                        <Text style={styles.descriptionText}>
                            {transaction.descricao}
                        </Text>
                    </View>
                </View>

                {/* Valor formatado */}
                <Text style={[styles.valueText, { color: valueColor }]}>
                    {formattedValue}
                </Text>
            </Animated.View>
        </GestureDetector>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        backgroundColor: '#fff',
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flexShrink: 1, // Permite que o conteúdo da esquerda diminua se o texto for longo
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 24, // Deixa o container do ícone redondo
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    textContainer: {
        justifyContent: 'center',
    },
    dateText: {
        fontSize: 12,
        color: '#888', // Cor cinza para a data, como na imagem
        marginBottom: 2,
    },
    descriptionText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
    },
    valueText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
})
