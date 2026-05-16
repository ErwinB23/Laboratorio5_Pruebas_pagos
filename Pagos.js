class SistemaPagos{

    calcularTotalMontoImpuesto(monto) {
        const impuesto = monto * 0.18
        return monto + impuesto
    }

    validarPago(monto, totalDiario){
        const montoMinimo = 10
        const limiteDiario = 5000

        if (monto < montoMinimo){
            return false
        }
        if((totalDiario + monto) > limiteDiario){
            return false
        }

        return true
    }

    procesarReembolso(dias){
        const limiteDia = 15

        if(dias <= limiteDia){
            return true
        }else{
            return false
        }
    }
}

module.exports = SistemaPagos