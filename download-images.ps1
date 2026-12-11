$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$root = $PSScriptRoot
$assetDir = Join-Path -Path $root -ChildPath 'assets\portfolio'
New-Item -ItemType Directory -Force -Path $assetDir | Out-Null
$manifestPath = Join-Path -Path $root -ChildPath 'portfolio-images.tsv'

# Read a plain tab-separated list instead of parsing a top-level JSON array.
# This is compatible with Windows PowerShell 5.1 and PowerShell 7.
$lines = [System.IO.File]::ReadAllLines($manifestPath, [System.Text.Encoding]::ASCII)
$items = New-Object System.Collections.Generic.List[object]
foreach ($line in $lines) {
    if ([string]::IsNullOrWhiteSpace($line) -or $line.StartsWith('file' + [char]9)) { continue }
    $separator = $line.IndexOf([char]9)
    if ($separator -lt 1) { continue }
    $fileName = $line.Substring(0, $separator).Trim()
    $imageUrl = $line.Substring($separator + 1).Trim()
    if ($fileName -and $imageUrl) {
        $entry = [pscustomobject]@{ File = [string]$fileName; Url = [string]$imageUrl }
        [void]$items.Add($entry)
    }
}
$total = $items.Count
$ok = 0
$failed = New-Object System.Collections.Generic.List[string]
$userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36'

function Test-HawiyaJpeg([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path)) { return $false }
    try {
        $info = Get-Item -LiteralPath $Path
        if ($info.Length -lt 2048) { return $false }
        $stream = [System.IO.File]::OpenRead($Path)
        try {
            $head = New-Object byte[] 3
            [void]$stream.Read($head, 0, 3)
            if ($stream.Length -lt 2) { return $false }
            [void]$stream.Seek(-2, [System.IO.SeekOrigin]::End)
            $tail = New-Object byte[] 2
            [void]$stream.Read($tail, 0, 2)
            return ($head[0] -eq 255 -and $head[1] -eq 216 -and $head[2] -eq 255 -and $tail[0] -eq 255 -and $tail[1] -eq 217)
        } finally { $stream.Dispose() }
    } catch { return $false }
}

Write-Host ''
Write-Host 'HAWIYA - загрузка оригинальных работ' -ForegroundColor Yellow
Write-Host "Прочитано записей в списке: $total"
Write-Host 'Файлы сохраняются локально в assets\portfolio.'
Write-Host 'Загрузка поддерживает продолжение после обрыва соединения.'
Write-Host ''

if ($total -ne 38) {
    Write-Host "ОШИБКА: ожидалось 38 записей, прочитано: $total. Проверьте portfolio-images.tsv." -ForegroundColor Red
    Read-Host 'Нажмите Enter для выхода' | Out-Null
    exit 2
}
if (-not (Get-Command curl.exe -ErrorAction SilentlyContinue)) {
    Write-Host 'ОШИБКА: не найден curl.exe. Нужен встроенный curl Windows 10/11.' -ForegroundColor Red
    Read-Host 'Нажмите Enter для выхода' | Out-Null
    exit 2
}

