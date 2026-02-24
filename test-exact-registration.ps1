$headers = @{
    "Content-Type" = "application/json"
    "Origin"       = "http://localhost:4200"
    "Referer"      = "http://localhost:4200/"
}

$body = @{
    firstName    = "Mohamed"
    lastName     = "Missaoui"
    email        = "mohamedhosni.missaoui@enicar.ucar.tn"
    password     = "yourpassword"
    studentId    = "PENDING"
    universityId = 1
    department   = "Génie Informatique"
    year         = "2ème Année"
} | ConvertTo-Json

Write-Host "Sending request with body:"
Write-Host $body

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8080/api/v1/auth/register" -Method POST -Headers $headers -Body $body -UseBasicParsing
    Write-Host "`nSUCCESS: $($response.StatusCode)"
    Write-Host $response.Content
}
catch {
    Write-Host "`nERROR: $($_.Exception.Response.StatusCode.value__)"
    Write-Host "Status Description: $($_.Exception.Response.StatusDescription)"
    $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
    $responseBody = $reader.ReadToEnd()
    Write-Host "Response Body: $responseBody"
}
