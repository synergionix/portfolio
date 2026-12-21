# Generates Synergionix brand raster assets (favicons, touch icon, logo mark, OG image).
# Run from the repository root with Windows PowerShell:
#   powershell -ExecutionPolicy Bypass -File scripts/generate-assets.ps1

Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$public = Join-Path $root 'public'
$inkHex = '#0B1726'
$inkColor = [System.Drawing.ColorTranslator]::FromHtml($inkHex)

function New-RoundedRectPath([single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  if ($r -le 0) {
    $path.AddRectangle((New-Object System.Drawing.RectangleF($x, $y, $w, $h)))
    return $path
  }
  $d = [single]($r * 2)
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc([single]($x + $w - $d), $y, $d, $d, 270, 90)
  $path.AddArc([single]($x + $w - $d), [single]($y + $h - $d), $d, $d, 0, 90)
  $path.AddArc($x, [single]($y + $h - $d), $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

# The mark is drawn in a 64x64 design space. Coordinates mirror public/favicon.svg.
$script:hexBase = @(
  @(16.0, 3.0), @(28.0, 3.0), @(34.0, 13.5), @(28.0, 24.0), @(16.0, 24.0), @(10.0, 13.5)
)
$script:hexShapes = @(
  @{ k = 2; hex = '#3B82F6'; alpha = 230 },
  @{ k = 1; hex = '#60A5FA'; alpha = 235 },
  @{ k = 0; hex = '#93C5FD'; alpha = 255 }
)

function Draw-Mark($graphics, [single]$originX, [single]$originY, [single]$boxSize) {
  $scale = $boxSize / 64.0
  foreach ($shape in $script:hexShapes) {
    $points = New-Object 'System.Drawing.PointF[]' 6
    for ($i = 0; $i -lt 6; $i++) {
      $bx = $script:hexBase[$i][0] + (11.0 * $shape.k)
      $by = $script:hexBase[$i][1]
      $dx = 4.94 + (0.82 * $bx)
      $dy = 20.93 + (0.82 * $by)
      $points[$i] = New-Object System.Drawing.PointF(
        [single]($originX + ($dx * $scale)),
        [single]($originY + ($dy * $scale))
      )
    }
    $baseColor = [System.Drawing.ColorTranslator]::FromHtml($shape.hex)
    $color = [System.Drawing.Color]::FromArgb($shape.alpha, $baseColor.R, $baseColor.G, $baseColor.B)
    $brush = New-Object System.Drawing.SolidBrush($color)
    $inkPen = New-Object System.Drawing.Pen($inkColor, [single](1.42 * $scale))
    $inkPen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
    $graphics.FillPolygon($brush, $points)
    $graphics.DrawPolygon($inkPen, $points)
    $inkPen.Dispose()
    $brush.Dispose()
  }
}

function Draw-RoundedBackground($graphics, [single]$x, [single]$y, [single]$w, [single]$h, [single]$r) {
  $path = New-RoundedRectPath $x $y $w $h $r
  $brush = New-Object System.Drawing.SolidBrush($inkColor)
  $graphics.FillPath($brush, $path)
  $brush.Dispose()
  $path.Dispose()
}

function New-Canvas([int]$width, [int]$height) {
  $bmp = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bmp)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.Clear([System.Drawing.Color]::Transparent)
  return @{ Bitmap = $bmp; Graphics = $graphics }
}

function Save-IconPng([int]$size, [string]$fileName, [double]$radiusRatio) {
  $canvas = New-Canvas $size $size
  $graphics = $canvas.Graphics
  $radius = [single]($size * $radiusRatio)
  Draw-RoundedBackground $graphics 0 0 $size $size $radius
  Draw-Mark $graphics 0 0 $size
  $path = Join-Path $public $fileName
  $canvas.Bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $graphics.Dispose()
  $canvas.Bitmap.Dispose()
  Write-Host "wrote $fileName"
}

# --- Icons -----------------------------------------------------------------
Save-IconPng 16 'favicon-16x16.png' (14.0 / 64.0)
Save-IconPng 32 'favicon-32x32.png' (14.0 / 64.0)
Save-IconPng 48 'favicon-48x48.png' (14.0 / 64.0)
Save-IconPng 96 'favicon-96x96.png' (14.0 / 64.0)
Save-IconPng 192 'favicon-192x192.png' (14.0 / 64.0)
Save-IconPng 512 'favicon-512x512.png' (14.0 / 64.0)
Save-IconPng 512 'maskable-512x512.png' 0.0
Save-IconPng 512 'logo-mark.png' (14.0 / 64.0)
Save-IconPng 180 'apple-touch-icon.png' 0.0

# --- favicon.ico (16, 32 and 48 px PNG-compressed entries) -------------------
$icoSizes = @(16, 32, 48)
$icoPayloads = @{}
foreach ($size in $icoSizes) {
  $canvas = New-Canvas $size $size
  Draw-RoundedBackground $canvas.Graphics 0 0 $size $size ([single]($size * 14.0 / 64.0))
  Draw-Mark $canvas.Graphics 0 0 $size
  $stream = New-Object System.IO.MemoryStream
  $canvas.Bitmap.Save($stream, [System.Drawing.Imaging.ImageFormat]::Png)
  $icoPayloads[$size] = $stream.ToArray()
  $stream.Dispose()
  $canvas.Graphics.Dispose()
  $canvas.Bitmap.Dispose()
}

$icoStream = New-Object System.IO.MemoryStream
$writer = New-Object System.IO.BinaryWriter($icoStream)
$writer.Write([UInt16]0)
$writer.Write([UInt16]1)
$writer.Write([UInt16]$icoSizes.Count)
$offset = 6 + (16 * $icoSizes.Count)
foreach ($size in $icoSizes) {
  $bytes = $icoPayloads[$size]
  $writer.Write([byte]$size)
  $writer.Write([byte]$size)
  $writer.Write([byte]0)
  $writer.Write([byte]0)
  $writer.Write([UInt16]1)
  $writer.Write([UInt16]32)
  $writer.Write([UInt32]$bytes.Length)
  $writer.Write([UInt32]$offset)
  $offset += $bytes.Length
}
foreach ($size in $icoSizes) {
  $writer.Write([byte[]]$icoPayloads[$size])
}
$writer.Flush()
[System.IO.File]::WriteAllBytes((Join-Path $public 'favicon.ico'), $icoStream.ToArray())
$writer.Dispose()
$icoStream.Dispose()
Write-Host 'wrote favicon.ico'

# --- Open Graph image (1200 x 630) ------------------------------------------
$og = New-Canvas 1200 630
$g = $og.Graphics

# Background
$g.Clear($inkColor)

# Blueprint grid (major 88px, minor 22px)
$majorPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(20, 255, 255, 255), 1)
$minorPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(9, 255, 255, 255), 1)
for ($x = 0; $x -le 1200; $x += 22) {
  if ($x % 88 -eq 0) { $g.DrawLine($majorPen, $x, 0, $x, 630) } else { $g.DrawLine($minorPen, $x, 0, $x, 630) }
}
for ($y = 0; $y -le 630; $y += 22) {
  if ($y % 88 -eq 0) { $g.DrawLine($majorPen, 0, $y, 1200, $y) } else { $g.DrawLine($minorPen, 0, $y, 1200, $y) }
}
$majorPen.Dispose()
$minorPen.Dispose()