$index = 0
foreach ($item in $items) {
    $index++
    # Explicit string conversion and -LiteralPath prevent object-array/path confusion.
    $fileName = [string]$item.File
    $url = [string]$item.Url
    $dest = Join-Path -Path $assetDir -ChildPath $fileName
    $tmp = $dest + '.part'

    if (Test-HawiyaJpeg -Path $dest) {
        $ok++
        Write-Host "[$index/$total] Уже готово: $fileName" -ForegroundColor DarkGray
        continue
    }
    # A previous run may have received the full JPEG but been interrupted before rename.
    if (Test-HawiyaJpeg -Path $tmp) {
        Move-Item -LiteralPath $tmp -Destination $dest -Force
        $ok++
        Write-Host "[$index/$total] Восстановлен готовый файл: $fileName" -ForegroundColor Green
        continue
    }

    $saved = $false
    $lastError = 'Не удалось получить файл'
    # Try the ?dl=1 URL, then the same original without the download query.
    $urls = @($url)
    $displayUrl = $url -replace '\?dl=1$', ''
    if ($displayUrl -ne $url) { $urls += $displayUrl }

    for ($urlIndex = 0; $urlIndex -lt $urls.Count -and -not $saved; $urlIndex++) {
        $tryUrl = [string]$urls[$urlIndex]
        for ($attempt = 1; $attempt -le 3 -and -not $saved; $attempt++) {
            $before = 0
            if (Test-Path -LiteralPath $tmp) { $before = (Get-Item -LiteralPath $tmp).Length }
            if ($before -gt 0) {
                Write-Host "[$index/$total] Продолжаю $fileName (уже $before байт, попытка $attempt/3)..." -ForegroundColor Cyan
            } else {
                Write-Host "[$index/$total] Загружаю $fileName (попытка $attempt/3)..." -ForegroundColor Cyan
            }
            $curlArgs = @(
                '--location', '--fail', '--silent', '--show-error', '--http1.1',
                '--connect-timeout', '20', '--max-time', '75', '--retry', '0',
                '--continue-at', '-',
                '--user-agent', $userAgent, '--referer', 'https://postimg.cc/',
                '--output', $tmp,
                '--write-out', "`nHTTP %{http_code}; получено за запрос %{size_download} байт`n",
                $tryUrl
            )
            & curl.exe @curlArgs
            $curlCode = $LASTEXITCODE

            if (($curlCode -eq 0) -and (Test-HawiyaJpeg -Path $tmp)) {
                Move-Item -LiteralPath $tmp -Destination $dest -Force
                $ok++
                $saved = $true
                $sizeKB = [math]::Round((Get-Item -LiteralPath $dest).Length / 1KB)
                Write-Host "    ГОТОВО: $fileName ($sizeKB KB)" -ForegroundColor Green
                break
            }
            $after = 0
            if (Test-Path -LiteralPath $tmp) { $after = (Get-Item -LiteralPath $tmp).Length }
            $lastError = "curl code $curlCode; получено $after байт"
            if ($curlCode -eq 33 -or $curlCode -eq 36) {
                # Server rejected a byte-range resume. Retry this source once from byte zero.
                Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
                $lastError = "сервер не принял продолжение (curl $curlCode), пробую заново"
            }
            Write-Host "    Пока не завершено: $lastError" -ForegroundColor Yellow
            if ($attempt -lt 3) { Start-Sleep -Seconds 2 }
        }
        if (-not $saved -and $urlIndex -eq 0) {
            Write-Host '    Пробую альтернативный адрес оригинала...' -ForegroundColor DarkYellow
        }
    }

    if (-not $saved) {
        $partial = 0
        if (Test-Path -LiteralPath $tmp) { $partial = (Get-Item -LiteralPath $tmp).Length }
        $failed.Add("$fileName - $lastError; частичный файл: $partial байт")
        Write-Host "    ПРОПУЩЕНО: $fileName. Частичный файл: $partial байт" -ForegroundColor Red
        # Continue with the remaining pictures. The failed .part is kept for resume.
    }
}

$report = Join-Path -Path $root -ChildPath 'DOWNLOAD-REPORT.txt'
$reportLines = New-Object System.Collections.Generic.List[string]
$reportLines.Add("Успешно: $ok из $total")
$reportLines.Add("Не завершено: $($failed.Count)")
$reportLines.Add('')
foreach ($failure in $failed) { $reportLines.Add($failure) }
if ($failed.Count -gt 0) {
    $reportLines.Add('')
    $reportLines.Add('Повторно запустите DOWNLOAD-IMAGES.bat: готовые JPG будут пропущены, а .part продолжатся.')
    $reportLines.Add('Если curl code 28 повторяется, проверьте доступ к i.postimg.cc в браузере или временно смените сетевой маршрут/VPN.')
}
$reportLines | Set-Content -LiteralPath $report -Encoding UTF8
Write-Host ''
Write-Host "ИТОГ: успешно сохранено $ok из $total фотографий." -ForegroundColor Green
if ($failed.Count -gt 0) {
    Write-Host "Не завершено: $($failed.Count). См. DOWNLOAD-REPORT.txt" -ForegroundColor Yellow
    Write-Host 'Можно безопасно запустить загрузчик ещё раз - готовые файлы будут пропущены.' -ForegroundColor Yellow
} else {
    Write-Host 'Все оригинальные фотографии сохранены в папке assets\portfolio.' -ForegroundColor Green
}
Write-Host ''
Read-Host 'Нажмите Enter для закрытия' | Out-Null
