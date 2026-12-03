<#
.SYNOPSIS
  מתקין ומפעיל את בוט הדוחות של Lamdaa אוטומטית ברקע ב-Windows (Task Scheduler).
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File sender\install-autostart.ps1
  powershell -ExecutionPolicy Bypass -File sender\install-autostart.ps1 -Uninstall
#>
param(
  [switch]$Uninstall
)

$ErrorActionPreference = 'Stop'
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$TaskName = 'LamdaaWhatsAppBot'
$PidPath = Join-Path $Here 'bot.pid'

function Stop-ExistingBot {
  if (Test-Path $PidPath) {
    try {
      $oldPid = [int](Get-Content $PidPath -Raw).Trim()
      if ($oldPid -gt 0) {
        Stop-Process -Id $oldPid -Force -ErrorAction SilentlyContinue
        Start-Sleep -Seconds 1
      }
    } catch {}
    Remove-Item $PidPath -Force -ErrorAction SilentlyContinue
  }
  try {
    $procs = Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" -ErrorAction SilentlyContinue |
      Where-Object { $_.CommandLine -and $_.CommandLine -match 'bot\.mjs' }
    foreach ($p in $procs) {
      Stop-Process -Id $p.ProcessId -Force -ErrorAction SilentlyContinue
    }
  } catch {}
}

if ($Uninstall) {
  Stop-ExistingBot
  try {
    Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
  } catch {}
  Write-Host "הוסרה ההפעלה האוטומטית של הבוט ($TaskName)." -ForegroundColor Yellow
  exit 0
}

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
  Write-Error "לא נמצא Node.js בנתיב. התקן Node.js מ-https://nodejs.org ונסה שוב."
  exit 1
}
$nodeExe = $nodeCmd.Source

if (-not (Test-Path (Join-Path $Here 'node_modules'))) {
  Write-Host "מתקין תלויות בתיקיית sender..." -ForegroundColor Cyan
  Push-Location $Here
  try {
    & npm install
  } finally {
    Pop-Location
  }
}

Stop-ExistingBot

$action = New-ScheduledTaskAction -Execute $nodeExe -Argument 'bot.mjs' -WorkingDirectory $Here
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet `
  -AllowStartIfOnBatteries `
  -DontStopIfGoingOnBatteries `
  -StartWhenAvailable `
  -RestartCount 999 `
  -RestartInterval (New-TimeSpan -Minutes 1) `
  -ExecutionTimeLimit ([TimeSpan]::Zero) `
  -MultipleInstances IgnoreNew

try {
  Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false -ErrorAction SilentlyContinue
} catch {}

Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Settings $settings -Description 'Lamdaa WhatsApp parent progress reports bot (daily at 18:00 Israel time)' | Out-Null
Start-ScheduledTask -TaskName $TaskName
Start-Sleep -Seconds 2

Write-Host ""
Write-Host "הבוט הותקן ורץ כעת ברקע (Task Scheduler: $TaskName)!" -ForegroundColor Green
Write-Host "הוא ישלח אוטומטית דוח יומי בשעה 18:00 שעון ישראל לכל ההורים המוגדרים." -ForegroundColor Green
Write-Host "יומן ריצה: $(Join-Path $Here 'bot.log')"
Write-Host "להסרה: powershell -ExecutionPolicy Bypass -File sender\install-autostart.ps1 -Uninstall"
