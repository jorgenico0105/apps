import struct

with open('archivo.bin', 'rb') as f:
    while chunk := f.read(8):  # Cambia 8 por el tamaño de los datos que esperas
        data = struct.unpack('ff', chunk)  # Ajusta el formato según tu archivo
        print(data)