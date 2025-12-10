num1 = int(input("Ingrese el primer numero "))
num2 = int(input("Ingrese el segundo numero "))
if num1>num2 :
    print('el primer numero es mayor')
if 2==2 :
    print('dos igual a dos')
#elif se puede usar infintas veces oara crear una cadena de codigo
if 2!=2 :
    print('los numeros son iguales')
elif 2!=3 :
    print(' los numeros son diferentes')
if 2!=2 :
    print('los numeros son iguales')
else:
    print("no lo es")
##if de una linea 
if 1>0 : print('uno es mayor a 0')
print('cuando devuelve true') if 5>2 else print('cuando devuelve falsa')
## and y or 
if 2>1 and 8>5:
    print('ambas condiciones se evaluan en true')
if 2>1 and 5>8:
    print('no se imprime una esta en falso')
    ##mientras una se evalue en true funciona, dos en true funciona y las dos en false no sirve 
if 1<0 or 1>0:
    print('se imprime una evalua en true')


