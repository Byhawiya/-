$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$assetDir = Join-Path $root 'assets\portfolio'
$manifest = Join-Path $root 'portfolio-images.tsv'
$lines = [System.IO.File]::ReadAllLines($manifest, [System.Text.Encoding]::ASCII)
$items = @()
foreach ($line in $lines) {
    if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith('file' + [char]9)) { continue }
    $i = $line.IndexOf([char]9)
    if ($i -gt 0) { $items += $line.Substring(0, $i).Trim() }
}
function Test-Jpeg([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path)) { return $false }
    try {
        $f = [System.IO.File]::OpenRead($Path)
        try {
            if ($f.Length -lt 2048) { return $false }
            $head = New-Object byte[] 3
            [void]$f.Read($head, 0, 3)
            [void]$f.Seek(-2, [System.IO.SeekOrigin]::End)
            $tail = New-Object byte[] 2
            [void]$f.Read($tail, 0, 2)
            return ($head[0] -eq 255 -and $head[1] -eq 216 -and $head[2] -eq 255 -and $tail[0] -eq 255 -and $tail[1] -eq 217)
        } finally { $f.Dispose() }
    } catch { return $false }
}
$bad = @()
foreach ($name in $items) {
    if (-not (Test-Jpeg (Join-Path $assetDir $name))) { $bad += $name }
}
Write-Host ''
Write-Host 'HAWIYA — проверка оригинальных изображений' -ForegroundColor Yellow
Write-Host "Проверено записей: $($items.Count)"
Write-Host "Исправных JPG: $($items.Count - $bad.Count) из $($items.Count)"
if ($bad.Count -eq 0 -and $items.Count -eq 38) {
    Write-Host 'Все оригинальные фотографии на месте.' -ForegroundColor Green
} else {
    Write-Host 'Не найдены или повреждены:' -ForegroundColor Red
    $bad | ForEach-Object { Write-Host " - $_" -ForegroundColor Red }
    Write-Host ''
    Write-Host 'Скопируйте полную папку assets\portfolio из старой версии сайта или запустите DOWNLOAD-IMAGES.bat.' -ForegroundColor Yellow
}
Write-Host ''
Read-Host 'Нажмите Enter для закрытия' | Out-Null
