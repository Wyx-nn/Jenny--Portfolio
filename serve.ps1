param(
  [int]$Port = 4173,
  [string]$Root = $PSScriptRoot
)

$resolvedRoot = [System.IO.Path]::GetFullPath($Root)
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$prefix = "http://localhost:$Port/"

$mimeTypes = @{
  ".css" = "text/css; charset=utf-8"
  ".gif" = "image/gif"
  ".html" = "text/html; charset=utf-8"
  ".ico" = "image/x-icon"
  ".jpg" = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".js" = "text/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".md" = "text/plain; charset=utf-8"
  ".mp4" = "video/mp4"
  ".png" = "image/png"
  ".svg" = "image/svg+xml"
  ".ttf" = "font/ttf"
  ".txt" = "text/plain; charset=utf-8"
  ".webp" = "image/webp"
  ".woff" = "font/woff"
  ".woff2" = "font/woff2"
}

function Send-StringResponse {
  param(
    [System.IO.Stream]$Stream,
    [int]$StatusCode,
    [string]$Content
  )

  $statusText = switch ($StatusCode) {
    200 { "OK" }
    403 { "Forbidden" }
    404 { "Not Found" }
    default { "OK" }
  }
  $buffer = [System.Text.Encoding]::UTF8.GetBytes($Content)
  $writer = New-Object System.IO.StreamWriter($Stream, [System.Text.Encoding]::ASCII, 1024, $true)
  $writer.NewLine = "`r`n"
  $writer.WriteLine("HTTP/1.1 $StatusCode $statusText")
  $writer.WriteLine("Content-Type: text/plain; charset=utf-8")
  $writer.WriteLine("Content-Length: $($buffer.Length)")
  $writer.WriteLine("Connection: close")
  $writer.WriteLine("")
  try {
    $writer.Flush()
    $Stream.Write($buffer, 0, $buffer.Length)
  }
  catch [System.IO.IOException] {
  }
  catch [System.ObjectDisposedException] {
  }
}

try {
  $listener.Start()
}
catch {
  Write-Error "Could not start local server on port $Port. If another instance is already running, stop it or choose a different port."
  return
}

Write-Host "Serving $resolvedRoot at $prefix"
Write-Host "Press Ctrl+C to stop."

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    $stream = $client.GetStream()
    $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)

    try {
      $requestLine = $reader.ReadLine()

      while (($headerLine = $reader.ReadLine()) -ne $null -and $headerLine -ne "") {
      }

      if ([string]::IsNullOrWhiteSpace($requestLine)) {
        Send-StringResponse -Stream $stream -StatusCode 404 -Content "Not Found"
        continue
      }

      $parts = $requestLine.Split(" ")
      if ($parts.Length -lt 2) {
        Send-StringResponse -Stream $stream -StatusCode 404 -Content "Not Found"
        continue
      }

      $requestPath = $parts[1]
      if ($requestPath.Contains("?")) {
        $requestPath = $requestPath.Split("?")[0]
      }

      $requestPath = [System.Uri]::UnescapeDataString($requestPath.TrimStart("/"))

      if ([string]::IsNullOrWhiteSpace($requestPath)) {
        $requestPath = "index.html"
      }

      $candidatePath = Join-Path $resolvedRoot $requestPath

      if (Test-Path -LiteralPath $candidatePath -PathType Container) {
        $candidatePath = Join-Path $candidatePath "index.html"
      }

      $resolvedCandidate = [System.IO.Path]::GetFullPath($candidatePath)

      if (
        -not $resolvedCandidate.StartsWith(
          $resolvedRoot,
          [System.StringComparison]::OrdinalIgnoreCase
        )
      ) {
        Send-StringResponse -Stream $stream -StatusCode 403 -Content "Forbidden"
        continue
      }

      if (-not (Test-Path -LiteralPath $resolvedCandidate -PathType Leaf)) {
        Send-StringResponse -Stream $stream -StatusCode 404 -Content "Not Found"
        continue
      }

      $extension = [System.IO.Path]::GetExtension($resolvedCandidate).ToLowerInvariant()
      $contentType = $mimeTypes[$extension]

      if (-not $contentType) {
        $contentType = "application/octet-stream"
      }

      $bytes = [System.IO.File]::ReadAllBytes($resolvedCandidate)
      $writer = New-Object System.IO.StreamWriter($stream, [System.Text.Encoding]::ASCII, 1024, $true)
      $writer.NewLine = "`r`n"
      $writer.WriteLine("HTTP/1.1 200 OK")
      $writer.WriteLine("Content-Type: $contentType")
      $writer.WriteLine("Content-Length: $($bytes.Length)")
      $writer.WriteLine("Connection: close")
      $writer.WriteLine("")
      try {
        $writer.Flush()
        $stream.Write($bytes, 0, $bytes.Length)
      }
      catch [System.IO.IOException] {
      }
      catch [System.ObjectDisposedException] {
      }
    }
    finally {
      $reader.Dispose()
      $stream.Dispose()
      $client.Dispose()
    }
  }
}
finally {
  try {
    $listener.Stop()
  }
  catch {
  }
}
