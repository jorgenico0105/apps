from tkinter import *
root=Tk()

root.title('Hola mi nombre es nicolas')
root.geometry('1000x600')
label=Label(root,text='Escoger una base de datos por favor')
label2=Label(root,text='Escoger una base de datos por favor')
label.grid(row=0,column=0)
label2.grid(row=1,column=1)
root.mainloop()
