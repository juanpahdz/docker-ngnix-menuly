#!/usr/bin/env node
// Script para probar la configuración del servidor

const http = require('http');
const fs = require('fs');
const path = require('path');

console.log('🧪 Iniciando pruebas del servidor Nginx multi-cliente...\n');

// Verificar archivos de configuración
function verificarArchivos() {
    console.log('📂 Verificando archivos de configuración...');
    
    const archivosRequeridos = [
        'docker-compose.yml',
        'Dockerfile',
        'nginx/nginx.conf',
        'nginx/conf.d/default.conf',
        'scripts/entrypoint.sh'
    ];
    
    let archivosOK = true;
    
    archivosRequeridos.forEach(archivo => {
        const rutaCompleta = path.join(__dirname, '..', archivo);
        if (fs.existsSync(rutaCompleta)) {
            console.log(`   ✅ ${archivo}`);
        } else {
            console.log(`   ❌ ${archivo} - NO ENCONTRADO`);
            archivosOK = false;
        }
    });
    
    return archivosOK;
}

// Verificar estructura de clientes
function verificarClientes() {
    console.log('\n👥 Verificando clientes...');
    
    const clientesDir = path.join(__dirname, '..', 'clients');
    
    if (!fs.existsSync(clientesDir)) {
        console.log('   ❌ Directorio clients/ no existe');
        return false;
    }
    
    const clientes = fs.readdirSync(clientesDir, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name);
    
    if (clientes.length === 0) {
        console.log('   ⚠️  No hay clientes configurados');
        return false;
    }
    
    clientes.forEach(cliente => {
        const clienteDir = path.join(clientesDir, cliente);
        const archivosCliente = ['index.html', 'style.css', 'script.js'];
        
        console.log(`   📁 ${cliente}:`);
        
        archivosCliente.forEach(archivo => {
            const rutaArchivo = path.join(clienteDir, archivo);
            if (fs.existsSync(rutaArchivo)) {
                console.log(`      ✅ ${archivo}`);
            } else {
                console.log(`      ❌ ${archivo} - NO ENCONTRADO`);
            }
        });
    });
    
    return true;
}

// Verificar configuración Docker
function verificarDocker() {
    console.log('\n🐳 Verificando configuración Docker...');
    
    const { execSync } = require('child_process');
    
    try {
        // Verificar Docker
        execSync('docker --version', { stdio: 'ignore' });
        console.log('   ✅ Docker instalado');
        
        // Verificar Docker Compose
        execSync('docker-compose --version', { stdio: 'ignore' });
        console.log('   ✅ Docker Compose instalado');
        
        return true;
    } catch (error) {
        console.log('   ❌ Docker o Docker Compose no están instalados');
        console.log('   💡 Instala Docker Desktop: https://www.docker.com/products/docker-desktop');
        return false;
    }
}

// Probar configuración de red
function probarRed() {
    console.log('\n🌐 Probando configuración de red...');
    
    // Verificar si el contenedor está corriendo
    const { execSync } = require('child_process');
    
    try {
        const result = execSync('docker-compose ps', { encoding: 'utf8' });
        
        if (result.includes('nginx') && result.includes('Up')) {
            console.log('   ✅ Contenedor Nginx está corriendo');
            return true;
        } else {
            console.log('   ⚠️  Contenedor Nginx no está corriendo');
            console.log('   💡 Ejecuta: npm run start');
            return false;
        }
    } catch (error) {
        console.log('   ❌ Error al verificar contenedores');
        console.log('   💡 Ejecuta: npm run start');
        return false;
    }
}

