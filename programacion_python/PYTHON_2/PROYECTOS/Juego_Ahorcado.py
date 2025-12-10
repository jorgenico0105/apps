from random import choice  # Importamos choice del módulo random para elegir una palabra aleatoriamente

palabras = ['panadero', 'dinosaurio', 'helipuerto', 'tiburon']  # Lista de palabras posibles para el juego
letras_correctas = []  # Lista para almacenar las letras correctas
letras_incorrectas = []  # Lista para almacenar las letras incorrectas
intentos = 6  # Número de intentos permitidos
aciertos = 0  # Número de aciertos iniciales
juego_terminado = False  # Indicador de si el juego ha terminado

def elegir_palbra(lista_palabras):
    palabra_elegida = choice(lista_palabras)  # Elegimos una palabra aleatoria de la lista
    letras_unicas = len(set(palabra_elegida))  # Contamos las letras únicas en la palabra elegida
    return palabra_elegida, letras_unicas  # Devolvemos la palabra elegida y el número de letras únicas

def pedir_letra():
    letra_elegida = ''  # Inicializamos la letra elegida como una cadena vacía
    es_valida = False  # Indicador de si la letra elegida es válida
    abecedario = 'abcdefghijklmnñopqrstuvwxyz'  # Alfabeto español

    while not es_valida:  # Mientras la letra elegida no sea válida
        letra_elegida = input("Elige una letra: ")  # Pedimos al usuario que elija una letra
        if letra_elegida in abecedario and len(letra_elegida) == 1:  # Si la letra está en el alfabeto y es una sola letra
            es_valida = True  # Marcamos la letra como válida
        else:
            print("No has elegido una letra correcta")  # Mostramos un mensaje de error

    return letra_elegida  # Devolvemos la letra elegida

def mostrar_nuevo_tablero(palabra_elegida):
    lista_oculta = []  # Lista para almacenar la representación oculta de la palabra

    for l in palabra_elegida:  # Recorremos cada letra en la palabra elegida
        if l in letras_correctas:  # Si la letra está en la lista de letras correctas
            lista_oculta.append(l)  # Añadimos la letra a la lista oculta
        else:
            lista_oculta.append('-')  # Añadimos un guion a la lista oculta

    print(' '.join(lista_oculta))  # Imprimimos la lista oculta como una cadena separada por espacios

def chequear_letra(letra_elegida, palabra_oculta, vidas, coincidencias):
    fin = False  # Indicador de si el juego ha terminado

    if letra_elegida in palabra_oculta:  # Si la letra elegida está en la palabra oculta
        letras_correctas.append(letra_elegida)  # Añadimos la letra a la lista de letras correctas
        coincidencias += 1  # Incrementamos el número de coincidencias
    else:
        letras_incorrectas.append(letra_elegida)  # Añadimos la letra a la lista de letras incorrectas
        vidas -= 1  # Decrementamos el número de vidas

    if vidas == 0:  # Si nos quedamos sin vidas
        fin = perder()  # Llamamos a la función perder
    elif coincidencias == letras_unicas:  # Si encontramos todas las letras únicas
        fin = ganar(palabra_oculta)  # Llamamos a la función ganar

    return vidas, fin, coincidencias  # Devolvemos las vidas restantes, el indicador de fin del juego y las coincidencias

def perder():
    print("Te has quedado sin vidas")  # Imprimimos un mensaje de que hemos perdido
    print("La palabra oculta era " + palabra)  # Mostramos la palabra oculta
    return True  # Indicamos que el juego ha terminado

def ganar(palabra_descubierta):
    mostrar_nuevo_tablero(palabra_descubierta)  # Mostramos el tablero con la palabra descubierta
    print("Felicitaciones, has encontrado la palabra!!!")  # Imprimimos un mensaje de felicitaciones
    return True  # Indicamos que el juego ha terminado

palabra, letras_unicas = elegir_palbra(palabras)  # Elegimos una palabra aleatoria y obtenemos el número de letras únicas

while not juego_terminado:  # Mientras el juego no haya terminado
    print('\n' + '*' * 20 + '\n')  # Imprimimos una línea de asteriscos
    mostrar_nuevo_tablero(palabra)  # Mostramos el tablero con la palabra oculta
    print('\n')
    print('Letras incorrectas: ' + '-'.join(letras_incorrectas))  # Mostramos las letras incorrectas
    print(f'Vidas: {intentos}')  # Mostramos el número de vidas restantes
    print('\n' + '*' * 20 + '\n')
    letra = pedir_letra()  # Pedimos una letra al usuario

    intentos, terminado, aciertos = chequear_letra(letra, palabra, intentos, aciertos)  # Chequeamos la letra elegida

    juego_terminado = terminado  # Actualizamos el indicador de fin del juego
