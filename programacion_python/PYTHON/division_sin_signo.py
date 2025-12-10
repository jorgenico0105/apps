def dividir(a, b):
    if b == 0:
        raise ValueError("No se puede dividir por cero")
    negativo = (a < 0) != (b < 0) 
    a = abs(a)
    b = abs(b)
    
    resultado = 0
    acumulador = b
    
    while a >= acumulador:
        a -= acumulador
        resultado += 1
    
    if negativo:
        resultado = -resultado
    
    return resultado

# Ejemplo de uso
a = 20
b = 5
resultado = dividir(a, b)
print(f"La división de {a} por {b} es {resultado}")

msg='Anita la gorda lagartona no traga la droga latina'
print(msg[2])
print(msg[::-1])
cont=(len(msg))

def palidromo(palabra):
  pal=palabra[::-1]
  for x in msg:
      x=msg.lower
      print(x)
      
  for y in pal:
       y=msg.lower
       print(y)
      

palidromo(msg)