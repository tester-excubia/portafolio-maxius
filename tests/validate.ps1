# Comprobaciones del portafolio (sin dependencias externas; PowerShell 5.1+).
# Uso:  powershell -ExecutionPolicy Bypass -File tests\validate.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$script:ok = 0
$script:fail = 0

function Check([bool]$condition, [string]$message) {
  if ($condition) { $script:ok++; Write-Host "[OK]    $message" }
  else { $script:fail++; Write-Host "[FALLO] $message" -ForegroundColor Red }
}

function Read-Utf8([string]$relative) {
  $path = Join-Path $root $relative
  if (-not (Test-Path -LiteralPath $path)) { return $null }
  return [System.IO.File]::ReadAllText($path, [System.Text.Encoding]::UTF8)
}

Write-Host '== Archivos del sitio =='
$required = @('index.html', 'css\styles.css', 'js\app.js', 'js\data.js', 'favicon.svg', '.nojekyll', 'README.md', '.github\workflows\pages.yml', 'data\expected.txt')
foreach ($file in $required) {
  Check (Test-Path -LiteralPath (Join-Path $root $file)) "Existe $file"
}

$html = Read-Utf8 'index.html'
$css = Read-Utf8 'css\styles.css'
$app = Read-Utf8 'js\app.js'
$data = Read-Utf8 'js\data.js'
$workflow = Read-Utf8 '.github\workflows\pages.yml'
$readme = Read-Utf8 'README.md'

Write-Host ''
Write-Host '== Datos de proyectos (js/data.js) =='
$parts = $data -split 'projects:\s*\[', 2
$catsBlock = $parts[0]
$projBlock = $parts[1]
$catIds = [regex]::Matches($catsBlock, 'id:\s*"([^"]+)",\s*name:') | ForEach-Object { $_.Groups[1].Value }
Check ($catIds.Count -eq 6) "Hay 6 categorías definidas (encontradas: $($catIds.Count))"

