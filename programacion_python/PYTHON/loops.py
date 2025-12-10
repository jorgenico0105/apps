#loop de while 
i = 0
#while i <= 5:
   # print(i)
   # if i==3 :
     #  break #nos ayuda a romper el loop cuando se cumple condicion
        #continue nos saltamos el valor que esta ahi, primero poner contador y luego impresion
    #i += 1
#for utilizado para iterar datos y diccionarios 
usuarios = ['chanchito feliz', 'felipe', 'roberto', 'Nicolas']
#for
for usuario in usuarios:
    print(usuario)
nombres='miguel es muy feliz'
#for a in nombres:
 #   print(a)
for usuario in usuarios:
    if usuario=='roberto':
        continue # salta el dato es mas secilllo que es wile 1
        #break #termina lista y codigo ahi 
    print(usuario)
for x in range(1,6,2):#(inicio,final,numero en el que aumenta)
    print(x)
else: 
    print('fin de loop')
usuarios = ['chanchito feliz', 'felipe', 'roberto', 'Nicolas']
edades=[26,25,8,69]
for usuario in usuarios:
    for edad in edades:
        print(usuario,edad)
