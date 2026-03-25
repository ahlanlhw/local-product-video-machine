$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot
Write-Host "Rendering landscape..."
npx remotion render ProductDemoLandscape out/landscape.mp4
Write-Host "Rendering vertical..."
npx remotion render ProductDemoVertical out/vertical.mp4
Write-Host "Done! Output in out/"
Pop-Location
