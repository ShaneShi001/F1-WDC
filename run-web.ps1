param(
  [int]$Port = 8080
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Prefix = "http://localhost:$Port/"
$Listener = [System.Net.HttpListener]::new()
$Listener.Prefixes.Add($Prefix)

function Get-ContentType($Path) {
  switch ([System.IO.Path]::GetExtension($Path).ToLowerInvariant()) {
    ".html" { "text/html; charset=utf-8"; break }
    ".css" { "text/css; charset=utf-8"; break }
    ".js" { "application/javascript; charset=utf-8"; break }
    default { "application/octet-stream" }
  }
}

try {
  $Listener.Start()
  Write-Host "F1 web is running at $Prefix"
  Write-Host "Press Ctrl+C to stop."
  Start-Process $Prefix

  while ($Listener.IsListening) {
    $Context = $Listener.GetContext()
    $RequestPath = [System.Uri]::UnescapeDataString($Context.Request.Url.AbsolutePath)
    if ($RequestPath -eq "/") {
      $RequestPath = "/index.html"
    }

    $RelativePath = $RequestPath.TrimStart("/") -replace "/", [System.IO.Path]::DirectorySeparatorChar
    $FullPath = [System.IO.Path]::GetFullPath([System.IO.Path]::Combine($Root, $RelativePath))
    $RootPath = [System.IO.Path]::GetFullPath($Root)

    if (-not $FullPath.StartsWith($RootPath) -or -not (Test-Path -LiteralPath $FullPath -PathType Leaf)) {
      $Context.Response.StatusCode = 404
      $Bytes = [System.Text.Encoding]::UTF8.GetBytes("Not found")
    } else {
      $Context.Response.StatusCode = 200
      $Context.Response.ContentType = Get-ContentType $FullPath
      $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
    }

    $Context.Response.ContentLength64 = $Bytes.Length
    $Context.Response.OutputStream.Write($Bytes, 0, $Bytes.Length)
    $Context.Response.OutputStream.Close()
  }
} finally {
  if ($Listener.IsListening) {
    $Listener.Stop()
  }
  $Listener.Close()
}
