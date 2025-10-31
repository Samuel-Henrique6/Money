import Button from '@/components/Button'
import { categories } from '@/constants/categories'
import { globalStyles } from '@/styles/styles'
import FontAwesome from '@expo/vector-icons/FontAwesome'
import AsyncStorage from '@react-native-async-storage/async-storage'
import RNDateTimePicker from '@react-native-community/datetimepicker'
import { Picker } from '@react-native-picker/picker'
import { Label } from '@react-navigation/elements'
import { router } from 'expo-router'
import React from 'react'
import {
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    TextInput,
    View,
} from 'react-native'

type FormProps = {
    descricao: string
    valor: number
    data: Date | null
    categoria: string
}

export default function AddPage() {
    const [show, setShow] = React.useState(false)

    const initialForm = {
        descricao: '',
        valor: 0,
        data: new Date(),
        categoria: '',
    }

    const [form, setForm] = React.useState<FormProps>(initialForm)

    const handleDateChange = (_: any, selectedDate?: Date) => {
        setShow(false)
        if (selectedDate) setForm({ ...form, data: selectedDate })
    }

    const clearInputs = () => {
        setForm(initialForm)
    }

    const handleCurrencyChange = (value: string) => {
        const formattedValue = value.replace(/\D/g, '')
        const numberValue = formattedValue
            ? parseFloat(formattedValue) / 100
            : 0

        setForm({ ...form, valor: numberValue })
    }

    const addTransaction = async () => {
        try {
            const existingData = await AsyncStorage.getItem('@transactions')
            const existingTransactions =
                existingData != null ? JSON.parse(existingData) : []

            if (
                !form.descricao ||
                !form.valor ||
                !form.categoria ||
                !form.data
            ) {
                alert('Por favor, preencha todos os campos.')
                return
            }
            const jsonValue = JSON.stringify([
                ...existingTransactions,
                {
                    id: Date.now(),
                    descricao: form.descricao,
                    valor: form.valor,
                    data: form.data ? form.data.toISOString() : null,
                    categoria: form.categoria,
                },
            ])
            console.log('Storing transaction:', jsonValue)
            await AsyncStorage.setItem('@transactions', jsonValue)
            router.push('/')
            clearInputs()
        } catch (error) {
            console.log('Error adding transaction:', error)
        }
    }

    return (
        <View style={globalStyles.screenContainer}>
            <ScrollView style={globalStyles.content}>
                <View style={styles.form}>
                    <View>
                        <Label style={globalStyles.inputLabel}>Descrição</Label>
                        <TextInput
                            value={form.descricao}
                            onChangeText={(value) =>
                                setForm({ ...form, descricao: value })
                            }
                            style={globalStyles.input}
                            placeholder='Descrição'
                        />
                    </View>
                    <View>
                        <Label style={globalStyles.inputLabel}>Valor</Label>
                        <TextInput
                            value={Number(form.valor).toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL',
                            })}
                            onChangeText={handleCurrencyChange}
                            style={globalStyles.input}
                            placeholder='Valor'
                            keyboardType='numeric'
                        />
                    </View>
                    <View>
                        <Label style={globalStyles.inputLabel}>Data</Label>
                        <Pressable onPress={() => setShow(true)}>
                            <View style={globalStyles.dateDisplayContainer}>
                                <TextInput
                                    placeholder='Data'
                                    value={
                                        form.data
                                            ? form.data.toLocaleDateString(
                                                  'pt-BR'
                                              )
                                            : ''
                                    }
                                    editable={false}
                                    pointerEvents='none'
                                />
                                <FontAwesome
                                    name='calendar'
                                    size={20}
                                    color='#888'
                                />
                            </View>
                            {show && (
                                <RNDateTimePicker
                                    value={form.data || new Date()}
                                    mode='date'
                                    display={
                                        Platform.OS === 'ios'
                                            ? 'spinner'
                                            : 'compact'
                                    }
                                    onChange={handleDateChange}
                                />
                            )}
                        </Pressable>
                    </View>
                    <View>
                        <Label style={globalStyles.inputLabel}>Categoria</Label>
                        <View style={styles.picker}>
                            <Picker
                                selectedValue={form.categoria}
                                onValueChange={(value) =>
                                    setForm({ ...form, categoria: value })
                                }
                                // **ESTILO DO PICKER APLICADO**
                                itemStyle={
                                    Platform.OS === 'ios' ? {} : { height: 50 }
                                }
                            >
                                <Picker.Item
                                    label={categories.income.displayName}
                                    value={categories.income.name}
                                />
                                <Picker.Item
                                    label={categories.food.displayName}
                                    value={categories.food.name}
                                />
                                <Picker.Item
                                    label={categories.house.displayName}
                                    value={categories.house.name}
                                />
                                <Picker.Item
                                    label={categories.education.displayName}
                                    value={categories.education.name}
                                />
                                <Picker.Item
                                    label={categories.travel.displayName}
                                    value={categories.travel.name}
                                />
                            </Picker>
                        </View>
                    </View>
                </View>
                <Button onPress={addTransaction}>Adicionar</Button>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    picker: {
        ...globalStyles.input,
        display: 'flex',
        justifyContent: 'center',
        paddingHorizontal: 5,
    },
    form: {
        gap: 12,
        marginTop: 20,
        marginBottom: 40,
    },
})