// Probar conectividad HTTP
function probarHTTP() {
    return new Promise((resolve) => {
        console.log('\n🔗 Probando conectividad HTTP...');
        
        const hosts = [
            'localhost',
            'cliente1.localhost',
            'cliente2.localhost'
        ];
        
        let promesas = hosts.map(host => {
            return new Promise((resolveHost) => {
                const options = {
                    hostname: 'localhost',
                    port: 80,
                    path: '/',
                    method: 'GET',
                    headers: {
                        'Host': host
                    },
                    timeout: 5000
                };
                
                const req = http.request(options, (res) => {
                    console.log(`   ✅ ${host} - Estado: ${res.statusCode}`);
                    resolveHost(true);
                });
                
                req.on('error', (err) => {
                    console.log(`   ❌ ${host} - Error: ${err.message}`);
                    resolveHost(false);
                });
                
                req.on('timeout', () => {
                    console.log(`   ⏰ ${host} - Timeout`);
                    req.destroy();
                    resolveHost(false);
                });
                
                req.end();
            });
        });
        
        Promise.all(promesas).then(resultados => {
            const exitosos = resultados.filter(r => r).length;
            console.log(`\n📊 Resumen: ${exitosos}/${hosts.length} hosts respondieron correctamente`);
            resolve(exitosos > 0);
        });
    });
}

// Generar reporte de configuración
function generarReporte() {
    console.log('\n📋 REPORTE DE CONFIGURACIÓN');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    const clientesDir = path.join(__dirname, '..', 'clients');
    const clientes = fs.existsSync(clientesDir) ? 
        fs.readdirSync(clientesDir, { withFileTypes: true })
        .filter(dirent => dirent.isDirectory())
        .map(dirent => dirent.name) : [];
    
    console.log(`📁 Clientes configurados: ${clientes.length}`);
    clientes.forEach(cliente => {
        console.log(`   • ${cliente} → http://${cliente}.localhost`);
    });
    
    console.log(`\n🌐 URLs de acceso:`);
    console.log(`   • Principal: http://localhost`);
    console.log(`   • Admin: http://localhost/admin/clientes`);
    clientes.forEach(cliente => {
        console.log(`   • ${cliente}: http://${cliente}.localhost`);
    });
    
    console.log(`\n🚀 Comandos útiles:`);
    console.log(`   • Iniciar: npm run start`);
    console.log(`   • Parar: npm run stop`);
    console.log(`   • Ver logs: npm run logs`);
    console.log(`   • Nuevo cliente: npm run new-client [nombre]`);
    console.log(`   • Reiniciar: npm run restart`);
    
    console.log(`\n💡 Próximos pasos:`);
    console.log(`   1. Configura tu dominio en producción`);
    console.log(`   2. Agrega certificados SSL si es necesario`);
    console.log(`   3. Configura tu DNS para apuntar subdominios`);
    console.log(`   4. Despliega con Dokploy`);
}

// Ejecutar todas las pruebas
async function ejecutarPruebas() {
    const resultados = {
        archivos: verificarArchivos(),
        clientes: verificarClientes(),
        docker: verificarDocker(),
        red: probarRed()
    };
    
    // Probar HTTP solo si Docker está OK
    if (resultados.docker && resultados.red) {
        resultados.http = await probarHTTP();
    } else {
        resultados.http = false;
        console.log('\n🔗 Saltando pruebas HTTP (Docker no disponible)');
    }
    
    // Mostrar resumen
    console.log('\n🎯 RESUMEN DE PRUEBAS');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    Object.entries(resultados).forEach(([prueba, resultado]) => {
        const icono = resultado ? '✅' : '❌';
        console.log(`${icono} ${prueba.charAt(0).toUpperCase() + prueba.slice(1)}`);
    });
    
    const exito = Object.values(resultados).every(r => r);
    
    if (exito) {
        console.log('\n🎉 ¡Todas las pruebas pasaron! El servidor está listo.');
    } else {
        console.log('\n⚠️  Algunas pruebas fallaron. Revisa la configuración.');
    }
    
    generarReporte();
    
    return exito;
}

// Ejecutar si se llama directamente
if (require.main === module) {
    ejecutarPruebas().then(exito => {
        process.exit(exito ? 0 : 1);
    }).catch(error => {
        console.error('❌ Error durante las pruebas:', error);
        process.exit(1);
    });
}

module.exports = { ejecutarPruebas };