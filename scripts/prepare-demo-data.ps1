$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$dataDir = Join-Path $root "data"
$target = Join-Path $dataDir "retail_transactions.csv"
$url = "https://raw.githubusercontent.com/shizakhalidi/Retail-Sales-Data-EDA/main/Retail.csv"

New-Item -ItemType Directory -Force -Path $dataDir | Out-Null
Write-Host "Downloading the pinned RetailFlow demo dataset..." -ForegroundColor Cyan
Invoke-WebRequest -Uri $url -OutFile $target

$sizeMB = [math]::Round((Get-Item $target).Length / 1MB, 2)
if ((Get-Item $target).Length -lt 1000000) {
  throw "Downloaded file is unexpectedly small. Delete it and retry."
}

Write-Host "Dataset ready: $target ($sizeMB MB)" -ForegroundColor Green
Write-Host "RetailFlow will now prefer this local file over the network source." -ForegroundColor Green
