#Programacion Orientada a Objetos
#Clases


class Pajaro():
	def __init__(self,color):
		self.color=color#Cada uno de los pajaros tendran un color y se necesita ese atributo 


tucan = Pajaro('azul')
gaviota=Pajaro('roja')
print(tucan.color)
print(gaviota.color)
