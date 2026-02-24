
$loginUrl = "http://localhost:8080/api/v1/auth/authenticate"
$loginBody = @{
    email    = "admin@skillswap.com"
    password = "admin123"
} | ConvertTo-Json

try {
    Write-Host "Testing Login..."
    $response = Invoke-RestMethod -Uri $loginUrl -Method Post -Body $loginBody -ContentType "application/json"
    Write-Host "Login Successful!"
    Write-Host "Token: $($response.accessToken.Substring(0, 10))..."
    Write-Host "User ID: $($response.userId)"
    Write-Host "Credits: $($response.credits)"
    Write-Host "Average Rating: $($response.averageRating)"

    $token = $response.accessToken
    $meUrl = "http://localhost:8080/api/v1/users/me"
    $headers = @{
        "Authorization" = "Bearer $token"
    }

    Write-Host "`nTesting /me endpoint..."
    $meResponse = Invoke-RestMethod -Uri $meUrl -Method Get -Headers $headers
    Write-Host "Profile retrieval successful!"
    Write-Host "Full Name: $($meResponse.fullName)"
    Write-Host "Department: $($meResponse.department)"
    Write-Host "Bio: $($meResponse.bio)"
    Write-Host "Credits from /me: $($meResponse.credits)"

}
catch {
    Write-Error "Test failed: $_"
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $errorBody = $reader.ReadToEnd()
        Write-Host "Error Body: $errorBody"
    }
}
