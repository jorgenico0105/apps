import sys
import asyncio
import tkinter as tk
from tkinter import ttk, messagebox, Text, Checkbutton, IntVar
import aiomysql

class SQLQueryExecutorApp:
    def __init__(self, root):
        self.root = root
        self.root.title("ILE QUERY")
        self.root.configure(bg="#C7F9CC") 
        self.root.geometry("900x700")

        self.selected_server = None
        self.databases = []
        self.connection_pool = None
        self.checkboxes = []
        self.selected_databases = []
        self.excluded_databases = ["rrelcarmen2024", "rguayaquilsur2024", "rtthh20240504", "rtthh20240902"]

        label = tk.Label(root, text="Seleccione Servidor", font=("Arial", 16, "bold"), bg="#C7F9CC", fg="#000")
        label.pack(pady=10)
        
        button_frame = tk.Frame(root, bg="#C7F9CC")
        button_frame.pack(pady=15)
        coile_button = tk.Button(
            button_frame,
            text="Coile",
            font=("Arial", 12),
            bg="white",
            fg="black",
            command=lambda: asyncio.run(self.connect_to_server("coile")),
        )
        godoy_button = tk.Button(
            button_frame,
            text="Godoy Ruiz",
            font=("Arial", 12),
            bg="white",
            fg="black",
            command=lambda: asyncio.run(self.connect_to_server("godoy")),
        )
        coile_button.pack(side=tk.LEFT, padx=10)
        godoy_button.pack(side=tk.LEFT, padx=10)

        self.checkbox_frame = tk.Frame(root, bg="#C7F9CC")
        self.checkbox_frame.pack(pady=10)

        self.query_input = Text(
            root, height=5, wrap="word", font=("Arial", 12), bg="white", fg="black", bd=1, relief="solid"
        )
        self.query_input.insert("1.0", "Ingrese el query que quiera ejecutar...")
        self.query_input.pack(pady=10, padx=10)

        execute_button = tk.Button(
            root,
            text="Ejecutar",
            font=("Arial", 14),
            bg="white",
            fg="black",
            state="disabled",
            command=lambda: asyncio.run(self.execute_query()),
        )
        execute_button.pack(pady=15)
        self.execute_button = execute_button

    async def connect_to_server(self, server):
        try:
            if server == "coile":
                self.connection_pool = await aiomysql.create_pool(
                    host="172.16.10.208",
                    port=3306,
                    user="movil",
                    password="este1973",
                    minsize=1,
                    maxsize=5
                )
            elif server == "godoy":
                self.connection_pool = await aiomysql.create_pool(
                    host="172.16.10.206",
                    port=3306,
                    user="movil",
                    password="este1973",
                    minsize=1,
                    maxsize=5
                )

            self.selected_server = server
            await self.load_databases()
            messagebox.showinfo("Éxito", f"Conexión al servidor {server} establecida correctamente.")
        except Exception as e:
            messagebox.showerror("Error de conexión", f"No se pudo conectar al servidor {server}.\nError: {e}")

    async def load_databases(self):
        try:
            async with self.connection_pool.acquire() as conn:
                async with conn.cursor() as cursor:
                    await cursor.execute("SHOW DATABASES")
                    self.databases = [
                        db[0] for db in await cursor.fetchall()
                        if "2024" in db[0] and db[0] not in self.excluded_databases
                    ]

            for widget in self.checkbox_frame.winfo_children():
                widget.destroy()

            self.checkboxes = []
            self.selected_databases = []

            self.all_var = IntVar()
            all_checkbox = tk.Checkbutton(
                self.checkbox_frame,
                text="All",
                variable=self.all_var,
                onvalue=1,
                offvalue=0,
                command=self.toggle_all_checkboxes,
                bg="#C7F9CC",
                fg="black",
            )
            all_checkbox.grid(row=0, column=0, padx=10, pady=10, sticky="w")

            row = 1
            col = 0
            for db in self.databases:
                var = IntVar()
                checkbox = tk.Checkbutton(
                    self.checkbox_frame,
                    text=db,
                    variable=var,
                    onvalue=1,
                    offvalue=0,
                    bg="#C7F9CC",
                    fg="black",
                )
                checkbox.grid(row=row, column=col, padx=10, pady=5, sticky="w")
                self.checkboxes.append((checkbox, var))

                if col == 0:
                    col = 1
                else:
                    col = 0
                    row += 1

            self.execute_button.config(state="normal")
        except Exception as e:
            messagebox.showerror("Error de Base de Datos", f"Error al cargar las bases de datos: {e}")

    def toggle_all_checkboxes(self):
        for _, var in self.checkboxes:
            var.set(self.all_var.get())

    async def execute_query(self):
        query = self.query_input.get("1.0", tk.END).strip()
        results = ""

        if not query:
            messagebox.showwarning("Input Error", "Ingrese el Query.")
            return

        self.selected_databases = [
            db
            for (checkbox, var), db in zip(self.checkboxes, self.databases)
            if var.get() == 1
        ]

        if not self.selected_databases:
            messagebox.showwarning("Selection Error", "Seleccione una base de datos.")
            return

        try:
            async with self.connection_pool.acquire() as conn:
                async with conn.cursor() as cursor:
                    for db in self.selected_databases:
                        await cursor.execute(f"USE {db}")
                        await cursor.execute(query)

                        if query.strip().lower().startswith("update"):
                            results += f"Database: {db}\nRows affected: {cursor.rowcount}\n\n"
                        else:
                            fetched = await cursor.fetchall()
                            results += f"Database: {db}\n"
                            results += "\n".join(str(row) for row in fetched) + "\n\n"

            self.show_results(results)
        except Exception as e:
            messagebox.showerror("Query Error", f"Error ejecutando el query: {e}")

    def show_results(self, results):
        result_window = tk.Toplevel(self.root)
        result_window.title("Query Results")
        result_window.geometry("600x400")

        text_area = Text(result_window, wrap="word")
        text_area.insert("1.0", results)
        text_area.config(state="disabled")
        text_area.pack(padx=10, pady=10, fill="both", expand=True)

        close_button = tk.Button(result_window, text="Close", command=result_window.destroy)
        close_button.pack(pady=10)

if __name__ == "__main__":
    try:
        root = tk.Tk()
        app = SQLQueryExecutorApp(root)
        root.mainloop()
    except Exception as e:
        with open("error_log.txt", "w") as log_file:
            log_file.write(str(e))
        messagebox.showerror("Critical Error", "Ocurrió un error crítico. Revisa el archivo 'error_log.txt'.")