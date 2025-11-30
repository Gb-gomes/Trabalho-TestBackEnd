const bankService = require('../src/bankService')

describe("Testes Unitários - bankService.transfer()", () => {

    test("Cenário positivo - transferência válida", () => {
        const result = bankService.transfer(1, 2, 100)
        expect(result.success).toBe(true)
        expect(result.newSenderBalance).toBe(900)
    });

    test("Erro - saldo insuficiente", () => {
        expect(() => {
            bankService.transfer(2, 1, 9999)
        }).toThrow("Saldo insuficiente")
    });

    test("Erro - valor zero ou negativo", () => {
        expect(() => bankService.transfer(1, 2, 0)).toThrow("Valor inválido")
        expect(() => bankService.transfer(1, 2, -10)).toThrow("Valor inválido")
    });

    test("Erro - usuário inexistente", () => {
        expect(() => bankService.transfer(999, 2, 100)).toThrow("Usuário não encontrado")
    });

});
