@echo off
setlocal
cd /d "%~dp0"

if not exist node_modules (
  echo Installing dependencies...
  call npm.cmd install
  if errorlevel 1 exit /b 1
)

if exist out rmdir /s /q out

echo Building static site...
call npm.cmd run build
if errorlevel 1 (
  echo Retrying build...
  call npm.cmd run build
  if errorlevel 1 exit /b 1
)

echo Creating cpanel-upload.zip...
powershell -NoProfile -ExecutionPolicy Bypass -Command "if (Test-Path 'cpanel-upload.zip') { Remove-Item -Force 'cpanel-upload.zip' }; Add-Type -AssemblyName System.IO.Compression; Add-Type -AssemblyName System.IO.Compression.FileSystem; $root = (Resolve-Path 'out').Path; $zipPath = Join-Path (Get-Location).Path 'cpanel-upload.zip'; $zip = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create); Get-ChildItem -Path $root -Recurse -File -Force | ForEach-Object { $rel = $_.FullName.Substring($root.Length + 1).Replace('\', '/'); [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, $rel, [System.IO.Compression.CompressionLevel]::Optimal) | Out-Null }; $zip.Dispose()"
if errorlevel 1 exit /b 1

echo.
echo Done! Upload cpanel-upload.zip to cPanel public_html and Extract.
pause
