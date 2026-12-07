# Preprost lokalni spletni strežnik za razvoj igre (brez Pythona ali Node).
# Zagon:  powershell -ExecutionPolicy Bypass -File serve.ps1   → odpri http://localhost:8123/
param([int]$Port = 8123)
$root = $PSScriptRoot
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.png'='image/png'; '.webp'='image/webp'; '.txt'='text/plain; charset=utf-8'; '.json'='application/json' }
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Igra teče na http://localhost:$Port/"
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
  if ($rel -eq '') { $rel = 'index.html' }
  $path = [IO.Path]::GetFullPath((Join-Path $root $rel))
  $res = $ctx.Response
  $res.Headers.Add('Cache-Control', 'no-store')
  # Razvojno shranjevanje izrezanih slik: PUT /save/ime.png|webp zapiše v assets/ (samo preprosta imena).
  if ($ctx.Request.HttpMethod -eq 'PUT' -and $rel -match '^save/([a-z0-9_]+\.(png|webp))$') {
    $target = Join-Path $root ('assets\' + $Matches[1])
    $ms = [IO.MemoryStream]::new(); $ctx.Request.InputStream.CopyTo($ms)
    [IO.File]::WriteAllBytes($target, $ms.ToArray()); $res.StatusCode = 201; $res.Close(); continue
  }
  if ($path.StartsWith($root) -and (Test-Path $path -PathType Leaf)) {
    $bytes = [IO.File]::ReadAllBytes($path)
    $ext = [IO.Path]::GetExtension($path).ToLower()
    $res.ContentType = if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' }
    $res.ContentLength64 = $bytes.Length
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
  } else { $res.StatusCode = 404 }
  $res.Close()
}
