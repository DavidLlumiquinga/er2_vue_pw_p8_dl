<template>
  <div class="detalle-estudiante" v-if="estudianteSeleccionado">
    <h3>Detalle del Estudiante</h3>
    
    <div v-if="loading" class="loading">
      Cargando información del estudiante...
    </div>
    
    <div v-else-if="estudiante" class="estudiante-info">
      <div class="form-group">
        <label>Nombre:</label>
        <input 
          type="text" 
          v-model="estudiante.nombre" 
          readonly 
          class="form-control readonly"
        >
      </div>
      
      <div class="form-group">
        <label>Apellido:</label>
        <input 
          type="text" 
          v-model="estudiante.apellido" 
          readonly 
          class="form-control readonly"
        >
      </div>

      <div class="form-group">
        <label>Cédula:</label>
        <input 
          type="text" 
          v-model="estudiante.cedula" 
          readonly 
          class="form-control readonly"
        >
      </div>
      
      <div class="form-group">
        <label>Fecha de nacimiento:</label>
        <input 
          type="text" 
          v-model="estudiante.fechaNacimiento" 
          readonly 
          class="form-control readonly"
        >
      </div>
      
      <div class="form-group">
        <label>Género:</label>
        <input 
          type="text" 
          v-model="estudiante.genero" 
          readonly 
          class="form-control readonly"
        >
      </div>
    </div>
    
    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script>
import { obtenerPorCedulaFachada } from '@/Clients/EstudianteClient.js'

export default {
  name: 'DetalleEstudiante',
  props: {
    estudianteSeleccionado: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      estudiante: null,
      loading: false,
      error: ''
    }
  },
  watch: {
    estudianteSeleccionado: {
      handler(newCedula) {
        if (newCedula) {
          this.cargarEstudiante(newCedula)
        }
      },
      immediate: true
    }
  },
  methods: {
    async cargarEstudiante(id) {
      if (!id) return
      
      this.loading = true
      this.error = ''
      
      try {
        const estudiante = await obtenerPorCedulaFachada(id)
        this.estudiante = estudiante
      } catch (error) {
        this.error = 'Error al cargar estudiante'
        this.estudiante = null
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.detalle-estudiante {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 5px;
}

.detalle-estudiante h3 {
  margin-bottom: 15px;
  color: #333;
}

.loading {
  text-align: center;
  padding: 20px;
  color: #666;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

.form-control {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 3px;
  font-size: 14px;
}

.form-control.readonly {
  background: #f5f5f5;
  color: #666;
}

.error-message {
  padding: 10px;
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 3px;
  text-align: center;
  margin-top: 15px;
}
</style>
