import ast
import math
from typing import Optional
import tkinter as tk
from tkinter import ttk


ALLOWED_NAMES = {
    "pi": math.pi,
    "e": math.e,
    "sin": math.sin,
    "cos": math.cos,
    "tan": math.tan,
    "asin": math.asin,
    "acos": math.acos,
    "atan": math.atan,
    "sqrt": math.sqrt,
    "log": math.log10,
    "ln": math.log,
    "exp": math.exp,
    "abs": abs,
    "round": round,
}

ALLOWED_NODES = (
    ast.Expression,
    ast.BinOp,
    ast.UnaryOp,
    ast.Call,
    ast.Name,
    ast.Load,
    ast.Constant,
    ast.Num,
    ast.Add,
    ast.Sub,
    ast.Mult,
    ast.Div,
    ast.Mod,
    ast.Pow,
    ast.FloorDiv,
    ast.UAdd,
    ast.USub,
)


def safe_eval(expr: str) -> str:
    expr = expr.strip()
    if not expr:
        return ""
    expr = expr.replace("^", "**")
    try:
        tree = ast.parse(expr, mode="eval")
        for node in ast.walk(tree):
            if not isinstance(node, ALLOWED_NODES):
                return "Error"
            if isinstance(node, ast.Call):
                if not isinstance(node.func, ast.Name):
                    return "Error"
                if node.func.id not in ALLOWED_NAMES:
                    return "Error"
            if isinstance(node, ast.Name):
                if node.id not in ALLOWED_NAMES:
                    return "Error"
        result = eval(compile(tree, "<expr>", "eval"), {"__builtins__": {}}, ALLOWED_NAMES)
        return str(result)
    except Exception:
        return "Error"


def main() -> None:
    root = tk.Tk()
    root.title("Calculator")
    root.resizable(False, False)

    display_var = tk.StringVar()
    memory_var = tk.StringVar(value="M: empty")

    root.configure(bg="#1b1f2a")

    display = tk.Entry(
        root,
        font=("Helvetica", 20),
        justify="right",
        bg="#ffffff",
        fg="#000000",
        insertbackground="#000000",
        relief="solid",
        bd=1,
    )
    display.grid(row=0, column=0, columnspan=6, padx=12, pady=(12, 6), sticky="ew")

    memory_label = tk.Label(root, textvariable=memory_var, bg="#1b1f2a", fg="#a9b1c6", font=("Helvetica", 10))
    memory_label.grid(row=1, column=0, columnspan=6, padx=12, pady=(0, 8), sticky="w")

    memory_value = None
    last_result = None

    def set_display(value: str) -> None:
        display_var.set(value)
        display.delete(0, tk.END)
        display.insert(0, value)

    def append_display(value: str) -> None:
        set_display(display_var.get() + value)

    def get_display() -> str:
        value = display.get()
        if value:
            return value
        return display_var.get()

    def set_memory_label() -> None:
        if memory_value is None:
            memory_var.set("M: empty")
        else:
            memory_var.set(f"M: {memory_value}")

    def get_display_value() -> Optional[float]:
        result = safe_eval(get_display())
        if result == "Error" or result == "":
            return None
        try:
            return float(result)
        except ValueError:
            return None

    def on_click(value: str) -> None:
        nonlocal memory_value, last_result
        print(f"CLICK: {value}")
        if value == "C":
            set_display("")
        elif value == "=":
            result = safe_eval(get_display())
            set_display(result)
            if result not in {"", "Error"}:
                last_result = result
        elif value == "⌫":
            current = get_display()
            set_display(current[:-1])
        elif value == "MC":
            memory_value = None
            set_memory_label()
        elif value == "MR":
            if memory_value is not None:
                append_display(str(memory_value))
        elif value == "MS":
            mem = get_display_value()
            if mem is not None:
                memory_value = mem
                set_memory_label()
        elif value == "M+":
            mem = get_display_value()
            if mem is not None:
                memory_value = (memory_value or 0.0) + mem
                set_memory_label()
        elif value == "M-":
            mem = get_display_value()
            if mem is not None:
                memory_value = (memory_value or 0.0) - mem
                set_memory_label()
        elif value in {"sin", "cos", "tan", "asin", "acos", "atan", "sqrt", "log", "ln", "exp", "abs", "round"}:
            append_display(f"{value}(")
        elif value == "pi":
            append_display("pi")
        elif value == "e":
            append_display("e")
        elif value == "ANS":
            if last_result is not None:
                append_display(str(last_result))
        elif value == "^":
            append_display("^")
        else:
            append_display(value)

    buttons = [
        ("MC", 2, 0), ("MR", 2, 1), ("M+", 2, 2), ("M-", 2, 3), ("MS", 2, 4), ("C", 2, 5),
        ("sin", 3, 0), ("cos", 3, 1), ("tan", 3, 2), ("sqrt", 3, 3), ("log", 3, 4), ("ln", 3, 5),
        ("asin", 4, 0), ("acos", 4, 1), ("atan", 4, 2), ("exp", 4, 3), ("abs", 4, 4), ("⌫", 4, 5),
        ("7", 5, 0), ("8", 5, 1), ("9", 5, 2), ("/", 5, 3), ("(", 5, 4), (")", 5, 5),
        ("4", 6, 0), ("5", 6, 1), ("6", 6, 2), ("*", 6, 3), ("pi", 6, 4), ("e", 6, 5),
        ("1", 7, 0), ("2", 7, 1), ("3", 7, 2), ("-", 7, 3), ("^", 7, 4), ("%", 7, 5),
        ("0", 8, 0), (".", 8, 1), ("=", 8, 2), ("+", 8, 3), ("//", 8, 4), ("ANS", 8, 5),
    ]

    for (text, r, c) in buttons:
        btn = tk.Button(
            root,
            text=text,
            command=lambda t=text: on_click(t),
            bg="#2b3245",
            fg="#e6e9f0",
            activebackground="#3b4257",
            activeforeground="#ffffff",
            relief="flat",
            padx=8,
            pady=8,
            font=("Helvetica", 11),
        )
        if text in {"=", "C"}:
            btn.configure(bg="#5c7cfa", activebackground="#748ffc")
        if text in {"+", "-", "*", "/", "^", "%", "//"}:
            btn.configure(bg="#3b4257")
        btn.grid(row=r, column=c, padx=6, pady=6, sticky="nsew")

    for i in range(6):
        root.columnconfigure(i, weight=1)
    for i in range(9):
        root.rowconfigure(i, weight=1)

    def on_key(event: tk.Event) -> None:
        key = event.keysym
        char = event.char
        if key in {"Return", "KP_Enter"}:
            on_click("=")
        elif key in {"BackSpace"}:
            on_click("⌫")
        elif key in {"Escape"}:
            on_click("C")
        elif char:
            if char in "0123456789+-*/().%^":
                on_click(char)
            elif char.isalpha():
                append_display(char)

    root.bind("<Key>", on_key)
    root.focus_force()

    root.mainloop()


if __name__ == "__main__":
    main()
