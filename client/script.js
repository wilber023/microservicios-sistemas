// Configuración de API para Docker
const getApiBaseUrl = () => {
    // En Docker, el backend se comunica a través del nombre del contenedor
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        // Desarrollo local
        return 'http://localhost:5000/api';
    } else {
        // Producción o Docker
        return `http://${window.location.hostname}:5000/api`;
    }
};

const API_BASE_URL = getApiBaseUrl();
console.log('🐳 API URL configurada:', API_BASE_URL);

let usuarios = [];
let gastoEditando = null;

// Categorías predefinidas
const categorias = [
    'Alimentación',
    'Transporte',
    'Entretenimiento',
    'Salud',
    'Educación',
    'Hogar',
    'Ropa',
    'Tecnología',
    'Viajes',
    'Otros'
];

// Función para mostrar toast
function mostrarToast(mensaje, tipo = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${tipo === 'success' ? 'success' : tipo === 'error' ? 'danger' : 'info'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">${mensaje}</div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    const container = document.getElementById('toastContainer');
    container.appendChild(toast);
    
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    toast.addEventListener('hidden.bs.toast', () => {
        container.removeChild(toast);
    });
}

// Función para inicializar la aplicación
async function inicializarApp() {
    await cargarUsuarios();
    cargarCategorias();
    await cargarGastos();
}

// Función para cargar usuarios
async function cargarUsuarios() {
    try {
        const response = await fetch(`${API_BASE_URL}/usuarios/todos`);
        if (response.ok) {
            usuarios = await response.json();
            actualizarSelectUsuarios();
        } else {
            mostrarToast('Error al cargar usuarios', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión al cargar usuarios', 'error');
        console.error('Error:', error);
    }
}

// Función para actualizar el select de usuarios
function actualizarSelectUsuarios() {
    const selectUsuario = document.getElementById('usuarioId');
    const filtroUsuario = document.getElementById('filtroUsuario');
    
    // Limpiar selects
    selectUsuario.innerHTML = '<option value="">Seleccionar usuario...</option>';
    filtroUsuario.innerHTML = '<option value="">Todos los usuarios</option>';
    
    usuarios.forEach(usuario => {
        // Select del formulario
        const option1 = document.createElement('option');
        option1.value = usuario.id;
        option1.textContent = `${usuario.nombre} (@${usuario.username})`;
        selectUsuario.appendChild(option1);
        
        // Select del filtro
        const option2 = document.createElement('option');
        option2.value = usuario.id;
        option2.textContent = `${usuario.nombre} (@${usuario.username})`;
        filtroUsuario.appendChild(option2);
    });
}

// Función para cargar categorías
function cargarCategorias() {
    const selectCategoria = document.getElementById('categoria');
    selectCategoria.innerHTML = '<option value="">Seleccionar categoría...</option>';
    
    categorias.forEach(categoria => {
        const option = document.createElement('option');
        option.value = categoria;
        option.textContent = categoria;
        selectCategoria.appendChild(option);
    });
}

// Función para registrar nuevo usuario
async function registrarUsuario() {
    const form = document.getElementById('registroForm');
    const nombre = document.getElementById('nombreCompleto').value.trim();
    const username = document.getElementById('nombreUsuario').value.trim();
    const email = document.getElementById('correoElectronico').value.trim();
    const password = document.getElementById('contrasena').value;

    if (!nombre || !username || !email || !password) {
        mostrarToast('Todos los campos son obligatorios', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/usuarios/registro`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: nombre,
                username: username,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            mostrarToast('Usuario registrado exitosamente', 'success');
            
            // Cerrar modal y limpiar formulario
            const modal = bootstrap.Modal.getInstance(document.getElementById('registroModal'));
            modal.hide();
            form.reset();
            
            // Recargar la lista de usuarios
            await cargarUsuarios();
        } else {
            mostrarToast(data.error || 'Error al registrar usuario', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión', 'error');
        console.error('Error:', error);
    }
}

// Función para cargar gastos
async function cargarGastos() {
    try {
        const response = await fetch(`${API_BASE_URL}/gastos`);
        if (response.ok) {
            const gastos = await response.json();
            mostrarGastos(gastos);
        } else {
            mostrarToast('Error al cargar gastos', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión al cargar gastos', 'error');
        console.error('Error:', error);
    }
}

// Función para mostrar gastos en la tabla
function mostrarGastos(gastos) {
    const tbody = document.getElementById('gastosTableBody');
    tbody.innerHTML = '';

    if (gastos.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center py-4">
                    <i class="fas fa-receipt fa-2x text-muted mb-2"></i>
                    <p class="text-muted mb-0">No hay gastos registrados</p>
                </td>
            </tr>
        `;
        return;
    }

    gastos.forEach(gasto => {
        const usuario = usuarios.find(u => u.id === gasto.usuario_id) || { nombre: 'Usuario no encontrado', username: 'desconocido' };
        const fecha = new Date(gasto.fecha).toLocaleDateString('es-ES');
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${gasto.descripcion}</td>
            <td>$${parseFloat(gasto.monto).toLocaleString('es-ES', { minimumFractionDigits: 2 })}</td>
            <td><span class="badge bg-secondary">${gasto.categoria}</span></td>
            <td>${usuario.nombre} (@${usuario.username})</td>
            <td>${fecha}</td>
            <td>
                <div class="btn-group" role="group">
                    <button class="btn btn-sm btn-outline-primary" onclick="editarGasto('${gasto.id}')" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger" onclick="confirmarEliminar('${gasto.id}')" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Función para guardar gasto (crear o actualizar)
async function guardarGasto() {
    const descripcion = document.getElementById('descripcion').value.trim();
    const monto = parseFloat(document.getElementById('monto').value);
    const categoria = document.getElementById('categoria').value;
    const usuarioId = document.getElementById('usuarioId').value; // Sin parseInt porque es UUID

    console.log('Valores del formulario:', {
        descripcion, 
        monto, 
        categoria, 
        usuarioId,
        montoRaw: document.getElementById('monto').value,
        usuarioIdRaw: document.getElementById('usuarioId').value
    });

    if (!descripcion || !monto || !categoria || !usuarioId) {
        mostrarToast('Todos los campos son obligatorios', 'error');
        console.log('Validación fallida:', {
            descripcion: !!descripcion,
            monto: !!monto && !isNaN(monto),
            categoria: !!categoria,
            usuarioId: !!usuarioId
        });
        return;
    }

    if (monto <= 0) {
        mostrarToast('El monto debe ser mayor a 0', 'error');
        return;
    }

    const gastoData = {
        descripcion,
        monto,
        categoria,
        usuario_id: usuarioId
    };

    try {
        let response;
        if (gastoEditando) {
            // Actualizar gasto existente
            response = await fetch(`${API_BASE_URL}/gastos/${gastoEditando}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(gastoData)
            });
        } else {
            // Crear nuevo gasto
            response = await fetch(`${API_BASE_URL}/gastos`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(gastoData)
            });
        }

        if (response.ok) {
            mostrarToast(gastoEditando ? 'Gasto actualizado exitosamente' : 'Gasto creado exitosamente', 'success');
            limpiarFormulario();
            await cargarGastos();
        } else {
            const errorData = await response.json();
            mostrarToast(errorData.error || 'Error al guardar gasto', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión', 'error');
        console.error('Error:', error);
    }
}

// Función para editar gasto
async function editarGasto(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/gastos/${id}`);
        if (response.ok) {
            const gasto = await response.json();
            
            // Llenar el formulario con los datos del gasto
            document.getElementById('descripcion').value = gasto.descripcion;
            document.getElementById('monto').value = gasto.monto;
            document.getElementById('categoria').value = gasto.categoria;
            document.getElementById('usuarioId').value = gasto.usuario_id;
            
            // Cambiar el texto del botón y establecer modo edición
            gastoEditando = id;
            document.getElementById('guardarBtn').innerHTML = '<i class="fas fa-save me-1"></i>Actualizar Gasto';
            document.getElementById('cancelarBtn').style.display = 'inline-block';
            document.getElementById('formTitle').textContent = 'Editar Gasto';
            
            // Scroll al formulario
            document.getElementById('gastoForm').scrollIntoView({ behavior: 'smooth' });
        } else {
            mostrarToast('Error al cargar datos del gasto', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión', 'error');
        console.error('Error:', error);
    }
}

// Función para confirmar eliminación
function confirmarEliminar(id) {
    document.getElementById('confirmMessage').textContent = '¿Estás seguro de que deseas eliminar este gasto?';
    document.getElementById('confirmBtn').onclick = () => eliminarGasto(id);
    
    const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
    modal.show();
}

// Función para eliminar gasto
async function eliminarGasto(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/gastos/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            mostrarToast('Gasto eliminado exitosamente', 'success');
            await cargarGastos();
            
            // Cerrar modal de confirmación
            const modal = bootstrap.Modal.getInstance(document.getElementById('confirmModal'));
            modal.hide();
        } else {
            mostrarToast('Error al eliminar gasto', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión', 'error');
        console.error('Error:', error);
    }
}

// Función para cancelar edición
function cancelarEdicion() {
    limpiarFormulario();
}

// Función para limpiar formulario
function limpiarFormulario() {
    document.getElementById('gastoForm').reset();
    gastoEditando = null;
    document.getElementById('guardarBtn').innerHTML = '<i class="fas fa-plus me-1"></i>Agregar Gasto';
    document.getElementById('cancelarBtn').style.display = 'none';
    document.getElementById('formTitle').textContent = 'Agregar Nuevo Gasto';
}

// Función para filtrar gastos por usuario
async function filtrarPorUsuario() {
    const usuarioId = document.getElementById('filtroUsuario').value;
    
    try {
        let url = `${API_BASE_URL}/gastos`;
        if (usuarioId) {
            url += `/usuario/${usuarioId}`;
        }
        
        const response = await fetch(url);
        if (response.ok) {
            const gastos = await response.json();
            mostrarGastos(gastos);
        } else {
            mostrarToast('Error al filtrar gastos', 'error');
        }
    } catch (error) {
        mostrarToast('Error de conexión', 'error');
        console.error('Error:', error);
    }
}

// Función para mostrar modal de usuarios
function mostrarUsuarios() {
    // Actualizar la lista de usuarios en el modal
    const usuariosList = document.getElementById('usuariosList');
    usuariosList.innerHTML = '';
    
    if (usuarios.length === 0) {
        usuariosList.innerHTML = '<p class="text-muted">No hay usuarios registrados</p>';
    } else {
        usuarios.forEach(usuario => {
            const div = document.createElement('div');
            div.className = 'border rounded p-3 mb-2';
            div.innerHTML = `
                <h6 class="mb-1">${usuario.nombre}</h6>
                <small class="text-muted">@${usuario.username} • ${usuario.email}</small>
            `;
            usuariosList.appendChild(div);
        });
    }
    
    const modal = new bootstrap.Modal(document.getElementById('usuariosModal'));
    modal.show();
}

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', inicializarApp);