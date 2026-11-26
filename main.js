const app = Vue.createApp({

    data() {
        return {
            numero1: 0,
            numero2: 0,
            resultado: 0
        }
    },

    methods: {
        numerosValidos() {
            const numero1 = Number(this.numero1);
            const numero2 = Number(this.numero2);

            if (this.numero1 === "" || this.numero2 === "") {
                this.resultado = "Debes ingresar los dos números";
                return false;
            }

            if (!Number.isFinite(numero1) || !Number.isFinite(numero2)) {
                this.resultado = "Ingresa números válidos";
                return false;
            }

            this.numero1 = numero1;
            this.numero2 = numero2;
            return true;
        },

        sumar() {
            if (!this.numerosValidos()) return;
            this.resultado = this.numero1 + this.numero2;
        },

        restar() {
            if (!this.numerosValidos()) return;
            this.resultado = this.numero1 - this.numero2;
        },

        multiplicar() {
            if (!this.numerosValidos()) return;
            this.resultado = this.numero1 * this.numero2;
        },

        dividir() {
            if (!this.numerosValidos()) return;
            if (this.numero2 === 0) {
                this.resultado = "No se puede dividir entre cero";
            } else {
                this.resultado = this.numero1 / this.numero2;
            }
        },

        potencia() {
            if (!this.numerosValidos()) return;
            const resultado = Math.pow(this.numero1, this.numero2);
            this.resultado = Number.isFinite(resultado)
                ? resultado
                : "El resultado está fuera del rango permitido";
        },

        raiz() {
            if (this.numero1 === "" || this.numero1 === null || this.numero2 === "" || this.numero2 === null) {
                this.resultado = "Debes ingresar los dos números";
                return;
            }

            const numero1 = Number(this.numero1);
            const numero2 = Number(this.numero2);

            if (!Number.isFinite(numero1) || !Number.isFinite(numero2)) {
                this.resultado = "Ingresa números válidos";
                return;
            }

            this.numero1 = numero1;
            this.numero2 = numero2;

            if (numero1 < 0 || numero2 < 0) {
                this.resultado = "No se puede calcular la raíz de un número negativo";
            } else {
                this.resultado =
                    "Raíz de " + numero1 + " = " + Math.sqrt(numero1) +
                    " | Raíz de " + numero2 + " = " + Math.sqrt(numero2);
            }
        },

        limpiar() {
            this.numero1 = 0;
            this.numero2 = 0;
            this.resultado = 0;
        }

    }

});