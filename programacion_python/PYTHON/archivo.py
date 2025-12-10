## Abrir archivos
## r -> read, a->append w-> writte x->nos permite crear archivos desde python 
## con w, se elimina todo y se modifica 
##c=open('chanchito.txt','w',)
#c.write("agregamos en el texto")
#c.close()
#para escribir en este texto necesitamos append
#x=open('chanchito.txt')
#print(x.read())
import os #elimina archivos
if os.path.exists('chanchito.txt'):
 os.remove('chanchito.txt')
else:
 print('Ya se elimino')
##eliminar carpetas 
os.rmdir('sexo')