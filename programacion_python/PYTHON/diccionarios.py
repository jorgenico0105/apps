#costructor dict 
perritos = dict(nombre="miguel",edad=6)
print(perritos)
diccionario={
    "nombre":"miguel",
    "edad":"18",
    "raza":"persa"
}
print(diccionario)
print(diccionario['nombre'])
#modificar diccionario 
diccionario['nombre']='mauricio'
print(diccionario['nombre'])  
#contar elementos
print(len(diccionario))
#agregar valor a diccionario 
diccionario['ronronea']= 'si'
print(diccionario)
diccionario.pop('ronronea')
print(diccionario)  
##eliminar diccionario
#diccionario.clear()
##copiar diccionario 
#copiadicciona=rio=diccionario.copy()
#DICCIONARIOS ANIDADOS 
