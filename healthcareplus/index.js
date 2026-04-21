const express = require('express');
const app = express();
const PORT = 3000;

const paciente = {
    nombre: 'María López',
    edad: 34,
    diagnostico: 'Hipertensión leve',
    estado: 'En tratamiento',
    medico: 'Dr. Carlos Ruiz',
    sala: 'Consulta Externa 4',
    ingreso: '14/04/2025'
};

app.get('/', (req, res) => {
    res.send(`<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HealthCarePlus | Registro de Pacientes</title>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
    <style>
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
            --bg: #f0f4f8;
            --white: #ffffff;
            --teal: #0d9488;
            --teal-dark: #0f766e;
            --teal-light: #ccfbf1;
            --blue: #0284c7;
            --text: #1e293b;
            --muted: #64748b;
            --border: #e2e8f0;
            --shadow: 0 4px 24px rgba(0,0,0,0.07);
        }

        body {
            font-family: 'DM Sans', sans-serif;
            background: var(--bg);
            color: var(--text);
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        .top-bar {
            height: 4px;
            background: linear-gradient(90deg, var(--teal), var(--blue));
        }

        nav {
            background: var(--white);
            padding: 16px 40px;
            display: flex;
            align-items: center;
            border-bottom: 1px solid var(--border);
            box-shadow: var(--shadow);
        }

        .nav-brand {
            display: flex;
            align-items: center;
            gap: 12px;
            font-weight: 700;
            color: var(--teal-dark);
            font-size: 1.2rem;
        }

        main {
            flex: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            background: var(--white);
            width: 100%;
            max-width: 500px;
            border-radius: 16px;
            padding: 32px;
            box-shadow: var(--shadow);
        }

        .header {
            margin-bottom: 24px;
            text-align: center;
        }

        .header h1 {
            font-size: 1.5rem;
            color: var(--text);
        }

        .header p {
            color: var(--teal);
            font-weight: 500;
            font-size: 0.9rem;
        }

        .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }

        .field {
            margin-bottom: 16px;
        }

        .label {
            display: block;
            font-size: 0.75rem;
            text-transform: uppercase;
            color: var(--muted);
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }

        .value {
            font-weight: 500;
            color: var(--text);
            font-size: 1rem;
        }

        .full-width {
            grid-column: span 2;
        }

        .status-badge {
            display: inline-block;
            padding: 6px 12px;
            background: var(--teal-light);
            color: var(--teal-dark);
            border-radius: 8px;
            font-size: 0.85rem;
            font-weight: 600;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="top-bar"></div>
    <nav>
        <div class="nav-brand">
            <span style="background: var(--teal); color: white; padding: 4px 8px; border-radius: 6px;">H+</span>
            HealthCarePlus
        </div>
    </nav>

    <main>
        <div class="container">
            <div class="header">
                <h1>Ficha Médica Digital</h1>
                <p>Sistema de Registro de Pacientes - Funcionando Correctamente</p>
            </div>

            <div class="info-grid">
                <div class="field full-width">
                    <span class="label">Nombre del Paciente</span>
                    <p class="value">${paciente.nombre}</p>
                </div>
                
                <div class="field">
                    <span class="label">Edad</span>
                    <p class="value">${paciente.edad} años</p>
                </div>

                <div class="field">
                    <span class="label">Fecha de Ingreso</span>
                    <p class="value">${paciente.ingreso}</p>
                </div>

                <div class="field full-width">
                    <span class="label">Médico Asignado</span>
                    <p class="value">${paciente.medico}</p>
                </div>

                <div class="field full-width">
                    <span class="label">Diagnóstico Principal</span>
                    <p class="value">${paciente.diagnostico}</p>
                </div>

                <div class="field">
                    <span class="label">Sala / Ubicación</span>
                    <p class="value">${paciente.sala}</p>
                </div>

                <div class="field">
                    <span class="label">Estado Actual</span>
                    <span class="status-badge">${paciente.estado}</span>
                </div>
            </div>
        </div>
    </main>
</body>
</html>`);
});

app.listen(PORT, () => {
    console.log(`Servidor de HealthCarePlus corriendo en http://localhost:${PORT}`);
});