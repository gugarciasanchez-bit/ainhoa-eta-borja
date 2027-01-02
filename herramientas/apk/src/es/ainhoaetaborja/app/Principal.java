package es.ainhoaetaborja.app;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.CalendarContract;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebMessage;
import android.webkit.WebMessagePort;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.OutputStream;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

/**
 * La web de la boda a pantalla completa, sin depender de Chrome ni del navegador del móvil.
 * Lo que una página no puede hacer sola aquí dentro (guardar y compartir fotos, añadir la boda al
 * calendario) lo pide public/app-android.js por un canal privado: ver conectar() y atender().
 */
public class Principal extends Activity {
  private static final String SITIO = "www.ainhoaetaborja.es";
  private static final String INICIO = "https://" + SITIO + "/";
  private static final int PEDIR_CAMARA = 1;
  private static final int PEDIR_GUARDAR = 2;
  private static final int ELEGIR_FOTOS = 3;

  private final Handler principal = new Handler(Looper.getMainLooper());
  private WebView web;
  private WebMessagePort puerto;
  private PermissionRequest camara;
  private ValueCallback<Uri[]> fotos;
  private JSONObject pendiente;
  private String fallida;

  @Override
  protected void onCreate(Bundle estado) {
    super.onCreate(estado);
    crearWeb();
    if (estado == null || web.restoreState(estado) == null) web.loadUrl(INICIO);
  }

