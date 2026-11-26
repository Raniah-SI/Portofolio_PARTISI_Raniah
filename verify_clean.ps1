$index = Get-Content 'index.html' -Raw
$partisi = Get-Content 'partisi.html' -Raw
$css = Get-Content 'style.css' -Raw

$open = ([regex]::Matches($css, '\{')).Count
$close = ([regex]::Matches($css, '\}')).Count
Write-Host "Open: $open, Close: $close"
if ($open -ne $close) {
    Write-Error "CSS Brace mismatch!"
} else {
    Write-Host "PASS: CSS braces match perfectly."
}

# Check removed items
$deprecated = @('cyber-white-flash', 'cyber-white-glint-beam', 'cyber-scan-beam', 'cyber-diagonal-line', 'flash-streak')
foreach ($d in $deprecated) {
    if ($index -match $d) {
        Write-Error "Found deprecated class $d in index.html"
    } else {
        Write-Host "PASS: $d removed from index.html"
    }
    if ($partisi -match $d) {
        Write-Error "Found deprecated class $d in partisi.html"
    } else {
        Write-Host "PASS: $d removed from partisi.html"
    }
}

# Check new clean classes
$cleanClasses = @('cyber-line-h', 'cyber-line-v', 'cyber-pulse-glow', 'grid-h-1', 'grid-v-left')
foreach ($c in $cleanClasses) {
    if ($index -match $c -and $partisi -match $c -and $css -match $c) {
        Write-Host "PASS: Clean grid class $c exists in all files"
    } else {
        Write-Error "FAIL: Clean grid class $c missing!"
    }
}
