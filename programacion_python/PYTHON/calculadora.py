##calculadora que solo suma 
#num1 =int( input(' Ingrese el primer numero: '))
#num2 =int( input(' Ingrese el hola numero: '))
num1 = input('Ingresa el primer valor: ') 
#validacion de tipo de dato 
try: 
    num1=int(num1)
except:
    num1='chanchito feliz'
if num1=='chanchito feliz':
    print('el valor ingresado no es correcto')
    exit()
num2 = input('Ingresa el segundo valor: ') 
#validacion de tipo de dato 
try: 
    num2=int(num2)
except:
    num2='chanchito feliz'
if num2=='chanchito feliz':
    print('el valor ingresado no es correcto')
    exit()
#if num1=='chanchito feliz' or num2=='chanchito feliz':
 #   print('ingreso mal un dato')
#else: 
simbolo = input('Ingrese el opreador: ')
if simbolo=='+' :
  print('Suma ',num1+num2)
elif simbolo=='-':
    print('Resta ',num1-num2)
elif simbolo == '*' :
    print('Multipliacion ', num1*num2)
elif simbolo == '/':
    print('Division ', num1/num2) 
else :
    print('EL simbolo ingresado no es valido')
