# -*- coding: utf-8 -*-
"""连点器（Windows，免安装）。

功能：
- 在鼠标当前位置，按设定间隔连续左键单击（不移动鼠标）
- 按 F6 可在任意窗口下开始 / 停止
- 关闭窗口即停止并退出，不留后台进程

仅使用 Python 标准库：tkinter + ctypes。
"""

import ctypes
import sys
import threading
import time
import tkinter as tk
import tkinter.font as tkfont
from ctypes import wintypes
from tkinter import messagebox, ttk

APP_TITLE = "连点器"
DEFAULT_INTERVAL_MS = 100
MIN_INTERVAL_MS = 10
MAX_INTERVAL_MS = 10000
HOTKEY_VK = 0x75  # F6
HOTKEY_NAME = "F6"
HOTKEY_POLL_MS = 20
COUNT_REFRESH_MS = 100

# ---------------------------------------------------------------- Windows API
user32 = ctypes.WinDLL("user32", use_last_error=True)

INPUT_MOUSE = 0
MOUSEEVENTF_LEFTDOWN = 0x0002
MOUSEEVENTF_LEFTUP = 0x0004


class MOUSEINPUT(ctypes.Structure):
    _fields_ = [
        ("dx", wintypes.LONG),
        ("dy", wintypes.LONG),
        ("mouseData", wintypes.DWORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ctypes.c_size_t),
    ]


class _InputUnion(ctypes.Union):
    _fields_ = [("mi", MOUSEINPUT)]


class INPUT(ctypes.Structure):
    _fields_ = [("type", wintypes.DWORD), ("u", _InputUnion)]


user32.SendInput.argtypes = (wintypes.UINT, ctypes.POINTER(INPUT), ctypes.c_int)
user32.SendInput.restype = wintypes.UINT
user32.GetAsyncKeyState.argtypes = (ctypes.c_int,)
user32.GetAsyncKeyState.restype = ctypes.c_short

# 预先构造“按下 + 抬起”两个事件，一次 SendInput 发出一次完整单击
_CLICK_EVENTS = (INPUT * 2)()
_CLICK_EVENTS[0].type = INPUT_MOUSE
_CLICK_EVENTS[0].u.mi.dwFlags = MOUSEEVENTF_LEFTDOWN
_CLICK_EVENTS[1].type = INPUT_MOUSE
_CLICK_EVENTS[1].u.mi.dwFlags = MOUSEEVENTF_LEFTUP


def click_at_cursor():
    """在鼠标当前位置发送一次左键单击（不移动鼠标）。"""
    user32.SendInput(2, _CLICK_EVENTS, ctypes.sizeof(INPUT))


def is_hotkey_down():
    """F6 当前是否处于按下状态（全局，与窗口焦点无关）。"""
    return bool(user32.GetAsyncKeyState(HOTKEY_VK) & 0x8000)


def enable_dpi_awareness():
    """让窗口在高 DPI 屏幕上保持清晰。"""
    try:
        ctypes.windll.shcore.SetProcessDpiAwareness(1)
        return
    except Exception:
        pass
    try:
        user32.SetProcessDPIAware()
    except Exception:
        pass


