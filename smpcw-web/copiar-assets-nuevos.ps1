# Organizar y copiar nuevos assets Zebra al proyecto smpc-web
# Ejecutar desde: C:\Proyectos\WEB-SMPC\smpc-web

$downloads = "$env:USERPROFILE\Downloads\Assets (9)"
$img = "public\IMG"

# ─────────────────────────────────────────
# 1. Crear carpetas nuevas en el proyecto
# ─────────────────────────────────────────
New-Item -ItemType Directory -Force -Path "$img\01_RFID\FXR90"
New-Item -ItemType Directory -Force -Path "$img\01_RFID\RFD90"
New-Item -ItemType Directory -Force -Path "$img\03_Printers\ZQ620Plus"
New-Item -ItemType Directory -Force -Path "$img\03_Printers\ZT230"
New-Item -ItemType Directory -Force -Path "$img\05_Scanners\DS3600XR"

# ─────────────────────────────────────────
# 2. FXR90 — lectores fijos RFID
# ─────────────────────────────────────────
Copy-Item "$downloads\Front Left of FXR90 RFID Reader with Integrated Antenna\*"   "$img\01_RFID\FXR90\" -Recurse
Copy-Item "$downloads\Front Left of FXR90 RFID Reader with Integrated Antenna[1]\*" "$img\01_RFID\FXR90\" -Recurse
Copy-Item "$downloads\Front of FXR90 RFID Reader with Integrated Antenna\*"         "$img\01_RFID\FXR90\" -Recurse
Copy-Item "$downloads\Front of FXR90 RFID Reader with Integrated Antenna[1]\*"      "$img\01_RFID\FXR90\" -Recurse
Copy-Item "$downloads\Back Left of FXR90 RFID Reader with Integrated Antenna\*"     "$img\01_RFID\FXR90\" -Recurse

# ─────────────────────────────────────────
# 3. RFD90 — lector RFID de mano
# ─────────────────────────────────────────
Copy-Item "$downloads\rfd90-long-range-tc26-manufacturing-plant-floor-part-rfid-8688x5792-pix-300-dpi\*"              "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-long-range-tc7x-multi-cradle-9030-photography-product-front-facing-no-shadow-3650x3176-pix-72-dpi\*" "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-standard-tc5x-single-cradle-9030-photography-product-front-facing-with-shadow-3656x3656-pix-72-dpi\*" "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-standard-tc7x-photography-product-front-left-side-3656x3656-pix-72-dpi\*"                "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-standard-tc7x-photography-product-front-left-side-3656x3656-pix-72-dpi[1]\*"             "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-standard-tc7x-photography-product-front-right-down-facing-3656x3656-pix-72-dpi\*"        "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-standard-tc7x-photography-product-left-front-no-shadow-1909x2647-pix-72-dpi\*"           "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-standard-tc7x-photography-product-right-front-3656x3656-pix-72-dpi\*"                    "$img\01_RFID\RFD90\" -Recurse
Copy-Item "$downloads\rfd90-video-product-overview-en-us.mp4\*"                                                       "$img\01_RFID\RFD90\" -Recurse

# ─────────────────────────────────────────
# 4. DS3600-XR — scanner ultra-rugoso
# ─────────────────────────────────────────
Copy-Item "$downloads\Back left of DS3678-XR Barcode Scanner\*"       "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Back right of DS3678-XR Barcode Scanner\*"      "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Front Left of DS3608-XR Barcode Scanner\*"      "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Front Left of DS3608-XR Barcode Scanner\*"      "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Front left of DS3678-XR Barcode Scanner\*"      "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Front left of DS3678-XR Barcode Scanner[1]\*"   "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Front Right of DS3608-XR Barcode Scanner\*"     "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\Front right of DS3678-XR Barcode Scanner\*"     "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\DS3600-XR Photography Group View\*"              "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\DS3600-XR Overview Video\*"                      "$img\05_Scanners\DS3600XR\" -Recurse
Copy-Item "$downloads\military-photography-application-ds3600-navy-aircraft-carrier-inventory-7500x5000-pix-300-dpi\*" "$img\05_Scanners\DS3600XR\" -Recurse

# ─────────────────────────────────────────
# 5. ZQ620 Plus — impresora móvil
# ─────────────────────────────────────────
Copy-Item "$downloads\zq620-plus-photography-product-headon-media.png\*"  "$img\03_Printers\ZQ620Plus\" -Recurse
Copy-Item "$downloads\zq620-plus-photography-product-left-media.png\*"    "$img\03_Printers\ZQ620Plus\" -Recurse
Copy-Item "$downloads\zq620-plus-photography-product-left.png\*"          "$img\03_Printers\ZQ620Plus\" -Recurse
Copy-Item "$downloads\zq620-plus-photography-product-right-media.png\*"   "$img\03_Printers\ZQ620Plus\" -Recurse
Copy-Item "$downloads\zq620-plus-photography-product-right.png\*"         "$img\03_Printers\ZQ620Plus\" -Recurse

# ─────────────────────────────────────────
# 6. ZT230 — impresora industrial
# ─────────────────────────────────────────
Copy-Item "$downloads\zt230-left-full-width.jpg\*"  "$img\03_Printers\ZT230\" -Recurse
Copy-Item "$downloads\zt230-right-full-width.jpg\*" "$img\03_Printers\ZT230\" -Recurse

# ─────────────────────────────────────────
# 7. Verificar resultado
# ─────────────────────────────────────────
Write-Host "`n=== FXR90 ===" -ForegroundColor Cyan
dir "$img\01_RFID\FXR90"

Write-Host "`n=== RFD90 ===" -ForegroundColor Cyan
dir "$img\01_RFID\RFD90"

Write-Host "`n=== DS3600XR ===" -ForegroundColor Cyan
dir "$img\05_Scanners\DS3600XR"

Write-Host "`n=== ZQ620Plus ===" -ForegroundColor Cyan
dir "$img\03_Printers\ZQ620Plus"

Write-Host "`n=== ZT230 ===" -ForegroundColor Cyan
dir "$img\03_Printers\ZT230"
