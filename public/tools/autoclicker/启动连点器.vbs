' Silent launcher for autoclicker.py (no console window)
Option Explicit
Dim fso, sh, baseDir, script, exeName
Set fso = CreateObject("Scripting.FileSystemObject")
baseDir = fso.GetParentFolderName(WScript.ScriptFullName)
script = baseDir & "\autoclicker.py"

If Not fso.FileExists(script) Then
    MsgBox "autoclicker.py not found. Keep all files in the same folder.", 16, "Auto Clicker"
    WScript.Quit 1
End If

Set sh = CreateObject("WScript.Shell")
sh.CurrentDirectory = baseDir

For Each exeName In Array("pyw", "pythonw", "py", "python")
    If TryRun(sh, exeName, script) Then WScript.Quit 0
Next

MsgBox "Python not found." & vbCrLf & "Install Python 3 from python.org and tick 'Add python.exe to PATH'.", 16, "Auto Clicker"
WScript.Quit 1

Function TryRun(sh, exeName, script)
    Dim rc
    rc = False
    On Error Resume Next
    sh.Run """" & exeName & """ """" & script & """", 0, False
    If Err.Number = 0 Then rc = True
    Err.Clear
    On Error GoTo 0
    TryRun = rc
End Function
