$http = New-Object System.Net.HttpListener
$http.Prefixes.Add("http://localhost:8080/")
$http.Start()

Write-Host "Server started at http://localhost:8080"
Write-Host "Press Ctrl+C to stop"

while ($http.IsListening) {
    $context = $http.GetContext()
    $request = $context.Request
    $response = $context.Response
    
    $url = $request.Url.LocalPath
    $filePath = Join-Path $PWD ($url -replace '^/', '')
    
    if ($url -eq '/') {
        $filePath = Join-Path $PWD 'index.html'
    }
    
    if (Test-Path $filePath) {
        $content = [System.IO.File]::ReadAllBytes($filePath)
        $response.ContentType = 'text/html'
        
        if ($filePath -match '\.js$') {
            $response.ContentType = 'application/javascript'
        }
        if ($filePath -match '\.css$') {
            $response.ContentType = 'text/css'
        }
        
        $response.ContentLength64 = $content.Length
        $response.OutputStream.Write($content, 0, $content.Length)
    } else {
        $response.StatusCode = 404
    }
    
    $response.Close()
}

$http.Stop()
