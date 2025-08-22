<script setup>

defineProps({
    cotizacion: {
        type: Object,
        required: true
    }
});
</script>
<template>
    <div class="contenedor-resultado">
        <h2>Cotización:</h2>
        <div class="resultado">
          <img :src="'https://cryptocompare.com/'+cotizacion.IMAGEURL" :alt="cotizacion.FULLNAME" />
          <div>
            <p v-if="cotizacion.PRICE">El precio es de: <span>{{ cotizacion.PRICE }}</span></p>
            <p v-if="cotizacion.HIGHDAY">Precio mas alto del dia: <span>{{ cotizacion.HIGHDAY }}</span></p>
            <p v-if="cotizacion.LOWDAY">Precio mas bajo del dia: <span>{{ cotizacion.LOWDAY }}</span></p>
            <p v-if="cotizacion.CHANGEPCT24HOUR">Variacion Ultimas 24 horas: <span>{{ cotizacion.CHANGEPCT24HOUR }}%</span></p>
            <p v-if="cotizacion.LASTUPDATE">Ultima actualización: <span>{{ cotizacion.LASTUPDATE }}</span></p>
          </div>          
        </div>
    </div>
</template>