$names = [regex]::Matches($projBlock, '(?m)^\s+name:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
$uniqueNames = $names | Select-Object -Unique
Check ($names.Count -eq 64) "Hay 64 proyectos en data.js (encontrados: $($names.Count))"
Check ($uniqueNames.Count -eq $names.Count) 'No hay nombres de repositorio duplicados'

# Fuente de verdad: la instantánea cruda de la API si está en la copia local;
# si no (por ejemplo, en un clon del repositorio publicado), el resumen compacto data/expected.txt.
$snapshotPath = Join-Path $root 'data\repos.snapshot.json'
$expectedPath = Join-Path $root 'data\expected.txt'
if (Test-Path -LiteralPath $snapshotPath) {
  $snapshot = [System.IO.File]::ReadAllText($snapshotPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
  $snapshotOrigin = 'data/repos.snapshot.json'
} else {
  $snapshotOrigin = 'data/expected.txt'
  $snapshot = @(Get-Content -LiteralPath $expectedPath -Encoding UTF8 | Where-Object { $_ -and -not $_.StartsWith('#') } | ForEach-Object {
    $c = $_.Split('|')
    [pscustomobject]@{
      name             = $c[0]
      language         = $(if ($c[1]) { $c[1] } else { $null })
      created_at       = $c[2]
      pushed_at        = $c[3]
      stargazers_count = [int]$c[4]
      fork             = ($c[5] -eq '1')
      archived         = ($c[6] -eq '1')
      homepage         = $(if ($c[7]) { $c[7] } else { $null })
    }
  })
}
Write-Host "Fuente de contraste: $snapshotOrigin"
$snapshotNames = $snapshot | ForEach-Object { $_.name }
Check ($snapshotNames.Count -eq 64) "La instantánea de GitHub tiene 64 repositorios (encontrados: $($snapshotNames.Count))"

$missing = $snapshotNames | Where-Object { $names -notcontains $_ }
$extra = $names | Where-Object { $snapshotNames -notcontains $_ }
Check ($missing.Count -eq 0) ("No falta ningún repositorio público" + $(if ($missing) { ': faltan ' + ($missing -join ', ') } else { '' }))
Check ($extra.Count -eq 0) ("No sobra ningún repositorio inventado" + $(if ($extra) { ': sobran ' + ($extra -join ', ') } else { '' }))

$forks = @($snapshot | Where-Object { $_.fork })
$archived = @($snapshot | Where-Object { $_.archived })
Check ($forks.Count -eq 1 -and $forks[0].name -eq 'winget-pkgs') 'Solo winget-pkgs está marcado como fork en la instantánea'
Check ($archived.Count -eq 1 -and $archived[0].name -eq 'ie-las-palmas-externos') 'Solo ie-las-palmas-externos está archivado en la instantánea'

$catMatches = [regex]::Matches($projBlock, '(?m)^\s+cat:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
Check ($catMatches.Count -eq 64) "Los 64 proyectos tienen categoría (encontrados: $($catMatches.Count))"
$badCats = $catMatches | Where-Object { $catIds -notcontains $_ }
Check ($badCats.Count -eq 0) 'Todas las categorías usadas existen'
$usedCats = $catMatches | Select-Object -Unique
Check ($usedCats.Count -eq 6) "Las 6 categorías tienen al menos un proyecto (usadas: $($usedCats.Count))"

$descs = [regex]::Matches($projBlock, '(?m)^\s+desc:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value }
Check ($descs.Count -eq 64) "Los 64 proyectos tienen descripción (encontradas: $($descs.Count))"
$shortDescs = @($descs | Where-Object { $_.Length -lt 30 })
Check ($shortDescs.Count -eq 0) 'Todas las descripciones tienen al menos 30 caracteres'

$createdCount = [regex]::Matches($projBlock, '\bcreated:\s*"\d{4}-\d{2}-\d{2}"').Count
$pushedCount = [regex]::Matches($projBlock, '\bpushed:\s*"\d{4}-\d{2}-\d{2}"').Count
Check ($createdCount -eq 64) "Los 64 proyectos tienen fecha de creación válida ($createdCount)"
Check ($pushedCount -eq 64) "Los 64 proyectos tienen fecha de actualización válida ($pushedCount)"

# Cada objeto { name: ... } se compara con su repositorio en la instantánea de la API:
# fechas de creación/actualización (día), lenguaje, estrellas y banderas de fork/archivado.
$blocks = [regex]::Matches($projBlock, '\{\s*name:\s*"([^"]+)"[^{}]*\}')
$dateMismatch = New-Object System.Collections.Generic.List[string]
$langMismatch = New-Object System.Collections.Generic.List[string]
$flagMismatch = New-Object System.Collections.Generic.List[string]
Check ($blocks.Count -eq 64) "Se pudieron leer los 64 objetos de proyecto ($($blocks.Count))"
foreach ($b in $blocks) {
  $body = $b.Value
  $cur = $b.Groups[1].Value
  $snapRepo = $snapshot | Where-Object { $_.name -eq $cur } | Select-Object -First 1
  if (-not $snapRepo) { continue }

  $created = if ($body -match '\bcreated:\s*"([^"]+)"') { $Matches[1] } else { '' }
  $pushed = if ($body -match '\bpushed:\s*"([^"]+)"') { $Matches[1] } else { '' }
  $apiCreated = ([datetime]$snapRepo.created_at).ToString('yyyy-MM-dd')
  $apiPushed = ([datetime]$snapRepo.pushed_at).ToString('yyyy-MM-dd')
  if ($apiCreated -ne $created) { $dateMismatch.Add("$cur.created=$created (API: $apiCreated)") }
  if ($apiPushed -ne $pushed) { $dateMismatch.Add("$cur.pushed=$pushed (API: $apiPushed)") }

  $langVal = $null
  if ($body -match '\blang:\s*"([^"]+)"') { $langVal = $Matches[1] }
  if ($snapRepo.language -ne $langVal) { $langMismatch.Add("${cur}: data=$langVal API=$($snapRepo.language)") }

  $stars = if ($body -match '\bstars:\s*(\d+)') { [int]$Matches[1] } else { 0 }
  if ([int]$snapRepo.stargazers_count -ne $stars) { $flagMismatch.Add("$cur.stars=$stars (API: $($snapRepo.stargazers_count))") }
  $forkFlag = [bool]($body -match '\bfork:\s*true')
  $archFlag = [bool]($body -match '\barchived:\s*true')
  if ([bool]$snapRepo.fork -ne $forkFlag) { $flagMismatch.Add("$cur.fork=$forkFlag (API: $($snapRepo.fork))") }
  if ([bool]$snapRepo.archived -ne $archFlag) { $flagMismatch.Add("$cur.archived=$archFlag (API: $($snapRepo.archived))") }
}
Check ($dateMismatch.Count -eq 0) ("Las fechas coinciden con la API de GitHub" + $(if ($dateMismatch.Count) { ': ' + ($dateMismatch -join '; ') } else { '' }))
Check ($langMismatch.Count -eq 0) ("Los lenguajes coinciden con la API de GitHub" + $(if ($langMismatch.Count) { ': ' + ($langMismatch -join '; ') } else { '' }))
Check ($flagMismatch.Count -eq 0) ("Estrellas, fork y archivado coinciden con la API de GitHub" + $(if ($flagMismatch.Count) { ': ' + ($flagMismatch -join '; ') } else { '' }))

$demosInData = [regex]::Matches($projBlock, '(?m)^\s+demo:\s*"(https://[^"]+)"') | ForEach-Object { $_.Groups[1].Value }
Check ($demosInData.Count -eq 9) "Hay 9 demos o sitios enlazados (encontrados: $($demosInData.Count))"
$homepages = @($snapshot | Where-Object { $_.homepage } | ForEach-Object { $_.homepage.TrimEnd('/') })
$orphanDemos = @($demosInData | Where-Object { $h = $_.TrimEnd('/'); ($homepages -notcontains $h) -and ($h -ne 'https://maxiusofmaximus.github.io/ie-las-palmas-ptd-diseno') })
Check ($orphanDemos.Count -eq 0) ("Cada demo enlazada es una homepage oficial o la página de mock-ups verificada" + $(if ($orphanDemos.Count) { ': ' + ($orphanDemos -join ', ') } else { '' }))

$featuredCount = [regex]::Matches($projBlock, 'featured:\s*true').Count
Check ($featuredCount -eq 6) "Hay 6 proyectos destacados (encontrados: $featuredCount)"

Write-Host ''
Write-Host '== HTML, CSS y JavaScript =='
Check ($html -match '<html lang="es"') 'El HTML declara idioma español'
Check ($html -match '<meta charset="utf-8">') 'El HTML declara codificación UTF-8'
Check ($html -match '<meta name="viewport"') 'El HTML incluye meta viewport (responsive)'
$ids = @('featured-grid', 'marquee-track', 'projects-grid', 'search', 'search-clear', 'lang-filter', 'sort', 'cat-pills', 'results', 'reset', 'empty', 'empty-reset', 'year-bars', 'lang-bars', 'cat-breakdown', 'theme-toggle')
$missingIds = @($ids | Where-Object { $html -notmatch ('id="' + [regex]::Escape($_) + '"') })
Check ($missingIds.Count -eq 0) ("Todos los elementos que usa app.js existen en el HTML" + $(if ($missingIds.Count) { ': faltan ' + ($missingIds -join ', ') } else { '' }))
Check ($html -match '<link rel="stylesheet" href="css/styles\.css">') 'El HTML enlaza css/styles.css con ruta relativa'
Check ($html -match '<script src="js/data\.js"></script>') 'El HTML carga js/data.js'
Check ($html -match '<script src="js/app\.js"></script>') 'El HTML carga js/app.js'
Check ($html -notmatch '(?i)<(script|link|img)[^>]+(src|href)="https?://') 'El HTML no carga scripts, estilos ni imágenes externas'
Check ($css -notmatch '(?i)@import|url\(\s*["'']?https?://') 'El CSS no importa recursos externos'
Check ($css -match '@media \(max-width: 760px\)' -and $css -match '@media \(max-width: 560px\)') 'El CSS incluye adaptaciones para móvil'
Check ($css -match 'prefers-reduced-motion') 'El CSS respeta prefers-reduced-motion'
Check ($html -match '<noscript>') 'Hay aviso para navegadores sin JavaScript'

# Llaves equilibradas en CSS y JS (comprobación básica de sintaxis estructural).
foreach ($pair in @(@('CSS', $css), @('app.js', $app), @('data.js', $data))) {
  $text = $pair[1]
  $open = ([regex]::Matches($text, '\{')).Count
  $close = ([regex]::Matches($text, '\}')).Count
  Check ($open -eq $close) "Llaves equilibradas en $($pair[0]) ($open abiertas / $close cerradas)"
}

Write-Host ''
Write-Host '== Publicación =='
Check ($workflow -match 'actions/configure-pages@v6') 'El flujo configura Pages con actions/configure-pages@v6'
Check ($workflow -match 'actions/upload-pages-artifact@v5') 'El flujo empaqueta el sitio con actions/upload-pages-artifact@v5'
Check ($workflow -match 'actions/deploy-pages@v5') 'El flujo despliega con actions/deploy-pages@v5'
Check ($workflow -notmatch '(?m)^\s*enablement:\s*true') 'El flujo no usa enablement: true (el GITHUB_TOKEN predeterminado no puede activar Pages)'
Check ($workflow -notmatch '(?m)^\s*token:\s*\S') 'El flujo no sustituye el token por defecto (no depende de secretos)'
Check ($workflow -match 'pages: write' -and $workflow -match 'id-token: write') 'El flujo pide los permisos que exige Pages'
Check ($workflow -match '(?ms)^on:.*?push:.*?branches:\s*\[main\]') 'El flujo se dispara con push a main'
Check ($readme -match 'Settings → Pages' -and $readme -match 'enablement: true' -and $readme -match 'GITHUB_TOKEN') 'El README documenta cómo activar Pages y por qué el flujo no lo hace solo'
Check ($readme -match 'Pages: write' -and $readme -match 'Administration: write' -and $workflow -match 'pages: write' -and $workflow -match 'administration: write') 'El README y el flujo indican los dos permisos obligatorios (Pages: write y Administration: write) para crear el sitio de Pages con un token de permisos finos'

Write-Host ''
Write-Host ("RESULTADO: {0} comprobaciones superadas, {1} fallidas" -f $script:ok, $script:fail)
if ($script:fail -gt 0) { exit 1 }
exit 0
