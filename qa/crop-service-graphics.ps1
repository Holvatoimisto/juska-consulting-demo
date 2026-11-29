Add-Type -AssemblyName System.Drawing

$files = Get-ChildItem -Path "public/assets/service-*.png"
foreach ($file in $files) {
    $source = New-Object System.Drawing.Bitmap($file.FullName)
    $minX = $source.Width
    $minY = $source.Height
    $maxX = -1
    $maxY = -1

    for ($y = 0; $y -lt $source.Height; $y++) {
        for ($x = 0; $x -lt $source.Width; $x++) {
            if ($source.GetPixel($x, $y).A -gt 0) {
                if ($x -lt $minX) { $minX = $x }
                if ($x -gt $maxX) { $maxX = $x }
                if ($y -lt $minY) { $minY = $y }
                if ($y -gt $maxY) { $maxY = $y }
            }
        }
    }

    $margin = 2
    $cropX = [Math]::Max(0, $minX - $margin)
    $cropY = [Math]::Max(0, $minY - $margin)
    $cropRight = [Math]::Min($source.Width, $maxX + $margin + 1)
    $cropBottom = [Math]::Min($source.Height, $maxY + $margin + 1)
    $width = $cropRight - $cropX
    $height = $cropBottom - $cropY
    $cropped = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $graphics = [System.Drawing.Graphics]::FromImage($cropped)
    $graphics.DrawImage($source, (New-Object System.Drawing.Rectangle(0, 0, $width, $height)), (New-Object System.Drawing.Rectangle($cropX, $cropY, $width, $height)), [System.Drawing.GraphicsUnit]::Pixel)
    $tempPath = $file.FullName + ".crop.png"
    $cropped.Save($tempPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $graphics.Dispose()
    $cropped.Dispose()
    $source.Dispose()
    Move-Item -Force $tempPath $file.FullName
    Write-Output "$($file.Name): crop=($cropX,$cropY) size=${width}x${height}"
}
