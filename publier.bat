@echo off
cd /d "%~dp0"
echo ===============================
echo  Publication du site sur GitHub
echo ===============================
echo.

git add .
git commit -m "Mise a jour du site - %date% %time%"
git push

echo.
echo ===============================
echo  Termine ! Attends 1-2 minutes
echo  puis verifie le site en ligne.
echo ===============================
pause
