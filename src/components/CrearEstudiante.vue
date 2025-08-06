<template>
  <div class="crear-estudiante-form">      
    <form @submit.prevent="guardarEstudiante">
      <div class="form-group">
        <label>Nombre:</label>
        <input type="text" v-model="estudiante.nombre" class="form-control">
      </div>
      
      <div class="form-group">
        <label>Apellido:</label>
        <input type="text" v-model="estudiante.apellido" class="form-control">
      </div>
      
      <div class="form-group">
        <label>Cédula:</label>
        <input type="text" v-model="estudiante.cedula" class="form-control">
      </div>
      
      <div class="form-group">
        <label>Fecha de nacimiento:</label>
        <input type="date" v-model="estudiante.fechaNacimiento" class="form-control">
      </div>

      <div class="form-group">
        <label>Género:</label>
        <select v-model="estudiante.genero" class="form-control">
          <option value="">Seleccione...</option>
          <option value="Masculino">Masculino</option>
          <option value="Femenino">Femenino</option>
        </select>
      </div>
      
      <div class="form-actions">
        <button type="submit" class="btn-guardar" :disabled="loading">
          {{ loading ? 'Guardando...' : 'Guardar' }}
        </button>
      </div>
    </form>
    
    <div v-if="mensaje" class="mensaje">
      {{ mensaje }}
    </div>
  </div>
</template>



<script>
import { guardarFachada } from '../Clients/EstudianteClient.js'

export default {
  name: 'CrearEstudiante',
  data() {
    return {
      estudiante: {
        nombre: '',
        apellido: '',
        cedula: '',
        fechaNacimiento: '',
        genero: ''
      },
      loading: false,
      mensaje: ''
    }
  },
  methods: {
    async guardarEstudiante() {
      this.loading = true
      this.mensaje = ''
      
      try {
        await guardarFachada(this.estudiante)
        this.mensaje = 'Estudiante guardado exitosamente'
        this.limpiarFormulario()
        
        setTimeout(() => {
          this.mensaje = ''
        }, 3000)
      } catch (error) {
        this.mensaje = 'Error al guardar estudiante'
      } finally {
        this.loading = false
      }
    },
    
    limpiarFormulario() {
      this.estudiante = {
        nombre: '',
        apellido: '',
        cedula: '',
        fechaNacimiento: '',
        genero: ''
      }
    }
  }
}
</script>

<style scoped>
.crear-estudiante-form {
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
  border: 2px solid #007bff;
  border-radius: 5px;
  background-color: #f8f9ff;
}

.form-group {
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
}

.form-group label {
  margin-bottom: 5px;
  font-weight: bold;
  color: #007bff;
  text-align: left;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 2px solid #007bff;
  border-radius: 3px;
  font-size: 14px;
}

.form-control:focus {
  outline: none;
  border-color: #0056b3;
  box-shadow: 0 0 5px rgba(0, 123, 255, 0.3);
}

.form-actions {
  text-align: center;
  margin-top: 20px;
}

.btn-guardar {
  background: #007bff;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
}

.btn-guardar:hover {
  background: #0056b3;
}

.btn-guardar:disabled {
  background: #6c757d;
}

.mensaje {
  margin-top: 15px;
  padding: 10px;
  background: #d1ecf1;
  color: #0c5460;
  border: 2px solid #007bff;
  border-radius: 3px;
  text-align: center;
  font-weight: bold;
}
</style>