class AutoClickerApp:
    def __init__(self, root):
        self.root = root
        self._stop = threading.Event()
        self._count_lock = threading.Lock()
        self._count = 0
        self._running = False
        self._thread = None
        self._hotkey_was_down = False

        self._build_ui()
        root.protocol("WM_DELETE_WINDOW", self._on_close)
        root.after(HOTKEY_POLL_MS, self._poll_hotkey)
        root.after(COUNT_REFRESH_MS, self._refresh_count)

    # ------------------------------------------------------------- UI
    def _build_ui(self):
        root = self.root
        root.title(APP_TITLE)
        root.resizable(False, False)

        for name in ("TkDefaultFont", "TkTextFont", "TkMenuFont", "TkHeadingFont"):
            try:
                tkfont.nametofont(name).configure(family="Microsoft YaHei UI", size=10)
            except tk.TclError:
                pass

        main = ttk.Frame(root, padding=14)
        main.grid(row=0, column=0, sticky="nsew")

        ttk.Label(
            main, text=APP_TITLE, font=("Microsoft YaHei UI", 14, "bold")
        ).grid(row=0, column=0, columnspan=3, sticky="w")

        ttk.Label(main, text="间隔（毫秒）").grid(
            row=1, column=0, sticky="w", pady=(12, 0)
        )
        self.interval_var = tk.StringVar(value=str(DEFAULT_INTERVAL_MS))
        self.entry = ttk.Entry(
            main, width=8, justify="center", textvariable=self.interval_var
        )
        self.entry.grid(row=1, column=1, sticky="w", padx=(8, 8), pady=(12, 0))
        ttk.Label(
            main,
            text=f"{MIN_INTERVAL_MS}–{MAX_INTERVAL_MS}",
            foreground="#6b6b6b",
        ).grid(row=1, column=2, sticky="w", pady=(12, 0))

        self.toggle_btn = ttk.Button(
            main, text=f"开始（{HOTKEY_NAME}）", width=12, command=self.toggle
        )
        self.toggle_btn.grid(row=2, column=0, sticky="w", pady=(14, 0))

        self.status_label = ttk.Label(main, text="● 已停止", foreground="#8a8a8a")
        self.status_label.grid(
            row=2, column=1, columnspan=2, sticky="w", padx=(8, 0), pady=(14, 0)
        )

        self.count_label = ttk.Label(main, text="已点击：     0 次")
        self.count_label.grid(row=3, column=0, columnspan=3, sticky="w", pady=(14, 0))

        ttk.Label(
            main,
            text=f"按 {HOTKEY_NAME} 可在任意窗口下开始 / 停止；点击发生在鼠标当前位置。",
            foreground="#6b6b6b",
        ).grid(row=4, column=0, columnspan=3, sticky="w", pady=(10, 0))

        root.update_idletasks()
        w = root.winfo_reqwidth()
        h = root.winfo_reqheight()
        x = (root.winfo_screenwidth() - w) // 2
        y = (root.winfo_screenheight() - h) // 3
        root.geometry(f"{w}x{h}+{max(x, 0)}+{max(y, 0)}")

    # ------------------------------------------------------------- 状态切换
    def toggle(self):
        if self._running:
            self.stop()
        else:
            self.start()

    def start(self):
        if self._running:
            return

        raw = self.interval_var.get().strip()
        try:
            interval_ms = int(raw)
        except ValueError:
            messagebox.showerror(
                APP_TITLE, "间隔请填写整数毫秒数，例如 100。", parent=self.root
            )
            return
        if not (MIN_INTERVAL_MS <= interval_ms <= MAX_INTERVAL_MS):
            messagebox.showerror(
                APP_TITLE,
                f"间隔需在 {MIN_INTERVAL_MS}–{MAX_INTERVAL_MS} 毫秒之间。",
                parent=self.root,
            )
            return

        with self._count_lock:
            self._count = 0

        self._stop.clear()
        self._running = True
        self.entry.state(["disabled"])
        self.toggle_btn.configure(text=f"停止（{HOTKEY_NAME}）")
        self.status_label.configure(text="● 运行中", foreground="#1a7f37")

        self._thread = threading.Thread(
            target=self._click_loop, args=(interval_ms / 1000.0,), daemon=True
        )
        self._thread.start()

    def stop(self):
        if not self._running:
            return
        self._running = False
        self._stop.set()
        if self._thread is not None:
            self._thread.join(timeout=2)
            self._thread = None
        self.entry.state(["!disabled"])
        self.toggle_btn.configure(text=f"开始（{HOTKEY_NAME}）")
        self.status_label.configure(text="● 已停止", foreground="#8a8a8a")

    # ------------------------------------------------------------- 点击线程
    def _click_loop(self, interval_s):
        next_at = time.perf_counter()
        while not self._stop.is_set():
            click_at_cursor()
            with self._count_lock:
                self._count += 1

            next_at += interval_s
            now = time.perf_counter()
            delay = next_at - now
            if delay > 0:
                if self._stop.wait(delay):
                    break
            else:
                # 系统忙时跟不上设定频率：重新对齐，避免积压后连发
                next_at = now

    # ------------------------------------------------------------- 定时任务
    def _refresh_count(self):
        with self._count_lock:
            count = self._count
        self.count_label.configure(text=f"已点击：{count:>6} 次")
        self.root.after(COUNT_REFRESH_MS, self._refresh_count)

    def _poll_hotkey(self):
        # 先排下一次：即使随后弹模态对话框，也不会产生第二条轮询链
        self.root.after(HOTKEY_POLL_MS, self._poll_hotkey)

        down = is_hotkey_down()
        if down and not self._hotkey_was_down:
            self._hotkey_was_down = True
            self.toggle()
        elif not down:
            self._hotkey_was_down = False

    def _on_close(self):
        self.stop()
        self.root.destroy()


def main():
    enable_dpi_awareness()
    try:
        ctypes.windll.winmm.timeBeginPeriod(1)  # 让 10ms 级间隔更准
    except Exception:
        pass

    root = tk.Tk()
    try:
        dpi = user32.GetDpiForSystem()
        root.tk.call("tk", "scaling", dpi / 72.0)
    except Exception:
        pass

    AutoClickerApp(root)
    root.mainloop()

    try:
        ctypes.windll.winmm.timeEndPeriod(1)
    except Exception:
        pass
    return 0


if __name__ == "__main__":
    sys.exit(main())
