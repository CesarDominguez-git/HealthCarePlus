# HealthCarePlus - Gestión de Pacientes

Sistema backend desarrollado para **HealthCarePlus** con el fin de gestionar el registro de entrada de pacientes mediante un servidor local.

## Objetivos del Proyecto
* Configuración de entorno de desarrollo profesional.
* Gestión de paquetes mediante NPM.
* Creación de rutas (Routes) con Express.
* Verificación de conectividad vía navegador.

## Escenario
El servidor confirma la operatividad del sistema médico con el mensaje:
> **"Sistema de Registro de Pacientes - Funcionando Correctamente"**

### Datos del Paciente
El sistema procesa la siguiente información:
- **Nombre:** Ana García
- **Edad:** 28 años
- **Diagnóstico:** Evaluación General
- **Estado:** Estable / En Espera

## Pasos para ejecución
```bash
# Inicializar proyecto
npm init -y

# Instalar Express
npm install express

# Ejecutar aplicación
node server.js