  private void crearWeb() {
    if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
    web = new WebView(this);
    web.setBackgroundColor(0xFFF9F7F1);
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    // El modo oscuro forzado de algunos móviles estropea los colores. Solo existe desde Android 10.
    try {
      View.class.getMethod("setForceDarkAllowed", boolean.class).invoke(web, false);
    } catch (Exception sinModoOscuro) {
      // Android anterior al 10: no hace falta.
    }
    WebSettings ajustes = web.getSettings();
    ajustes.setJavaScriptEnabled(true);
    ajustes.setDomStorageEnabled(true);
    ajustes.setAllowFileAccess(false);
    ajustes.setAllowContentAccess(false);
    // public/entry.js reconoce la app por este nombre.
    ajustes.setUserAgentString(ajustes.getUserAgentString() + " AinhoaBorjaApp/1");
    web.setWebViewClient(new Navegacion());
    web.setWebChromeClient(new Permisos());
    setContentView(web, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
  }

  private static boolean esNuestra(Uri direccion) {
    return "https".equals(direccion.getScheme()) && SITIO.equals(direccion.getHost());
  }

  private void avisar(String texto) {
    Toast.makeText(this, texto, Toast.LENGTH_LONG).show();
  }

  /* Navegación */

  private class Navegacion extends WebViewClient {
    // Desde Android 7. No lleva @Override porque se compila con las clases de Android 6.
    public boolean shouldOverrideUrlLoading(WebView vista, WebResourceRequest peticion) {
      return fuera(peticion.getUrl(), peticion.isForMainFrame());
    }

    // Android 6 solo llama a esta.
    @Override
    public boolean shouldOverrideUrlLoading(WebView vista, String direccion) {
      return Build.VERSION.SDK_INT < 24 && fuera(Uri.parse(direccion), true);
    }

    // Teléfono, correo, WhatsApp, mapas y demás webs se abren en su aplicación.
    private boolean fuera(Uri direccion, boolean pagina) {
      if (!pagina || esNuestra(direccion)) return false;
      String tipo = direccion.getScheme();
      if (tipo == null || !tipo.matches("https?|mailto|tel|geo|whatsapp")) return true;
      try {
        startActivity(new Intent("tel".equals(tipo) ? Intent.ACTION_DIAL : "mailto".equals(tipo) ? Intent.ACTION_SENDTO : Intent.ACTION_VIEW, direccion));
      } catch (Exception sinAplicacion) {
        avisar("No hay ninguna aplicación para abrirlo.");
      }
      return true;
    }

    // También avisa cuando la web cambia de página sin recargar.
    @Override
    public void doUpdateVisitedHistory(WebView vista, String direccion, boolean recarga) {
      String ruta = Uri.parse(direccion).getPath();
      boolean carrera = ruta != null && ruta.matches("/carrera/?");
      setRequestedOrientation(carrera ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
    }

    @Override
    public void onPageFinished(WebView vista, String direccion) {
      if (direccion != null && esNuestra(Uri.parse(direccion)) && fallida == null) conectar();
    }

    @Override
    public void onReceivedError(WebView vista, WebResourceRequest peticion, WebResourceError error) {
      if (!peticion.isForMainFrame()) return;
      fallida = peticion.getUrl().toString();
      sinConexion();
    }

    // Si el móvil se queda sin memoria y cierra la página, se vuelve a abrir en vez de cerrarse la app.
    public boolean onRenderProcessGone(WebView vista, RenderProcessGoneDetail detalle) {
      if (vista != web) return true;
      puerto = null;
      ((ViewGroup) vista.getParent()).removeView(vista);
      vista.destroy();
      crearWeb();
      web.loadUrl(INICIO);
      return true;
    }
  }

  private void sinConexion() {
    final android.widget.LinearLayout caja = new android.widget.LinearLayout(this);
    caja.setOrientation(android.widget.LinearLayout.VERTICAL);
    caja.setGravity(android.view.Gravity.CENTER);
    caja.setBackgroundColor(0xFFF9F7F1);
    int margen = (int) (32 * getResources().getDisplayMetrics().density);
    caja.setPadding(margen, margen, margen, margen);
    android.widget.TextView texto = new android.widget.TextView(this);
    texto.setText("No hay conexión a internet.\nRevísala y vuelve a intentarlo.");
    texto.setTextColor(0xFF2C3E50);
    texto.setTextSize(18);
    texto.setTypeface(android.graphics.Typeface.SERIF);
    texto.setGravity(android.view.Gravity.CENTER);
    texto.setPadding(0, 0, 0, margen);
    android.widget.Button boton = new android.widget.Button(this);
    boton.setText("Reintentar");
    boton.setTextColor(0xFFF9F7F1);
    boton.setBackgroundColor(0xFF2C3E50);
    boton.setOnClickListener(new View.OnClickListener() {
      @Override
      public void onClick(View v) {
        String direccion = fallida == null ? INICIO : fallida;
        fallida = null;
        setContentView(web);
        web.loadUrl(direccion);
      }
    });
    caja.addView(texto);
    caja.addView(boton, new android.widget.LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT));
    setContentView(caja);
  }

  @Override
  public void onBackPressed() {
    if (fallida != null) {
      finish();
      return;
    }
    // Como en el navegador: primero cierra la ventana o el menú que esté abierto.
    web.evaluateJavascript("(() => { const d = [...document.querySelectorAll('dialog[open]')].pop();"
        + "if (d) { if (d.dispatchEvent(new Event('cancel', {cancelable: true})) && d.open) d.close(); return true; }"
        + "const n = document.querySelector('nav.open'); if (n) { n.classList.remove('open'); return true; } return false; })()",
        new ValueCallback<String>() {
          @Override
          public void onReceiveValue(String cerrada) {
            if ("true".equals(cerrada)) return;
            if (web.canGoBack()) web.goBack();
            else finish();
          }
        });
  }

  /* Cámara y elección de fotos */

  private class Permisos extends WebChromeClient {
    @Override
    public void onPermissionRequest(final PermissionRequest peticion) {
      boolean soloCamara = esNuestra(peticion.getOrigin());
      for (String recurso : peticion.getResources()) soloCamara &= PermissionRequest.RESOURCE_VIDEO_CAPTURE.equals(recurso);
      if (!soloCamara) {
        peticion.deny();
      } else if (Build.VERSION.SDK_INT < 23 || checkSelfPermission(Manifest.permission.CAMERA) == PackageManager.PERMISSION_GRANTED) {
        peticion.grant(peticion.getResources());
      } else {
        if (camara != null) camara.deny();
        camara = peticion;
        requestPermissions(new String[] {Manifest.permission.CAMERA}, PEDIR_CAMARA);
      }
    }

    @Override
    public void onPermissionRequestCanceled(PermissionRequest peticion) {
      if (peticion == camara) camara = null;
    }

    @Override
    public boolean onShowFileChooser(WebView vista, ValueCallback<Uri[]> respuesta, FileChooserParams opciones) {
      if (fotos != null) fotos.onReceiveValue(null);
      fotos = respuesta;
      Intent elegir = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*");
      elegir.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, opciones.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE);
      try {
        startActivityForResult(elegir, ELEGIR_FOTOS);
      } catch (Exception sinGaleria) {
        fotos = null;
        avisar("No hay ninguna aplicación para elegir fotos.");
        return false;
      }
      return true;
    }
  }

  @Override
  protected void onActivityResult(int codigo, int resultado, Intent datos) {
    if (codigo != ELEGIR_FOTOS || fotos == null) return;
    List<Uri> elegidas = new ArrayList<Uri>();
    if (resultado == RESULT_OK && datos != null) {
      ClipData varias = datos.getClipData();
      if (varias != null) {
        for (int i = 0; i < varias.getItemCount(); i++) agregar(elegidas, varias.getItemAt(i).getUri());
      } else {
        agregar(elegidas, datos.getData());
      }
    }
    fotos.onReceiveValue(elegidas.isEmpty() ? null : elegidas.toArray(new Uri[0]));
    fotos = null;
  }

  // Solo fotos que entrega la galería, nunca archivos sueltos por su ruta.
  private static void agregar(List<Uri> lista, Uri foto) {
    if (foto != null && "content".equals(foto.getScheme())) lista.add(foto);
  }

