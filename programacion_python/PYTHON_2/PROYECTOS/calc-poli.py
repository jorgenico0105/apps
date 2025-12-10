# Solicitar entradas del usuario y convertirlas a números
valor_init = float(input('Ingrese el valor inicial de la póliza: '))
anos = int(input('Ingrese los años que tendrá la póliza: '))
incremento_anual = valor_init

# Iterar sobre el rango de años y calcular el nuevo valor de la póliza cada año
for ano in range(anos):
    valor_init += incremento_anual  # Aumentar la póliza en 3500 cada año
    valor_init += valor_init * 0.08  # Aplicar el interés compuesto del 8%
    print(f'Después de {ano + 1} año(s), el valor de la póliza es: {valor_init:.2f}')

print(f'El valor final de su póliza después de {anos} año(s) es de: {valor_init:.2f}')
