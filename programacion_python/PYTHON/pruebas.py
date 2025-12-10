def greeting(name, age=28, color="red"):
 #Greets user with “name” from “input box” and “age”, if unavailable, default age is used   
   
   print(f"Hello {name.capitalize()}, you will be {age+1} next birthday!")
   print(f"We hear you like the color {color.lower()}!")

name=input('INGRESE UN NOMBRE')
def llover():
   if llueve_afuer:
      print('llevar paraguas')
   else:
      print('no llevar paraguas')
greeting(name, 25,"Blue")
llueve_afuer=True
llover()
mode=input('ingrese el modo (+ * /): ')
num1=float(input('ingrese el primer numero'))
num2=float(input('ingrese el segundo numero'))
if mode=='*':
   print(f'la respuesta es: {num1 * num2}')
elif mode=='+':
   print(f'la respuesta es: {num1 + num2}')
elif mode=='-':
   print(f'la respuesta es: {num1 - num2}')  
elif mode=='/':
   print(f'la respuesta es: {num1 / num2}')    
