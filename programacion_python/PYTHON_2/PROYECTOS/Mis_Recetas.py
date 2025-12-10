import os  # Navegar en las carpetas
from pathlib import Path  # Construir rutas
from os import system  # Nos permite limpiar la pantalla y se elimina todo lo de antes

mi_ruta = Path(Path.home(), "Recetas")  # Accedemos a nuestra ruta

def contar_recetas(ruta):
    contador = 0  # Inicializamos el contador en 0
    for txt in Path(ruta).glob("**/*.txt"):  # Recorremos todos los archivos .txt en la ruta y sus subcarpetas
        contador += 1  # Incrementamos el contador por cada archivo encontrado
    return contador  # Devolvemos el total de recetas

def inicio():
    system('cls')  # Limpiamos la pantalla (en Windows)
    print('*' * 50)  # Imprimimos una línea de asteriscos
    print('*' * 5 + " Bienvenido al administrador de recetas " + '*' * 5)  # Mensaje de bienvenida
    print('*' * 50)  # Otra línea de asteriscos
    print('\n')  # Salto de línea
    print(f"Las recetas se encuentran en {mi_ruta}")  # Mostramos la ruta de las recetas
    print(f"Total recetas: {contar_recetas(mi_ruta)}")  # Mostramos el total de recetas

    eleccion_menu = 'x'  # Variable para la elección del menú, inicializada con un valor no numérico
    while not eleccion_menu.isnumeric() or int(eleccion_menu) not in range(1, 7):  # Mientras la elección no sea válida
        print("Elige una opcion:")  # Pedimos al usuario que elija una opción
        print('''
        [1] - Leer receta
        [2] - Crear receta nueva
        [3] - Crear categoria nueva
        [4] - Eliminar receta
        [5] - Eliminar categoria
        [6] - Salir del programa''')  # Opciones del menú
        eleccion_menu = input()  # Leemos la elección del usuario
    return int(eleccion_menu)  # Devolvemos la elección como entero

def mostrar_categorias(ruta):
    print("Categorias:")  # Mostramos el título de las categorías
    ruta_categorias = Path(ruta)  # Creamos un objeto Path con la ruta dada
    lista_categorias = []  # Lista para almacenar las categorías
    contador = 1  # Contador para numerar las categorías
    for carpeta in ruta_categorias.iterdir():  # Recorremos las subcarpetas en la ruta dada
        carpeta_str = str(carpeta.name)  # Obtenemos el nombre de la carpeta
        print(f"[{contador}] - {carpeta_str}")  # Mostramos la categoría con su número
        lista_categorias.append(carpeta)  # Añadimos la categoría a la lista
        contador += 1  # Incrementamos el contador
    return lista_categorias  # Devolvemos la lista de categorías

def elegir_categoria(lista):
    eleccion_correcta = 'x'  # Variable para la elección de la categoría, inicializada con un valor no numérico
    while not eleccion_correcta.isnumeric() or int(eleccion_correcta) not in range(1, len(lista) + 1):  # Mientras la elección no sea válida
        eleccion_correcta = input("\nElije una categoria: ")  # Pedimos al usuario que elija una categoría
    return lista[int(eleccion_correcta) - 1]  # Devolvemos la categoría elegida

def mostrar_recetas(ruta):
    print("Recetas:")  # Mostramos el título de las recetas
    ruta_recetas = Path(ruta)  # Creamos un objeto Path con la ruta dada
    lista_recetas = []  # Lista para almacenar las recetas
    contador = 1  # Contador para numerar las recetas
    for receta in ruta_recetas.glob('*.txt'):  # Recorremos los archivos .txt en la ruta dada
        receta_str = str(receta.name)  # Obtenemos el nombre de la receta
        print(f"[{contador}] - {receta_str}")  # Mostramos la receta con su número
        lista_recetas.append(receta)  # Añadimos la receta a la lista
        contador += 1  # Incrementamos el contador
    return lista_recetas 
