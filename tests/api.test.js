const request = require("supertest")
const app = require("../src/api")

describe("Testes de Integração - /transfer", () => {

    test("Retorna 200 em transferência válida", async () => {
        const res = await request(app)
            .post("/transfer")
            .send({ senderId: 1, receiverId: 2, amount: 50 })

        expect(res.status).toBe(200)
        expect(res.body.success).toBe(true)
    });

    test("Retorna 400 se faltar o campo amount", async () => {
        const res = await request(app)
            .post("/transfer")
            .send({ senderId: 1, receiverId: 2 })

        expect(res.status).toBe(400)
        expect(res.body.error).toBe("Dados incompletos")
    });

    test("Erro usuário inexistente", async () => {
        const res = await request(app)
            .post("/transfer")
            .send({ senderId: 999, receiverId: 1, amount: 10 })

        expect(res.status).toBe(400)
        expect(res.body.error).toBe("Usuário não encontrado")
    });

});
