import random
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

def generar_tabla_bingo():
    # Crear una tabla vacía con 5 filas y 5 columnas
    tabla = [[0 for _ in range(5)] for _ in range(5)]

    # Rango de números por columna según las reglas del bingo
    rangos = [
        range(1, 20),  # Columna B
        range(20, 40), # Columna I
        range(40, 60), # Columna N
        range(60, 80), # Columna G
        range(80, 100)  # Columna O
    ]

    for columna, rango in enumerate(rangos):
        # Elegir 5 números únicos para cada columna
        numeros = random.sample(rango, 5)
        for fila in range(5):
            tabla[fila][columna] = numeros[fila]

    # Asignar el espacio libre en el centro de la tabla
    tabla[2][2] = "FREE"

    return tabla

def generar_pdf_tablas(nombre_archivo, cantidad):
    c = canvas.Canvas(nombre_archivo, pagesize=A4)
    ancho, alto = A4

    # Coordenadas iniciales
    margen_x = 50
    margen_y = alto - 100
    espacio_x = 200
    espacio_y = 150

    # Contador de tablas por página
    tablas_por_pagina = 0

    for i in range(cantidad):
        # Generar una tabla de bingo
        tabla = generar_tabla_bingo()

        # Calcular posición en la hoja
        x = margen_x + (tablas_por_pagina % 2) * espacio_x
        y = margen_y - (tablas_por_pagina // 2) * espacio_y

        # Dibujar tabla en el PDF
        dibujar_tabla(c, tabla, x, y)

        tablas_por_pagina += 1

        # Si llenamos la página, crear una nueva
        if tablas_por_pagina == 20:
            c.showPage()
            tablas_por_pagina = 0

    # Guardar el archivo PDF
    c.save()

def dibujar_tabla(c, tabla, x, y):
    # Dibujar encabezados de columna
    encabezados = ["B", "I", "N", "G", "O"]
    c.setFont("Helvetica-Bold", 12)
    for i, encabezado in enumerate(encabezados):
        c.drawString(x + i * 30, y + 60, encabezado)

    # Dibujar números de la tabla
    c.setFont("Helvetica", 10)
    for fila in range(5):
        for columna in range(5):
            valor = tabla[fila][columna]
            c.drawString(x + columna * 30, y + 40 - fila * 20, str(valor))

if __name__ == "__main__":
    cantidad = int(input("¿Cuántas tablas de bingo deseas generar? "))
    nombre_archivo = "tablas_bingo.pdf"
    generar_pdf_tablas(nombre_archivo, cantidad)
    print(f"Se han generado {cantidad} tablas de bingo en el archivo {nombre_archivo}.")