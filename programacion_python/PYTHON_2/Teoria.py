text=input("Ingrese un texto por favovr")
letras=[]

text = text.lower()

letras.append(input('Ingrese la letra que quiere buscar: ').lower())
letras.append(input('Ingrese la letra que quiere buscar: ').lower())
letras.append(input('Ingrese la letra que quiere buscar: ').lower())

print('\n')
print('CANTIDAD DE LETRAS')
cantidad_letras=text.count(letras[0])
cantidad_letras2=text.count(letras[1])
cantidad_letras3=text.count(letras[2])

print(f'La cantidad letras {letras[0]} es {cantidad_letras}')
print(f'La cantidad letras {letras[1]} es {cantidad_letras2}')
print(f'La cantidad letras {letras[2]} es {cantidad_letras3}')
#Metdod indes 
text2='Hola nicolas granda costa'
res=text2.index('a')
print(res)
#Práctica Método Index() 1

palabra = "ordenador"
 
print(palabra[4])
#Práctica Método Index() 2

frase = "En teoría, la teoría y la práctica son los mismos. En la práctica, no lo son."
 
print(frase.index("práctica"))
#Práctica Método Index() 3

frase = "En teoría, la teoría y la práctica son los mismos. En la práctica, no lo son."
 
print(frase.rindex("práctica"))
#Práctica Sub-Strings 1

frase = "Controlar la complejidad es la esencia de la programación"
 
print(frase[:9])
#Práctica Sub-Strings 2

frase = "Nunca confíes en un ordenador que no puedas lanzar por una ventana"
 
print(frase[8::3])
#Práctica Sub-Strings 3

frase = "Es genial trabajar con ordenadores. No discuten, lo recuerdan todo y no se beben tu cerveza"
 
print(frase[::-1])
#Práctica Métodos de String 1

frase = "Especialmente en las comunicaciones electrónicas, la escritura enteramente en mayúsculas equivale a gritar."
 
print(frase.upper())
#Práctica Métodos de String 2

lista_palabras = ["La","legibilidad","cuenta."]
 
frase = " ".join(lista_palabras)
 
print(frase)
#Práctica Métodos de String 3

frase = "Si la implementación es difícil de explicar, puede que sea una mala idea."
 
print(frase.replace("difícil", "fácil").replace("mala","buena"))
#Práctica Propiedades de Strings 1

palabra = "Repetición"
 
print(palabra * 15)
#Práctica Propiedades de Strings 2

haiku = '''
Tierra mojada
mis recuerdos de viaje,
entre las lluvias
'''
 
print("agua" not in haiku)
#Práctica Propiedades de Strings 3

palabra = "electroencefalografista"
 
print(len(palabra))
#Práctica Listas 1

mi_lista = ["uno", 2, 3.33, "four", True]
#Práctica Listas 2

medios_transporte = ["avión", "auto", "barco", "bicicleta"]
medios_transporte.append("motocicleta")
#Práctica Listas 3

frutas = ["manzana", "banana", "mango", "cereza", "sandía"]
 
eliminado = frutas.pop(2)
#Práctica Diccionarios 1

mi_dic = {"nombre":"Karen", "apellido":"Jurgens", "edad":35, "ocupacion":"Periodista"}
#Práctica Diccionarios 2

mi_dict = {"valores_1":{"v1":3,"v2":6},"puntos":{"points1":9,"points2":[10,300,15]}}
print(mi_dict["puntos"]["points2"][1])
#Práctica Diccionarios 3

mi_dic = {"nombre":"Karen", "apellido":"Jurgens", "edad":35, "ocupacion":"Periodista"}
 
mi_dic["edad"] = 36
mi_dic["ocupacion"] = "Editora"
mi_dic["pais"] = "Colombia"
#Práctica Tuples 1

mi_tupla = (1, 2, 3, 2, 3, 1, 3, 2, 3, 3, 3, 1, 3, 2, 2, 1, 3, 2)
 
print(mi_tupla.count(2))
#Práctica Tuples 2

mi_tupla = (1, 2, 3, 2, 3, 1, 3, 2)
 
mi_lista = list(mi_tupla)
#Práctica Tuples 3

mi_tupla = (1, 2, 3, 4)
 
a, b, c, d = mi_tupla
#Práctica Sets 1

mi_set_1 = {1, 2, "tres", "cuatro"}
mi_set_2 = {"tres", 4, 5}
mi_set_3 = mi_set_1.union(mi_set_2)
#Práctica Sets 2

sorteo = {"Camila", "Margarita", "Axel", "Jorge", "Miguel", "Mónica"}
sorteo.pop()
#Práctica Sets 3

sorteo = {"Camila", "Margarita", "Axel", "Jorge", "Miguel", "Mónica"}
sorteo.add("Damián")
#Práctica Booleanos 1

prueba = 1 == 2
#Práctica Booleanos 2

print((17834/34)>87*56)
#Práctica Booleanos 3

