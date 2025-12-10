from tkinter import *;
root=Tk()
root.title('button')
root.geometry('1000x500')
l=Label(root,text='hello')
def saludar():
    l.pack()
btn=Button(root,text='Ejecuar query',command=saludar,fg='red',bg='#87CEEB')
btn.pack()
root.mainloop();
