' Chay server an (khong hien cua so) - dung cho Task Scheduler
Option Explicit
Dim fso, shell, here, cmd
Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
here = fso.GetParentFolderName(WScript.ScriptFullName)
shell.CurrentDirectory = here
cmd = "cmd /c """ & here & "\start-server.bat"""
shell.Run cmd, 0, False
