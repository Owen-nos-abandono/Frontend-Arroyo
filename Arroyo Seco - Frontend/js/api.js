// Arroyo Seco - Frontend/Administrador/js/api.js
class ApiService {
    constructor() {
        this.baseURL = 'http://localhost:5054/api';
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        
        console.log('🔗 Making API request to:', url, options);
        
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        };

        // Asegurar que el body sea string JSON
        if (config.body && typeof config.body !== 'string') {
            config.body = JSON.stringify(config.body);
        }

        try {
            const response = await fetch(url, config);
            console.log('📡 Response status:', response.status);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ API Error:', {
                    status: response.status,
                    statusText: response.statusText,
                    endpoint: url,
                    error: errorText
                });
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

            // Para respuestas sin contenido (204 No Content)
            if (response.status === 204) {
                console.log('✅ Request successful (204 No Content)');
                return null;
            }

            const data = await response.json();
            console.log('✅ API Success:', data);
            return data;
        } catch (error) {
            console.error('🚨 API Request failed:', error);
            throw error;
        }
    }

    async get(endpoint) {
        return this.request(endpoint);
    }

    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: data
        });
    }

    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: data
        });
    }

    async delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE'
        });
    }
}

// ==================== SERVICIO DE RESTAURANTES ====================
class RestauranteService {
    // GET /api/Restaurantes
    static async obtenerTodos() {
        console.log('🍕 Obteniendo todos los restaurantes...');
        return await apiService.get('/Restaurantes');
    }

    // GET /api/Restaurantes/{id}
    static async obtenerPorId(id) {
        console.log(`🍕 Obteniendo restaurante ID: ${id}...`);
        return await apiService.get(`/Restaurantes/${id}`);
    }

    // POST /api/Restaurantes
    static async crear(restauranteData) {
        console.log('🍕 Creando nuevo restaurante...', restauranteData);
        return await apiService.post('/Restaurantes', restauranteData);
    }

    // PUT /api/Restaurantes/{id}
    static async actualizar(id, restauranteData) {
        console.log(`🍕 Actualizando restaurante ID: ${id}...`, restauranteData);
        return await apiService.put(`/Restaurantes/${id}`, restauranteData);
    }

    // DELETE /api/Restaurantes/{id}
    static async eliminar(id) {
        console.log(`🍕 Eliminando restaurante ID: ${id}...`);
        return await apiService.delete(`/Restaurantes/${id}`);
    }
}

// ==================== SERVICIO DE PERSONAL ====================
class PersonalService {
    // GET /api/Personal
    static async obtenerTodos() {
        console.log('👥 Obteniendo todo el personal...');
        return await apiService.get('/Personal');
    }

    // GET /api/Personal/{id}
    static async obtenerPorId(id) {
        console.log(`👥 Obteniendo personal ID: ${id}...`);
        return await apiService.get(`/Personal/${id}`);
    }

    // GET /api/Personal/restaurante/{restauranteId}
    static async obtenerPorRestaurante(restauranteId) {
        console.log(`👥 Obteniendo personal del restaurante ID: ${restauranteId}...`);
        return await apiService.get(`/Personal/restaurante/${restauranteId}`);
    }

    // POST /api/Personal
    static async crear(personalData) {
        console.log('👥 Creando nuevo personal...', personalData);
        return await apiService.post('/Personal', personalData);
    }

    // PUT /api/Personal/{id}
    static async actualizar(id, personalData) {
        console.log(`👥 Actualizando personal ID: ${id}...`, personalData);
        return await apiService.put(`/Personal/${id}`, personalData);
    }

    // DELETE /api/Personal/{id}
    static async eliminar(id) {
        console.log(`👥 Eliminando personal ID: ${id}...`);
        return await apiService.delete(`/Personal/${id}`);
    }
}

// ==================== SERVICIO DE PLATILLOS ====================
class PlatilloService {
    // GET /api/Platillos
    static async obtenerTodos() {
        console.log('🍽️ Obteniendo todos los platillos...');
        return await apiService.get('/Platillos');
    }

    // GET /api/Platillos/{id}
    static async obtenerPorId(id) {
        console.log(`🍽️ Obteniendo platillo ID: ${id}...`);
        return await apiService.get(`/Platillos/${id}`);
    }

    // GET /api/Platillos/restaurante/{restauranteId}
    static async obtenerPorRestaurante(restauranteId) {
        console.log(`🍽️ Obteniendo platillos del restaurante ID: ${restauranteId}...`);
        return await apiService.get(`/Platillos/restaurante/${restauranteId}`);
    }

