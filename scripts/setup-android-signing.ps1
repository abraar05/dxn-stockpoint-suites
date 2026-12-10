<#
.SYNOPSIS
  Creates the owner, customer and suite Android release keystores and the
  gitignored .tooling/*.env files that the build scripts consume.

.DESCRIPTION
  Generates one PKCS#12 keystore per app under
  android/DXNStockpoint/.tooling with a fresh random password. Existing
  keystores are kept unless -Force is supplied. Nothing secret is printed or
  committed.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/setup-android-signing.ps1

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File scripts/setup-android-signing.ps1 -SetGitHubSecrets
#>
param(
    [switch]$Force,
    [switch]$SetGitHubSecrets,
    [string]$Repo = 'abraar05/dxn-stockpoint-suites'
)

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$proj = Join-Path $root 'android\DXNStockpoint'
$tool = Join-Path $proj '.tooling'
New-Item -ItemType Directory -Force -Path $tool | Out-Null

$keytoolCmd = Get-Command keytool.exe -ErrorAction SilentlyContinue
$keytool = if ($keytoolCmd) { $keytoolCmd.Source } elseif ($env:JAVA_HOME) { Join-Path $env:JAVA_HOME 'bin\keytool.exe' } else { '' }
if (-not $keytool -or -not (Test-Path $keytool)) {
    throw 'keytool not found. Install JDK 17 and make sure JAVA_HOME points at it.'
}

function New-Password {
    $bytes = New-Object byte[] 24
    [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
    return ([Convert]::ToBase64String($bytes) -replace '[^A-Za-z0-9]', '').Substring(0, 32)
}

$apps = @(
    @{
        Key = 'owner'; File = 'owner-release.p12'; Alias = 'dxn'; Env = 'keystore.env'
        Store = 'DXN_KEYSTORE'; Pass = 'DXN_KEYSTORE_PASSWORD'
        KeyAlias = 'DXN_KEY_ALIAS'; KeyPass = 'DXN_KEY_PASSWORD'
        SecretBase64 = 'ANDROID_KEYSTORE_BASE64'; SecretPass = 'ANDROID_KEYSTORE_PASSWORD'
        SecretAlias = 'ANDROID_KEY_ALIAS'; SecretKeyPass = 'ANDROID_KEY_PASSWORD'
    },
    @{
        Key = 'client'; File = 'client-release.p12'; Alias = 'dxn-client'; Env = 'client-keystore.env'
        Store = 'DXN_CLIENT_KEYSTORE'; Pass = 'DXN_CLIENT_KEYSTORE_PASSWORD'
        KeyAlias = 'DXN_CLIENT_KEY_ALIAS'; KeyPass = 'DXN_CLIENT_KEY_PASSWORD'
        SecretBase64 = 'ANDROID_CLIENT_KEYSTORE_BASE64'; SecretPass = 'ANDROID_CLIENT_KEYSTORE_PASSWORD'
        SecretAlias = 'ANDROID_CLIENT_KEY_ALIAS'; SecretKeyPass = 'ANDROID_CLIENT_KEY_PASSWORD'
    },
    @{
        Key = 'suite'; File = 'suite-release.p12'; Alias = 'dxn-suite'; Env = 'suite-keystore.env'
        Store = 'DXN_SUITE_KEYSTORE'; Pass = 'DXN_SUITE_KEYSTORE_PASSWORD'
        KeyAlias = 'DXN_SUITE_KEY_ALIAS'; KeyPass = 'DXN_SUITE_KEY_PASSWORD'
        SecretBase64 = 'ANDROID_SUITE_KEYSTORE_BASE64'; SecretPass = 'ANDROID_SUITE_KEYSTORE_PASSWORD'
        SecretAlias = 'ANDROID_SUITE_KEY_ALIAS'; SecretKeyPass = 'ANDROID_SUITE_KEY_PASSWORD'
    }
)

$dname = 'CN=DXN Stockpoint, OU=Mobile, O=Mohammadpur Stock Point, L=Dhaka, C=BD'
$loaded = @{}

foreach ($app in $apps) {
    $keystore = Join-Path $tool $app.File
    $envFile = Join-Path $tool $app.Env
    if ((Test-Path $keystore) -and (Test-Path $envFile) -and -not $Force) {
        Write-Host ("  keep   {0}: {1}" -f $app.Key, $keystore)
    } else {
        $password = New-Password
        if (Test-Path $keystore) { Remove-Item $keystore -Force }
        & $keytool -genkeypair -v -storetype PKCS12 -keystore $keystore -alias $app.Alias `
            -keyalg RSA -keysize 4096 -validity 10000 -storepass $password -keypass $password -dname $dname | Out-Null
        if ($LASTEXITCODE -ne 0) { throw "keytool failed for the $($app.Key) keystore" }
        @(
            "# $($app.Key) signing credentials - generated $(Get-Date -Format o)",
            "# Keep this file and the keystore private. Both are gitignored.",
            "$($app.Store)=$keystore",
            "$($app.Pass)=$password",
            "$($app.KeyAlias)=$($app.Alias)",
            "$($app.KeyPass)=$password"
        ) | Set-Content -Path $envFile -Encoding ASCII
        Write-Host ("  create {0}: {1}" -f $app.Key, $keystore)
    }

    $map = @{}
    Get-Content $envFile | ForEach-Object { if ($_ -match '^([^=]+)=(.*)$') { $map[$matches[1]] = $matches[2] } }
    $loaded[$app.Key] = $map
}

if ($SetGitHubSecrets) {
    if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
        throw 'gh CLI not found; install it or omit -SetGitHubSecrets.'
    }
    foreach ($app in $apps) {
        $map = $loaded[$app.Key]
        $base64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($map[$app.Store]))
        gh secret set $app.SecretBase64 --repo $Repo --body $base64 | Out-Null
        gh secret set $app.SecretPass --repo $Repo --body $map[$app.Pass] | Out-Null
        gh secret set $app.SecretAlias --repo $Repo --body $map[$app.KeyAlias] | Out-Null
        gh secret set $app.SecretKeyPass --repo $Repo --body $map[$app.KeyPass] | Out-Null
        Write-Host ("  github {0} secrets set on {1}" -f $app.Key, $Repo)
    }
}

Write-Host ''
Write-Host "Signing material: $tool"
Write-Host 'Back up this folder somewhere safe; losing it forces a new signing identity.'
Write-Host 'Then build with: android/DXNStockpoint/scripts/build-apps.ps1 -Variant release -Aab'
