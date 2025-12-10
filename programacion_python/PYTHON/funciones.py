def miFuncion():
    print('Primera funcion')

miFuncion()

def imprime_dato(nombre,apellido):#argumento
    print('el nombre es ',nombre,apellido)

imprime_dato("Jorge",'Granda')#parametro

#rebibir muchos argumento e imprimirlos como una tupla
def muchos_datos(*datos):
    for i in range(0,3):
     print("los datos son",datos[i])

muchos_datos('hola','quemas','quete dire ')

def nombre_completo(apellido,nombre):
   print(nombre,apellido)
#definicion de argumento desde antes
nombre_completo(nombre='chancho',apellido='feliz')

def nombre_completo2(**kwargs):#argumneto por llaves
   print(kwargs['nombre'],kwargs['apellido'])
#definicion de argumento como diccionario
nombre_completo2(nombre='chancho',apellido='feliz')
# si se define el valor del argumento en la funcion y no se pasa ningun parametro la funcion automaticamente toma el valor del argumento definido 
def miFuncion(argumento='chancho'):
   print(argumento)
miFuncion('batman')
miFuncion()
#funcion con lista 
def miFun(lista):
   for el in lista:
      print(el)
miFun(['chancho','feliz']) 

def concatenanombres(lista):
   i=''
   for el in lista:
      i=i+el+' '
      return i
    

name=concatenanombres(['cerdo','triste'])
print(name)
#recursividad utlizado para conectarse a un servidor, para procesamiento de listas de datos en general 
def recursion(i):
   if (i<1) :
      print("se logro")
      return i
   print(i)
   recursion(i-1)

recursion(3)