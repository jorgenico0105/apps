#Ejercicio de herencia 
class Animal:
   def __init__(self,nombre,onomatopeya):
        self.nombre=nombre
        self.onomatopeya=onomatopeya
   def saludo (self):
         print(f'Hola soy un {self.tipo} y mi sonido es {self.onomatopeya} y tengo {self.edad} anos')
class Gatos(Animal):
    #puedo definir caracteristicas en los hijos y usarlas en el padre 
    tipo="gato"
    edad=20
    ##extender un funcion init se puede de cualquiera de las dos 
    def __init__(self, nombre, onomatopeya):
        Animal.__init__(self,nombre, onomatopeya)
        print("Hola soy un gato extendido")
class Perro(Animal):
    tipo="perro"
    edad=15
    def __init__(self, nombre, onomatopeya):
        super().__init__(nombre, onomatopeya)#hace referecnia a clase padre 
        print('Instanciando un perro')

gato=Gatos('Fluffy','Miauuu')
gato.saludo()
perro=Perro("Chispas",'Guaufff')
perro.saludo()