# Soft edge panel for contrast
$panelBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(120, 11, 23, 38))
$g.FillRectangle($panelBrush, 0, 0, 1200, 630)
$panelBrush.Dispose()

$whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
$softBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(190, 241, 239, 233))
$blueBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#93C5FD'))
$blueMidBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml('#60A5FA'))
$dimBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(135, 241, 239, 233))
$format = [System.Drawing.StringFormat]::GenericTypographic.Clone()
$format.FormatFlags = $format.FormatFlags -bor [System.Drawing.StringFormatFlags]::MeasureTrailingSpaces

# Brand lockup
Draw-Mark $g 68 48 68
$brandFont = New-Object System.Drawing.Font('Segoe UI', 34, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$tagFont = New-Object System.Drawing.Font('Segoe UI', 11, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('Synergionix', $brandFont, $whiteBrush, 150, 50, $format)
$g.DrawString('T E C H N O L O G I E S', $tagFont, $blueBrush, 152, 94, $format)

$kickerFont = New-Object System.Drawing.Font('Segoe UI', 13, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$kicker = 'ENTERPRISE TECHNOLOGY CONSULTING'
$kickerWidth = $g.MeasureString($kicker, $kickerFont, 1000, $format).Width
$g.DrawString($kicker, $kickerFont, $blueBrush, [single](1132 - $kickerWidth), 74, $format)

# Headline
$headlineFont = New-Object System.Drawing.Font('Segoe UI', 64, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$displayFont = New-Object System.Drawing.Font('Georgia', 78, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
$line1 = 'Technology transformation,'
$line2 = 'built around your business.'
$l1Width = $g.MeasureString($line1, $headlineFont, 2000, $format).Width
$l2Width = $g.MeasureString($line2, $displayFont, 2000, $format).Width
if ($l1Width -gt 1064) { $headlineFont.Dispose(); $headlineFont = New-Object System.Drawing.Font('Segoe UI', [single](64 * 1064 / $l1Width), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel) }
if ($l2Width -gt 1064) { $displayFont.Dispose(); $displayFont = New-Object System.Drawing.Font('Georgia', [single](78 * 1064 / $l2Width), [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel) }
$g.DrawString($line1, $headlineFont, $whiteBrush, 68, 196, $format)
$g.DrawString($line2, $displayFont, $blueBrush, 64, 268, $format)

# Subline
$subFont = New-Object System.Drawing.Font('Segoe UI', 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('SAP S/4HANA   |   Google Cloud   |   Applied AI   |   ISO 42001 & ISO 27001', $subFont, $softBrush, 70, 404, $format)

# Divider
$dividerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(46, 255, 255, 255), 1)
$g.DrawLine($dividerPen, 68, 478, 1132, 478)
$dividerPen.Dispose()

# Capability strip
$capLabelFont = New-Object System.Drawing.Font('Segoe UI', 12, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$capTextFont = New-Object System.Drawing.Font('Segoe UI', 18, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$capabilities = @(
  @{ n = '01'; label = 'SAP TRANSFORMATION'; text = 'ECC to S/4HANA' },
  @{ n = '02'; label = 'CLOUD MIGRATION'; text = 'Google Cloud' },
  @{ n = '03'; label = 'APPLIED AI'; text = 'Agentic systems' },
  @{ n = '04'; label = 'ASSURANCE'; text = 'AIMS & ISMS' }
)
$colWidth = 266
for ($i = 0; $i -lt $capabilities.Count; $i++) {
  $cap = $capabilities[$i]
  $cx = 70 + ($i * $colWidth)
  $g.DrawString($cap.n, $capLabelFont, $blueBrush, $cx, 504, $format)
  $g.DrawString($cap.label, $capLabelFont, $dimBrush, ($cx + 30), 504, $format)
  $g.DrawString($cap.text, $capTextFont, $whiteBrush, $cx, 528, $format)
}

# Footer line
$footFont = New-Object System.Drawing.Font('Segoe UI', 14, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('synergionix.com', $footFont, $dimBrush, 70, 584, $format)
$footRight = 'Bengaluru, India   |   info@synergionix.com'
$footWidth = $g.MeasureString($footRight, $footFont, 800, $format).Width
$g.DrawString($footRight, $footFont, $dimBrush, [single](1132 - $footWidth), 584, $format)

$og.Bitmap.Save((Join-Path $public 'og-image.png'), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$og.Bitmap.Dispose()
Write-Host 'wrote og-image.png'

Write-Host 'Brand assets generated in public/.'
