$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ProjectRoot
& "C:\Users\yasha\AppData\Local\hermes\node\npm.cmd" run dev -- --port 5173
