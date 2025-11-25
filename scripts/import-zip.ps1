param(
  [Parameter(Mandatory=$false)]
  [string]$ZipPath
)

$ErrorActionPreference = 'Stop'
function Write-Info($msg){ Write-Host "[import] $msg" }

if (-not $ZipPath -or -not (Test-Path -LiteralPath $ZipPath)) {
  $downloads = Join-Path $env:USERPROFILE 'Downloads'
  if (Test-Path $downloads) {
    $candidate = Get-ChildItem -Path $downloads -File | Where-Object { $_.Name -like 'Evento Showroom Digital App*' -and $_.Extension -eq '.zip' } | Select-Object -First 1
    if ($candidate) { $ZipPath = $candidate.FullName }
  }
}

if (-not (Test-Path -LiteralPath $ZipPath)) {
  throw "No se encontró el ZIP. Provee -ZipPath o coloca el archivo en Downloads con nombre 'Evento Showroom Digital App*.zip'"
}

$cwd = Get-Location
$staging = Join-Path $cwd '.staging_zip'
$backup = Join-Path $cwd (".backup_" + (Get-Date -Format yyyyMMdd_HHmmss))

Write-Info "ZIP: $ZipPath"
if (Test-Path $staging) { Remove-Item -Recurse -Force $staging }
New-Item -ItemType Directory -Path $staging -Force | Out-Null

Write-Info "Extrayendo a $staging"
Expand-Archive -LiteralPath $ZipPath -DestinationPath $staging -Force

$items = Get-ChildItem -Force $staging | Where-Object { $_.Name -ne '__MACOSX' }
if ($items.Count -eq 1 -and $items[0].PSIsContainer) { $root = $items[0].FullName } else { $root = $staging }
Write-Info "Root detectado: $root"

Write-Info "Creando backup en $backup"
New-Item -ItemType Directory -Path $backup -Force | Out-Null
robocopy $cwd $backup /MIR /XD node_modules dist .git .staging_zip | Out-Null

Write-Info "Limpiando workspace (excepto node_modules, dist)"
Get-ChildItem -Force $cwd | Where-Object { $_.Name -notin @('node_modules','dist','.git','.staging_zip') } | ForEach-Object {
  if ($_.PSIsContainer) { Remove-Item -Recurse -Force $_.FullName } else { Remove-Item -Force $_.FullName }
}

Write-Info "Copiando contenido del ZIP al workspace"
robocopy $root $cwd /MIR /XD __MACOSX .git node_modules dist | Out-Null

Write-Info "Eliminando staging"
Remove-Item -Recurse -Force $staging -ErrorAction SilentlyContinue

Write-Info "Importación completada. Backup: $backup"