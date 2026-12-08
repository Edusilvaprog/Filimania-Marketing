@echo off
chcp 65001 >nul
title Instalar Filimania Marketing
echo.
echo  === Filimania Marketing: instalacao no PC ===
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference='Stop';" ^
  "$dest = Join-Path ([Environment]::GetFolderPath('MyVideos')) 'Filimania-Marketing';" ^
  "if (-not (Get-Command git -ErrorAction SilentlyContinue)) {" ^
  "  Write-Host 'Git nao encontrado. Instalando pelo winget...';" ^
  "  winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements;" ^
  "  $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User') };" ^
  "if (Test-Path (Join-Path $dest '.git')) {" ^
  "  Write-Host 'Pasta ja existe. Atualizando...'; git -C $dest pull --ff-only }" ^
  "else { git clone https://github.com/Edusilvaprog/Filimania-Marketing.git $dest };" ^
  "Write-Host ''; Write-Host ('Pronto: ' + $dest) -ForegroundColor Green;" ^
  "Start-Process explorer.exe $dest;" ^
  "if (Get-Command claude -ErrorAction SilentlyContinue) {" ^
  "  Start-Process powershell -ArgumentList '-NoExit','-Command',('Set-Location ''' + $dest + '''; claude') }" ^
  "else { Write-Host 'Claude Code nao encontrado. Instale com: npm install -g @anthropic-ai/claude-code (ou abra a pasta no app Claude Desktop).' -ForegroundColor Yellow }"
echo.
pause
