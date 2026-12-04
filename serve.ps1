param([string]$Root = $PSScriptRoot, [int]$Port = 8861)
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
$mimes = @{'.html'='text/html; charset=utf-8';'.css'='text/css';'.js'='application/javascript';'.json'='application/json';'.png'='image/png';'.jpg'='image/jpeg';'.jpeg'='image/jpeg';'.webp'='image/webp';'.svg'='image/svg+xml';'.pdf'='application/pdf';'.ico'='image/x-icon';'.mp4'='video/mp4';'.otf'='font/otf';'.woff2'='font/woff2'}
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  try {
    $path = [Uri]::UnescapeDataString($ctx.Request.Url.LocalPath.TrimStart('/'))
    if ($ctx.Request.HttpMethod -eq 'POST' -and $path -match '^__saida/([\w.-]+\.png)$') {
      # só no computador: grava o PNG exportado em saida/ (teste da exportação)
      $dir = Join-Path $Root 'saida'; New-Item -ItemType Directory -Force $dir | Out-Null
      $ms = New-Object IO.MemoryStream; $ctx.Request.InputStream.CopyTo($ms)
      [IO.File]::WriteAllBytes((Join-Path $dir $Matches[1]), $ms.ToArray()); $ctx.Response.StatusCode = 204; continue
    }
    if ($path -eq '') { $path = 'index.html' }
    $file = Join-Path $Root $path
    if ((Test-Path $file -PathType Container)) { $file = Join-Path $file 'index.html' }
    if (Test-Path $file -PathType Leaf) {
      $bytes = [IO.File]::ReadAllBytes($file)
      $mime = $mimes[[IO.Path]::GetExtension($file).ToLower()]; if (-not $mime) { $mime = 'application/octet-stream' }
      $ctx.Response.ContentType = $mime
      $ctx.Response.Headers.Add('Cache-Control','no-store')
      $ctx.Response.Headers.Add('Access-Control-Allow-Origin','*')
      $ctx.Response.ContentLength64 = $bytes.Length
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else { $ctx.Response.StatusCode = 404 }
  } catch {} finally { $ctx.Response.Close() }
}
