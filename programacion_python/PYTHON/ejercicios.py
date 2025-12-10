dato=input(' ingrese dato: ')
print(dato)
print(dato.capitalize())
lista = ['hola','chanchito','mundo','feliz','gradones']
if lista.count(dato)>0:
    print("Dato en lista")
else:
    print(f"{dato} no esta en la lista")