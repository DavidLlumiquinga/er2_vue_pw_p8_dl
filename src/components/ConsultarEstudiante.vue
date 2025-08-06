<template>
  <div class="consultar-estudiante">
    <div class="consultar-section">
      <button @click="consultarEstudiantes" class="btn-consultar" :disabled="loading">
        {{ loading ? 'Consultando...' : 'Consultar' }}
      </button>
    </div>
    
    <div v-if="estudiantes.length > 0" class="tabla-container">
      <table class="tabla-estudiantes">
        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="estudiante in estudiantes" :key="estudiante.id">
            <td>{{ estudiante.cedula }}</td>
            <td>{{ estudiante.nombre }}</td>
            <td>
              <button 
                @click="visualizarEstudiante(estudiante.id)" 
                class="btn-visualizar"
              >
                Visualizar
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="mensaje" class="mensaje">
      {{ mensaje }}
    </div>
  </div>
</template>


<script>
import { obtenerTodosFachada } from '@/Clients/EstudianteClient.js'

export default {
  name: 'ConsultarEstudiante',
  data() {
    return {
      estudiantes: [],
      loading: false,
      mensaje: ''
    }
  },
  methods: {
    async consultarEstudiantes() {
      this.loading = true
      this.mensaje = ''
      
      try {
        const estudiantes = await obtenerTodosFachada()
        this.estudiantes = estudiantes || []
        
        if (this.estudiantes.length === 0) {
          this.mensaje = 'No hay estudiantes registrados'
        }
      } catch (error) {
        this.mensaje = 'Error al cargar estudiantes'
        this.estudiantes = []
      } finally {
        this.loading = false
      }
    },
    
    visualizarEstudiante(id) {
      this.$emit('estudiante-seleccionado', id)
    }
  }
}
</script>

<style scoped>
.consultar-estudiante {
  padding: 20px;
}

.consultar-section {
  margin-bottom: 20px;
  text-align: center;
}

.btn-consultar {
  background: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 3px;
  cursor: pointer;
}

.btn-consultar:hover:not(:disabled) {
  background: #0056b3;
}

.btn-consultar:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.tabla-estudiantes {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  font-size: 16px;
}

.tabla-estudiantes th,
.tabla-estudiantes td {
  border: 1px solid #ddd;
  padding: 10px;
  text-align: left;
}

.tabla-estudiantes th {
  background: #f5f5f5;
  font-weight: bold;
  font-size: 16px;
}

.btn-visualizar {
  background: #007bff;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
}

.btn-visualizar:hover {
  background: #0056b3;
}

.mensaje {
  margin-top: 20px;
  padding: 10px;
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 3px;
  text-align: center;
}
</style>