
const SistemaPagos = require('./Pagos')

describe('Sistema de procesamiento de pagos', () =>{
    let sistema

    beforeEach(() =>{
        sistema = new SistemaPagos()

    })

    test('Debe calcular correctamente el impuesto', () =>{

        //ORGANIZAR
        const monto = 100

        //ACTUAR
        const resultado = sistema.calcularTotalMontoImpuesto(monto)

        //AFIRMAR
        expect(resultado).toBe(118);

    })


    test('Debe rechazar pagos menores al limite permitido', () =>{

        //ORGANIZAR
        const monto = 5
        const totalDiario = 100

        //ACTUAR
        const resultado = sistema.validarPago(monto, totalDiario)

        //AFIRMAR
        expect(resultado).toBe(false)
    })


    test('Debe rechazar pagos que excedan el limite diario permitido', () =>{

        //ORGANIZAR
        const monto = 2000
        const totalDiario = 4000

        //ACTUAR
        const resultado = sistema.validarPago(monto, totalDiario)

        //AFIRMAR
        expect(resultado).toBe(false)
    })

    test('Debe aceptar reembolso dentro de los primeros 15 dias', () =>{

        //ORGANIZAR
        const dias = 10

        //ACTUAR
        const resultado = sistema.procesarReembolso(dias)

        //AFIRMAR
        expect(resultado).toBe(true)
    })
})