    // POST /api/Platillos
    static async crear(platilloData) {
        console.log('🍽️ Creando nuevo platillo...', platilloData);
        return await apiService.post('/Platillos', platilloData);
    }

    // PUT /api/Platillos/{id}
    static async actualizar(id, platilloData) {
        console.log(`🍽️ Actualizando platillo ID: ${id}...`, platilloData);
        return await apiService.put(`/Platillos/${id}`, platilloData);
    }

    // DELETE /api/Platillos/{id}
    static async eliminar(id) {
        console.log(`🍽️ Eliminando platillo ID: ${id}...`);
        return await apiService.delete(`/Platillos/${id}`);
    }
}

// ==================== SERVICIO DE RESERVAS ====================
class ReservaService {
    // GET /api/Reservas
    static async obtenerTodos() {
        console.log('📅 Obteniendo todas las reservas...');
        return await apiService.get('/Reservas');
    }

    // GET /api/Reservas/{id}
    static async obtenerPorId(id) {
        console.log(`📅 Obteniendo reserva ID: ${id}...`);
        return await apiService.get(`/Reservas/${id}`);
    }

    // GET /api/Reservas/restaurante/{restauranteId}
    static async obtenerPorRestaurante(restauranteId) {
        console.log(`📅 Obteniendo reservas del restaurante ID: ${restauranteId}...`);
        return await apiService.get(`/Reservas/restaurante/${restauranteId}`);
    }

    // GET /api/Reservas/fecha/{fecha}
    static async obtenerPorFecha(fecha) {
        console.log(`📅 Obteniendo reservas para fecha: ${fecha}...`);
        return await apiService.get(`/Reservas/fecha/${fecha}`);
    }

    // POST /api/Reservas
    static async crear(reservaData) {
        console.log('📅 Creando nueva reserva...', reservaData);
        return await apiService.post('/Reservas', reservaData);
    }

    // PUT /api/Reservas/{id}
    static async actualizar(id, reservaData) {
        console.log(`📅 Actualizando reserva ID: ${id}...`, reservaData);
        return await apiService.put(`/Reservas/${id}`, reservaData);
    }

    // DELETE /api/Reservas/{id}
    static async eliminar(id) {
        console.log(`📅 Eliminando reserva ID: ${id}...`);
        return await apiService.delete(`/Reservas/${id}`);
    }

    // PUT /api/Reservas/{id}/confirmar
    static async confirmar(id) {
        console.log(`📅 Confirmando reserva ID: ${id}...`);
        return await apiService.put(`/Reservas/${id}/confirmar`, {});
    }
}

// ==================== SERVICIO DE AUTENTICACIÓN ====================
class AuthService {
    static logout() {
        console.log('🚪 Cerrando sesión...');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login.html';
    }

    static getToken() {
        return localStorage.getItem('token');
    }

    static isAuthenticated() {
        return !!this.getToken();
    }

    static setUser(user) {
        localStorage.setItem('user', JSON.stringify(user));
    }

    static getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
}

// ==================== UTILIDADES ====================
class Utils {
    static formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('es-ES');
    }

    static formatCurrency(amount) {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(amount);
    }

    static showLoading() {
        // Puedes implementar un spinner global aquí
        console.log('⏳ Loading...');
    }

    static hideLoading() {
        console.log('✅ Loading complete');
    }

    static showError(message) {
        alert(`❌ Error: ${message}`);
    }

    static showSuccess(message) {
        alert(`✅ ${message}`);
    }
}

// ==================== INICIALIZACIÓN ====================
const apiService = new ApiService();

// Exportar TODOS los servicios al ámbito global
window.ApiService = ApiService;
window.apiService = apiService;

window.RestauranteService = RestauranteService;
window.PersonalService = PersonalService;
window.PlatilloService = PlatilloService;
window.ReservaService = ReservaService;
window.AuthService = AuthService;
window.Utils = Utils;

// Debug: Verificar que todos los servicios se cargaron
console.log('🚀 API.js loaded successfully!');
console.log('📋 Available services:', {
    RestauranteService,
    PersonalService,
    PlatilloService,
    ReservaService,
    AuthService,
    Utils
});

// Función global para probar la conexión
window.testAPIConnection = async () => {
    try {
        console.log('🧪 Testing API connection...');
        const restaurantes = await RestauranteService.obtenerTodos();
        console.log('✅ API Connection successful! Restaurants:', restaurantes);
        return true;
    } catch (error) {
        console.error('❌ API Connection failed:', error);
        return false;
    }
};