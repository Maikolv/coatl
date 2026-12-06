@echo off
rem COATL - crea en el Escritorio un acceso directo con el logotipo de COATL que abre el sitio en este equipo.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -Command "$d=[Environment]::GetFolderPath('Desktop'); $s=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $d 'COATL.lnk')); $s.TargetPath='%~dp0iniciar.bat'; $s.WorkingDirectory='%~dp0'; $s.IconLocation='%~dp0assets\icono\coatl.ico,0'; $s.Description='COATL - simulador de negocios en Coacalco'; $s.Save()"
attrib +r "%~dp0." >nul 2>nul
attrib +h +s "%~dp0desktop.ini" >nul 2>nul
echo Listo: el acceso directo "COATL" esta en tu Escritorio.
pause
