<template>
  <div class="consultar-estudiantes">
    <h1>Consultar Estudiantes</h1>
    
    <div class="contenido">
    <ConsultarEstudiante 
        @estudiante-seleccionado="seleccionarEstudiante"
      />
      
      <DetalleEstudiante 
        :estudiante-seleccionado="estudianteSeleccionado"
      />
    </div>
  </div>
</template>

<script>
import ConsultarEstudiante from '@/components/ConsultarEstudiante.vue'
import DetalleEstudiante from '@/components/DetalleEstudiante.vue'

export default {
  name: 'ConsultarEstudiantesView',
  components: {
    ConsultarEstudiante,
    DetalleEstudiante
  },
  data() {
    return {
      estudianteSeleccionado: null
    }
  },

  methods: {
    seleccionarEstudiante(cedula) {
      this.estudianteSeleccionado = cedula
    }
  }
}
</script>

<style scoped>
.consultar-estudiantes {
  padding: 20px;
  min-height: 100vh;
  background: #f8f9fa;
}

h1 {
  color: #2c3e50;
  margin-bottom: 30px;
  text-align: center;
  font-size: 28px;
  font-weight: 600;
}

.contenido {
  max-width: 1200px;
  margin: 0 auto;
}

  h1 {
    font-size: 24px;
    margin-bottom: 20px;
  }

</style>
