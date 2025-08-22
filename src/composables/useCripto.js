import { ref, onMounted, computed  } from 'vue'

export default function useCripto() {

    const criptomonedas = ref([]);
    const monedas = ref([
        { codigo: 'USD', texto: 'Dolar de Estados Unidos'},
        { codigo: 'MXN', texto: 'Peso Mexicano'},
        { codigo: 'EUR', texto: 'Euro'},
        { codigo: 'GBP', texto: 'Libra Esterlina'}
        
    ])
    const cotizacion = ref({});
    const cargando = ref(false);
    
    const obtenerCotizacion = async (cotizar) => {
        cargando.value = true;
        cotizacion.value = {};
        const { moneda, criptomoneda } = cotizar;
        const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${criptomoneda}&tsyms=${moneda}`;
        try {
        const res = await fetch(url);
        const data = await res.json();
        if (data.Response === 'Error') {
            error.value = 'Error al obtener la cotización';
            return;
        }
        cotizacion.value = data.DISPLAY[criptomoneda][moneda];      
        } catch (error) {
        console.error('Error al obtener la cotización:', error);
        }finally{
        cargando.value = false;
        }
    }

    const mostrarResultado = computed(() =>{
        return Object.values(cotizacion.value).length > 0;
    })
 

    onMounted(() => {
            const url ='https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD';
            fetch(url)
            .then(res => res.json())
            .then(data =>  criptomonedas.value = data.Data );
    });

    return {
        monedas,
        criptomonedas,
        cargando,
        cotizacion,
        obtenerCotizacion,
        mostrarResultado
    }


}