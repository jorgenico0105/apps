import mysql.connector
##conectamos nuestra base de datos al lugar donde esta
midb=mysql.connector.connect(
    host='localhost',
    user='root',
    password='Secodepollo123$',
    database='prueba'
        )
cursor=midb.cursor()
#############INGRESO DE DATOS#################################
#sql='insert into usuario (email,username,edad) values(%s,%s,%s)'
#values=('jorgengc1234@gmmail.com','nicoloco',24)
#cursor=excecute('show create table usuario') los campos de la tabala 
#cursor.execute(sql,values)#se manda los datos a la base de datos 
##############################################################
#############ACTULIZAR REGISTROS################################
#sql='update usuario set email=%s where id=%s'
#values=('loco@gmail,com',8)
#cursor.execute(sql,values)
##################ELIMINAR DATOS#######################
sql='delete from usuario where id=%s'
Value=(9, )#ojo siempre se envia una tupla con coma y un espacio 
cursor.execute(sql,Value)
midb.commit()#para que se almacenen 
cursor.execute('select * from usuario ')#con limit limitamos el numero de elemetnos devueltos por la base de datos
##Si queremos todos los ususarios fetchall y fetchone solo uno##
resultado=cursor.fetchall()
print(resultado)
