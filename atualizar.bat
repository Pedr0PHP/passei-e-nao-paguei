@echo off
title Passei e Nao Paguei
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 goto semgit
if exist ".git" goto email
echo Primeira vez: ligando esta pasta ao seu GitHub...
git init -b main
if errorlevel 1 goto erro
git remote add origin https://github.com/Pedr0PHP/passei-e-nao-paguei.git
:email
git config user.email >nul
if not errorlevel 1 goto envia
set /p NOME=Seu nome: 
set /p MAIL=O email da sua conta do GitHub: 
git config user.name "%NOME%"
git config user.email "%MAIL%"
:envia
git add -A
git diff --cached --quiet
if not errorlevel 1 goto puxa
git commit -m "Atualiza o site"
if errorlevel 1 goto erro
:puxa
git pull origin main --no-rebase --no-edit --allow-unrelated-histories -X ours >nul 2>nul
echo Enviando...
git push -u origin main
if errorlevel 1 goto erro
echo.
echo PRONTO. A Vercel atualiza o site em um ou dois minutos.
pause
exit /b 0
:semgit
echo O Git nao esta instalado. Baixe em https://git-scm.com/download/win
pause
exit /b 1
:erro
echo.
echo NAO FOI. Tire um print desta janela e mande para o Claude.
pause
exit /b 1
