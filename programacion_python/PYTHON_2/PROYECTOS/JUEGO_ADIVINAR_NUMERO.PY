from random import randint 
aleatorio = randint(1,50)
print(aleatorio)
## from random import * sirve para coger un dato aleatorio de una lista 
intentos = 0
nombre = input('Ingresa tu nombre')
print(f'Bueno {nombre} tienes ocho intentos para adivinar un numero')
while intentos<8:
	num=int(input('Escribe tu numero: '))
	intentos+=1
	if num<aleatorio:
		print('Mi numero es mayor a tu intento')
	if num>aleatorio:
		print('Mi numero es menor a tu intento ')
	if num==aleatorio:
		print(f'correcto el numero que estaba pensando es {num} felicidades {nombre} lo lograste en {intentos} intentos')
		break
if num != aleatorio:
	print('PERDISTE!!')
if intentos>=8 :
	print('Fucking loser')

