# Zgradi prenosno različico: en sam HTML z vso kodo, slogi in slikami (za objavo ali igranje brez povezave).
# Zagon:  powershell -ExecutionPolicy Bypass -File build.ps1
# Vsak modul dobi svoj obseg (funkcijo), zato se imena v različnih datotekah ne morejo križati.
$root = $PSScriptRoot
$out = Join-Path $root 'Predjama_2.html'
function Read-Text($name) { [IO.File]::ReadAllText((Join-Path $root $name), [Text.Encoding]::UTF8) }

# Vrstni red: najprej moduli, od katerih so drugi odvisni, nazadnje igra.
$modules = 'jezik_en.js', 'jezik.js', 'collection.js', 'tunnel.js', 'cherries.js', 'drawbridge.js', 'drops.js', 'kupdrv.js', 'orozarna.js', 'zgodba.js', 'igra.js'
$parts = foreach ($file in $modules) {
  $id = '__m_' + [IO.Path]::GetFileNameWithoutExtension($file)
  $lines = (Read-Text $file) -split "`n"
  $exports = @(); $body = foreach ($ln in $lines) {
    if ($ln -match 'za (samodejne )?preizkuse') { continue }
    if ($ln -match "^\s*import\s*\{([^}]*)\}\s*from\s*'\./([\w-]+)\.js';?") {
      "const {$($Matches[1])}=__m_$($Matches[2]);"; continue }
    if ($ln -match '^export\s+(?:async\s+)?(?:function\*?|const|let|class)\s+([A-Za-z_$][\w$]*)') { $exports += $Matches[1] }
    $ln -replace '^export\s+', ''
  }
  "const $id=(()=>{`n" + ($body -join "`n") + "`nreturn {" + ($exports -join ',') + "};`n})();"
}
$js = "(()=>{`n'use strict';`n" + ($parts -join "`n") + "`n})();"
if ($js -match 'za (samodejne )?preizkuse|__p2debug|tunnelDebug|cherriesDebug|bridgeDebug|dropsDebug|woodpileDebug|armoryDebug') { throw 'Razvojni pripomočki niso bili odstranjeni.' }

# Slike kot data URI (le tiste, na katere koda kaže z dobesedno potjo 'assets/ime').
foreach ($img in Get-ChildItem (Join-Path $root 'assets') -File | Where-Object { $_.Extension -in '.png', '.webp' }) {
  $lit = "'assets/$($img.Name)'"
  if (-not $js.Contains($lit)) { continue }
  $mime = if ($img.Extension -eq '.webp') { 'image/webp' } else { 'image/png' }
  $js = $js.Replace($lit, "'data:$mime;base64," + [Convert]::ToBase64String([IO.File]::ReadAllBytes($img.FullName)) + "'")
}
if ($js -match "'assets/") { throw 'Nekatere slike niso bile vstavljene.' }

$html = Read-Text 'index.html'
$css = Read-Text 'podigre.css'
$html = $html.Replace('<link rel="stylesheet" href="podigre.css">', "<style>`n$css`n</style>")
$html = $html.Replace('<script type="module" src="igra.js"></script>', "<script>`n$js`n</script>")
[IO.File]::WriteAllText($out, $html, [Text.UTF8Encoding]::new($false))
Write-Host ("Zgrajeno: {0} ({1:N1} MB)" -f $out, ((Get-Item $out).Length / 1MB))