print(25**0.5==5)
#Práctica Métodos y Ayuda 1

print(",:_#,,,,,,:::____##Pyt%on_ _Total,,,,,,::#".lstrip(",:%_#"))
#Práctica Métodos y Ayuda 2

frutas = ["mango", "banana", "cereza", "ciruela", "pomelo"] 
frutas.insert(3,"naranja")
#Práctica Métodos y Ayuda 3

marcas_smartphones = {"Samsung", "Xiaomi", "Apple", "Huawei", "LG"}
 
marcas_tv = {"Sony", "Philips", "Samsung", "LG"}
 
conjuntos_aislados = marcas_tv.isdisjoint(marcas_smartphones)
#Práctica Crear Funciones 1

def saludar():
    print("¡Hola mundo!")
#Práctica Crear Funciones 2

nombre_persona = "Luis"
 
def bienvenida(nombre_persona):
    print(f'¡Bienvenido {nombre_persona}!')
#Práctica Crear Funciones 3

un_numero = 5
 
def cuadrado(un_numero):
    print(un_numero**2)
#Práctica Return 1

def potencia(num1, num2):
    return num1**num2
#Práctica Return 2

dolares = 1200
 
def usd_a_eur(dolares):
    return dolares*0.90
#Práctica Return 3

palabra = "Curso de Python"
 
def invertir_palabra(palabra):
    palabra = palabra[::-1]
    palabra = palabra.upper()
    return palabra
#Práctica Funciones Dinámicas 1

lista_numeros = [1,-50,502,-5000,755,600,33,61]
 
def todos_positivos(lista_numeros):
    for numero in lista_numeros:
        if numero < 0:
            return False
        else:
            pass
    return True
#Práctica Funciones Dinámicas 2

lista_numeros = [1,50,500,5000,750,600]
 
def suma_menores(lista_numeros):
    suma=0
    for numero in lista_numeros:
        if numero in range(1,1000):
            suma += numero
        else:
            pass
    return suma
#Práctica Funciones Dinámicas 3

lista_numeros = [1,50,502,5000,755,600,33,61]
 
def cantidad_pares(lista_numeros):
    cantidad=0
    for numero in lista_numeros:
        if numero % 2 == 0:
            cantidad += 1
        else:
            pass
    return cantidad
#Práctica sobre Interacción entre Funciones 1

import random
 
def lanzar_dados():
    return random.randint(1,6), random.randint(1,6)
 
def evaluar_jugada(dado1, dado2):
    suma_dados = dado1 + dado2
    if suma_dados <= 6:
        return f"La suma de tus dados es {suma_dados}. Lamentable"
    elif suma_dados > 6 and suma_dados < 10:
        return f"La suma de tus dados es {suma_dados}. Tienes buenas chances"
    else:
        return f"La suma de tus dados es {suma_dados}. Parece una jugada ganadora"
#Práctica sobre Interacción entre Funciones 2

lista_numeros = [1,2,15,7,2,8]
 
def reducir_lista(lista):
    lista = list(set(lista))
    lista.sort()
    lista.pop(-1)
    return lista
 
def promedio(lista):
    valor_medio = sum(lista)/len(lista)
    return valor_medio
#Práctica sobre Interacción entre Funciones 3

lista_numeros = [1,2,15,7,2,8]
 
import random
 
def lanzar_moneda():
    resultado = random.choice(["Cara", "Cruz"])
    return resultado
 
def probar_suerte(moneda, lista):
    if moneda == "Cara":
        print("La lista se autodestruirá")
        return []
    elif moneda == "Cruz":
        print("La lista fue salvada")
        return lista
#Práctica sobre Argumentos Indefinidos (*args) 1

def suma_cuadrados(*args):
    suma = 0
    for arg in args:
        suma += arg**2
    
    return suma
#Práctica sobre Argumentos Indefinidos (*args) 2

def suma_absolutos(*args):
    suma = 0
    for arg in args:
        suma += abs(arg)
    
    return suma
#Práctica sobre Argumentos Indefinidos (*args) 3

def numeros_persona(nombre, *args):
    suma_numeros = sum(args)
    return f'{nombre}, la suma de tus números es {suma_numeros}'
#Práctica sobre Argumentos Indefinidos (*kwargs) te  permiten pasar diccionarios con difetentes variables y a su vez trabajar con ellas 1

def cantidad_atributos(**kwargs):
    cantidad = 0
    for clave in kwargs.items():
        cantidad += 1
    return cantidad
#Práctica sobre Argumentos Indefinidos (*kwargs) 2

def lista_atributos(**kwargs):
    lista = []
    for valor in kwargs.values():
        lista.append(valor)
    return lista
#Práctica sobre Argumentos Indefinidos (*kwargs) 3

def describir_persona(nombre, **kwargs):
    print(f"Características de {nombre}:")
    for clave, valor in kwargs.items():
        print(f'{clave}: {valor}')