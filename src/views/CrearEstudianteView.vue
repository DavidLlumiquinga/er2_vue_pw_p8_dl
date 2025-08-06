<template>
  <div class="crear-estudiante">
    <h1>Crear Nuevo Estudiante</h1>
    <CrearEstudiante />
  </div>
</template>

<script>
import CrearEstudiante from '@/components/CrearEstudiante.vue'

export default {
  name: 'CrearEstudianteView',
  components: {
    CrearEstudiante
  }
}
</script>

<style scoped>
.crear-estudiante {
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

  h1 {
    font-size: 24px;
    margin-bottom: 20px;
  }

</style>
