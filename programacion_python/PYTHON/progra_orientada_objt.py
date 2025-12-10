#objetos: tipo de datos que contiene propiedades y metodos ejem: un usuario, tiene correro nombre de ususario y contrase;a  
#propiedades: se pueden asignar tipos de datos 
#metodos: funciones que funcionan con los objetos y metodos un loggin se necesitan propiedades y obtejos 
#clase: plano de una casa, nos indica dimenciones, nos hace dar una idea a la hora de construir
#la clase tiene que tener en mayuscula e instancias en minuscula
class Usuario:
  def __init__(self,nombre,apellido): #La funcion init ayuda a inicializar y crear todas las propiedades de un objeto que pertenece a esa clase 
    self.nombre=nombre
    self.apellido=apellido
    #nombre='Felipe'
    #apellido="granda"
####METODOS
  def saludo(self):
    print(f'hola mi nombre es: {self.nombre} {self.apellido}')
##HERENCIA
class Admin(Usuario): ##HERENCIA SE PONE LA CLASE DE LA QUE QUEREMOS HEREDAR
  def supersaludo(self):
      print(f'hola me llamo {self.nombre} {self.apellido} y soy administrado') 
#se crea instancia 
usuario=Usuario('Felipe','feliz')
usuario2=Usuario('Chancho','Feliz')
usuario3=Usuario('Luis','Guevomuerto')
administrador=Admin('Luis','Guevara')
usuario.saludo()##LLAMAR METODO
##modificar datos 
usuario.nombre='Miguel'
usuario.saludo()
administrador.supersaludo()
administrador.saludo()
#desde la clase padre no se puede llamar a las clases hijos 
#del usuario.nombre eliminamos propiedades a instancias 
#accedo a propiedades
#print(usuario.nombre,usuario.apellido,usuario2.nombre,usuario2.apellido,usuario3.nombre,usuario3.apellido)
#generar usuarios con distintos nombre 

