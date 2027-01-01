$secureToken = $null
$tokenPointer = [IntPtr]::Zero
$tokenPlain = $null
$importExitCode = $null

try {
  $secureToken = Read-Host 'Sanity Editor API token' -AsSecureString
  $tokenPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureToken)
  $tokenPlain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($tokenPointer)

  $env:SANITY_PROJECT_ID = '943vf2bn'
  $env:SANITY_DATASET = 'production'
  $env:SANITY_API_TOKEN = $tokenPlain
  $tokenPlain = $null

  & npm.cmd run sanity:import-properties
  $importExitCode = $LASTEXITCODE
}
finally {
  Remove-Item Env:SANITY_API_TOKEN -ErrorAction SilentlyContinue
  Remove-Item Env:SANITY_PROJECT_ID -ErrorAction SilentlyContinue
  Remove-Item Env:SANITY_DATASET -ErrorAction SilentlyContinue

  $tokenPlain = $null
  if ($tokenPointer -ne [IntPtr]::Zero) {
    [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($tokenPointer)
  }
  if ($null -ne $secureToken) {
    $secureToken.Dispose()
  }
}

if ($null -ne $importExitCode) {
  exit $importExitCode
}
