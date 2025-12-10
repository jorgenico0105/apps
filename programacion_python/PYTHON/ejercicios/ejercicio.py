##calculadora sin multiplicador 
num1=int(input('Ingrese a '))
num2=int(input('Ingrese b '))
res=0
for x in range(0,num2):
    res=res+num1
print(f'el resultado de la multiplicacion es: {res}')   
##Ingresa nombre y apellido e imprimilo al revez 

nombre='jorge'
apellido='granda'

conca=nombre+' '+ apellido
print(conca[::-1])

##minimo en una lista 

lista=[8,5,9,6,15,8]
print('El numero menor en la lista es', min(lista))##cofdigo con comando
##solucion con algoritmo
min='init' #Inicio para acceder en la lista 
for x in lista: 
    if min=='init':
        min=x
    else:
        min=x if x < min else min
print('el menor con algo es: ',min)

#escribir funcion que devulva voumne de esfera 
def volumen(r):
    return 4/3 *3.14*r**3#(potencia)
radio=int(input('Ingrese radio: '))
print(f'El volumen de la esfera es: {volumen(radio)}')

## escribir funcion si el usuario mayor de edad 
def mayor(usuario):
    return usuario.edad > 17
class Usuario:
    def __init__(self,edad):
        self.edad=edad
usuario=Usuario(15)
usuario2=Usuario(21)

res1=mayor(usuario)
res2=mayor(usuario2)
print(res1,res2)
## escribir si un numero es par o impar
def par(num):
    return num % 2 ==0
resul=par(1)
print(resul)
## funcion para ver cuantas vocales tiene una palabra
msg="cAnchofeliz"
voca=0
for x in msg:
    y=x.lower()
    voca += 1 if y=='a' or y=='e' or y=='i' or y=='o' or y=='u' else 0
print(voca)
## escribir una apicacion que reciba numeros infinitos hasta decir basta 
##imprimir resultado 
nombres=[]
suma=0
print('Ingrese num y para salir basta: ')
while True:
    valor=input('valor: ')
    if valor=='basta':
        break
    else:
        try:
            valor=int(valor)
            nombres.append(valor)
        except:
            print('Dato no valido')
for x in nombres:
    suma+=x
print(suma)
## Ingresar nombre y apellido y mandarlo a un archivo 
def agreganame(nom,apellido):
    c = open('lombriz.txt','a')
    c.write(nom+' '+apellido)
    c.close()
agreganame('Jorge','Granda')
