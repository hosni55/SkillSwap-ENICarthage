$headers = @{
    "Content-Type" = "application/json"
}

$body = @{
    firstName = "Test"
    lastName = "User"
    email = "test.unique.user@enicar.ucar.tn"
    password = "password123"
    studentId = "TEST999"
    universityId = 1
    department = "IT"
    year = "1"
} | ConvertTo-Json

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/api/v1/auth/register" -Method POST -Headers $headers -Body $body -UseBasicParsing
    Write-Host "SUCCESS: $($response.StatusCode)"
    Write-Host $response.Content
} catch {
    Write-Host "ERROR: $($_.Exception.Response.StatusCode.value__)"
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $responseBody = $reader.ReadToEnd()
    Write-Host "Response: $responseBody"
}
