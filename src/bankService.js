// Simulação de Banco de Dados em Memória
const users = [
    { id: 1, name: 'Alice', balance: 1000 },
    { id: 2, name: 'Bob', balance: 500 },
    { id: 998, name: 'Gabriel', balance: 300 }
]

const bankService = {
    getBalance: (userId) => {
        const user = users.find(u => u.id === userId)
        return user ? user.balance : null
    },

    transfer: (senderId, receiverId, amount) => {
        const sender = users.find(u => u.id === senderId)
        const receiver = users.find(u => u.id === receiverId)


        //Verificar se os usuários existem
        if (!sender || !receiver) {
            throw new Error("Usuário não encontrado")
        }
        
        //Verificar valor menor ou igual a zero 
        if (amount <= 0) {
            throw new Error("Valor inválido")
        }
        
        //Verificar saldo suficiente
        if (sender.balance < amount) {
            throw new Error("Saldo insuficiente")
        }


        //Não transferir para o mesmo usuárioId
        if (senderId === receiverId) {
             throw new Error("Transferência para o mesmo usuário não é permitida")
        }

        sender.balance -= amount
        receiver.balance += amount

        return {
            success: true,
            newSenderBalance: sender.balance,
            message: "Transferência realizada"
        }
    }
};

module.exports = bankService