// Assumimos que TransactionProps está definida em TransactionsPage, vamos replicá-la
export type TransactionProps = {
    id: number
    descricao: string
    valor: number
    data: string | null
    categoria: string
}
export type CategoryTotal = {
    categoria: string
    total: number
    // Opcional: para ajudar na cor do texto na exibição
    type: 'income' | 'expense'
}

export type SummaryTotals = {
    categoryTotals: CategoryTotal[] // Total de cada categoria (Renda, Alimentação, Casa, etc.)
    balance: number // Saldo geral
    totalIncome: number // Total de Receitas
    totalExpense: number // Total de Despesas
}

export const CATEGORY_CONFIG: {
    [key: string]: { icon: string; color: string }
} = {
    // Cores e Ícones baseados no layout do app da imagem:
    renda: { icon: 'briefcase', color: '#E91E63' }, // Salário - Rosa (bag icon)
    educacao: { icon: 'graduation-cap', color: '#673AB7' }, // Faculdade - Roxo (book icon)
    alimentacao: { icon: 'cutlery', color: '#FF9800' }, // Marmita/Sanduíche - Laranja (fork/spoon icon)
    viagens: { icon: 'plane', color: '#03A9F4' }, // Prestação Paris - Azul Claro (plane icon)
    casa: { icon: 'home', color: '#FFEB3B' }, // Conta de Luz - Amarelo (home icon)
    // Padrão de segurança, caso uma categoria não seja mapeada:
    default: { icon: 'tag', color: '#9E9E9E' },
}
/**
 * Formata um número para o Real Brasileiro (R$).
 */
export function formatToBRL(value: number): string {
    if (value === null || isNaN(value)) {
        value = 0
    }

    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
    }).format(Math.abs(value)) // Usamos Math.abs() para formatar o valor sem o sinal de menos (R$ 100,00)
}

/**
 * Calcula o resumo financeiro (totais por categoria e saldo).
 */
export function calculateSummary(
    transactions: TransactionProps[]
): SummaryTotals {
    let totalIncome = 0
    let totalExpense = 0

    // Objeto para armazenar os totais de cada categoria (ex: { renda: 3000, alimentacao: 77 })
    const categoryMap: Record<string, number> = {}

    transactions.forEach((t) => {
        const value = t.valor
        const category = t.categoria.toLowerCase()

        // 1. Soma total de Receitas/Despesas
        if (category === 'renda') {
            totalIncome += value
        } else {
            totalExpense += value
        }

        // 2. Acumula o valor por categoria no mapa
        categoryMap[category] = (categoryMap[category] || 0) + value
    })

    // 3. Converte o mapa de volta para um array tipado
    const categoryTotals: CategoryTotal[] = Object.entries(categoryMap).map(
        ([category, total]) => ({
            categoria: category,
            total: total,
            type: category === 'renda' ? 'income' : 'expense',
        })
    )

    // 4. Calcula o saldo
    const balance = totalIncome - totalExpense

    return {
        categoryTotals: categoryTotals.sort((a, b) => b.total - a.total), // Ordena opcionalmente
        balance,
        totalIncome,
        totalExpense,
    }
}
