@echo off
title Guia de estudio - Concurso ANDE
cd /d "%~dp0"
where python >nul 2>nul
if %errorlevel%==0 (
  python servidor.py
) else (
  py servidor.py
)
if errorlevel 1 pause
