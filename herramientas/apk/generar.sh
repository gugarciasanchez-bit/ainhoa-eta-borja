#!/usr/bin/env bash
# Crea la APK en salida/. Uso: ./generar.sh            (firmada con la clave de la boda)
#                              ./generar.sh --pruebas  (clave de usar y tirar; permite depurar)
# En Ubuntu: apt-get install aapt apksigner zipalign dalvik-exchange libandroid-23-java openjdk-21-jdk-headless imagemagick
set -euo pipefail
cd "$(dirname "$0")"
# Hay que subir los dos en cada APK nueva: Android no instala una versión igual o anterior encima.
codigo=1
version=1.0
android=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
public=../../public
rm -rf obra && mkdir -p obra/res obra/clases obra/stubs salida
cp -r res/. obra/res/

# Iconos, a partir de los de la web.
for d in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do
  n=${d%:*}; t=${d#*:}; c=$((t * 108 / 48)); l=$((t * 62 / 48))
  mkdir -p "obra/res/mipmap-$n"
  convert $public/ab-512.png -resize "${t}x${t}" "obra/res/mipmap-$n/icono.png"
  convert $public/logo-ab.png -trim +repage -resize "${l}x${l}" -background none -gravity center -extent "${c}x${c}" "obra/res/mipmap-$n/icono_logo.png"
done

depurar=(); salida=salida/ainhoa-y-borja.apk
if [[ ${1:-} == --pruebas ]]; then
  depurar=(--debug-mode); salida=salida/pruebas.apk
  CLAVE=obra/pruebas.p12; export CLAVE_PASS=pruebas
  keytool -genkeypair -keystore $CLAVE -storetype PKCS12 -storepass pruebas -alias boda -keyalg RSA -keysize 2048 -validity 30 -dname "CN=Pruebas"
fi
: "${CLAVE:?ruta del archivo de la clave de firma}" "${CLAVE_PASS:?contraseña de la clave de firma}"

aapt package -f "${depurar[@]}" -M AndroidManifest.xml -S obra/res -I "$android" \
  --min-sdk-version 23 --target-sdk-version 34 --version-code $codigo --version-name $version -F obra/base.apk
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$android" -d obra/stubs stubs/android/webkit/*.java
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath "$android" -cp obra/stubs -d obra/clases src/es/ainhoaetaborja/app/*.java
dalvik-exchange --dex --min-sdk-version=23 --output=obra/classes.dex obra/clases
(cd obra && aapt add base.apk classes.dex >/dev/null)
zipalign -f -p 4 obra/base.apk obra/alineada.apk
apksigner sign --ks "$CLAVE" --ks-key-alias boda --ks-pass env:CLAVE_PASS --out "$salida" obra/alineada.apk
rm -f "$salida.idsig"
apksigner verify --verbose "$salida" | head -5
echo "$salida"