  @Override
  public void onRequestPermissionsResult(int codigo, String[] permisos, int[] respuestas) {
    boolean concedido = respuestas.length > 0 && respuestas[0] == PackageManager.PERMISSION_GRANTED;
    if (codigo == PEDIR_CAMARA && camara != null) {
      if (concedido) camara.grant(camara.getResources());
      else camara.deny();
      camara = null;
    } else if (codigo == PEDIR_GUARDAR && pendiente != null) {
      if (concedido) guardar(pendiente);
      else avisar("Sin permiso no se puede guardar la foto.");
      pendiente = null;
    }
  }

  /* Canal con public/app-android.js. Solo lo recibe nuestra página, no los mapas ni otras webs incrustadas. */

  private void conectar() {
    WebMessagePort[] canal = web.createWebMessageChannel();
    if (puerto != null) puerto.close();
    puerto = canal[0];
    puerto.setWebMessageCallback(new WebMessagePort.WebMessageCallback() {
      @Override
      public void onMessage(WebMessagePort origen, WebMessage mensaje) {
        try {
          atender(new JSONObject(mensaje.getData()));
        } catch (Exception error) {
          avisar("No se ha podido completar. Inténtalo de nuevo.");
        }
      }
    });
    web.postWebMessage(new WebMessage("ab-app", new WebMessagePort[] {canal[1]}), Uri.parse("https://" + SITIO));
  }

  private void atender(JSONObject encargo) throws Exception {
    if ("calendario".equals(encargo.getString("accion"))) {
      Intent evento = new Intent(Intent.ACTION_INSERT, CalendarContract.Events.CONTENT_URI)
          .putExtra(CalendarContract.EXTRA_EVENT_ALL_DAY, true)
          .putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, encargo.getLong("desde"))
          .putExtra(CalendarContract.EXTRA_EVENT_END_TIME, encargo.getLong("hasta"))
          .putExtra(CalendarContract.Events.TITLE, encargo.getString("titulo"))
          .putExtra(CalendarContract.Events.EVENT_LOCATION, encargo.getString("lugar"));
      try {
        startActivity(evento);
      } catch (Exception sinCalendario) {
        avisar("No hay ninguna aplicación de calendario en este móvil.");
      }
    } else if (Build.VERSION.SDK_INT >= 23 && Build.VERSION.SDK_INT < 29
        && checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) != PackageManager.PERMISSION_GRANTED) {
      pendiente = encargo;
      requestPermissions(new String[] {Manifest.permission.WRITE_EXTERNAL_STORAGE}, PEDIR_GUARDAR);
    } else {
      guardar(encargo);
    }
  }

  private void guardar(final JSONObject encargo) {
    new Thread(new Runnable() {
      @Override
      public void run() {
        Uri foto = null;
        try {
          foto = escribir(encargo);
        } catch (Exception error) {
          // Se avisa abajo.
        }
        final Uri guardada = foto;
        principal.post(new Runnable() {
          @Override
          public void run() {
            if (isFinishing()) return;
            if (guardada == null) avisar("No se ha podido guardar la foto. Mira si queda espacio en el móvil.");
            else if ("compartir".equals(encargo.optString("accion"))) compartir(guardada);
            else avisar("Foto guardada en la galería de tu móvil.");
          }
        });
      }
    }).start();
  }

  private Uri escribir(JSONObject encargo) throws Exception {
    String tipo = encargo.getString("tipo");
    if (!tipo.matches("image/(jpeg|png|webp)")) throw new IllegalArgumentException(tipo);
    byte[] datos = Base64.decode(encargo.getString("datos"), Base64.DEFAULT);
    ContentValues ficha = new ContentValues();
    ficha.put(MediaStore.MediaColumns.DISPLAY_NAME, encargo.getString("nombre").replaceAll("[^\\w.-]", "-"));
    ficha.put(MediaStore.MediaColumns.MIME_TYPE, tipo);
    if (Build.VERSION.SDK_INT >= 29) ficha.put("relative_path", "Pictures/Ainhoa y Borja");
    Uri foto = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, ficha);
    if (foto == null) return null;
    try {
      OutputStream salida = getContentResolver().openOutputStream(foto);
      try {
        salida.write(datos);
      } finally {
        salida.close();
      }
    } catch (Exception error) {
      getContentResolver().delete(foto, null, null);
      throw error;
    }
    return foto;
  }

  private void compartir(Uri foto) {
    Intent enviar = new Intent(Intent.ACTION_SEND)
        .setType(getContentResolver().getType(foto))
        .putExtra(Intent.EXTRA_STREAM, foto)
        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
    enviar.setClipData(ClipData.newRawUri(null, foto));
    startActivity(Intent.createChooser(enviar, null));
  }

  /* Ciclo de vida: en segundo plano se sueltan la cámara y el sonido. */

  @Override
  protected void onPause() {
    super.onPause();
    web.onPause();
  }

  @Override
  protected void onResume() {
    super.onResume();
    web.onResume();
  }

  @Override
  protected void onSaveInstanceState(Bundle estado) {
    super.onSaveInstanceState(estado);
    web.saveState(estado);
  }

  @Override
  protected void onDestroy() {
    web.destroy();
    super.onDestroy();
  }
}
