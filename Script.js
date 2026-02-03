const app = Vue.createApp({
    data() {
        return {
            
            nombre: '',
            artista: '',
            cantidad: 0,
            costo: 0,
            discos: []
        }
    },
    methods: {
        agregarDisco() {
            if (this.nombre && this.cantidad > 0) {
                this.discos.push({
                    nombre: this.nombre,
                    artista: this.artista,
                    cantidad: this.cantidad,
                    costo: this.costo
                });
                this.nombre = ''; this.artista = ''; this.cantidad = 0; this.costo = 0;
            }
        }
    },
    computed: {
        totalPiezas() {
            return this.discos.reduce((sum, item) => sum + item.cantidad, 0);
        },
        totalDinero() {
            return this.discos.reduce((sum, item) => sum + (item.cantidad * item.costo), 0);
        }
    }
})
const app1 = app.mount('#componente')
