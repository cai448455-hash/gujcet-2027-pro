package com.gujcet2027.pro;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null) {
            WebView webView = this.bridge.getWebView();
            if (webView != null) {
                webView.addJavascriptInterface(new GujcetPdfBridge(), "GujcetPdfBridge");
            }
        }
    }

    private class GujcetPdfBridge {
        @JavascriptInterface
        public String saveToDownloads(String rawFilename, String base64Pdf) {
            try {
                String safeName = (rawFilename == null || rawFilename.trim().isEmpty())
                        ? "GUJCET-Correction-Sheet.pdf"
                        : rawFilename.replaceAll("[\\\\/:*?\"<>|]+", "_");
                if (!safeName.toLowerCase().endsWith(".pdf")) {
                    safeName = safeName + ".pdf";
                }
                byte[] bytes = Base64.decode(base64Pdf, Base64.DEFAULT);

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Downloads.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Downloads.MIME_TYPE, "application/pdf");
                    values.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS);
                    values.put(MediaStore.Downloads.IS_PENDING, 1);
                    ContentResolver resolver = getContentResolver();
                    Uri uri = resolver.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, values);
                    if (uri == null) {
                        return "{\"ok\":false,\"error\":\"Unable to create file in Downloads\"}";
                    }
                    try (OutputStream out = resolver.openOutputStream(uri)) {
                        if (out == null) {
                            resolver.delete(uri, null, null);
                            return "{\"ok\":false,\"error\":\"Unable to open Downloads output stream\"}";
                        }
                        out.write(bytes);
                        out.flush();
                    }
                    ContentValues ready = new ContentValues();
                    ready.put(MediaStore.Downloads.IS_PENDING, 0);
                    resolver.update(uri, ready, null, null);
                    return "{\"ok\":true,\"path\":\"Downloads/" + safeName.replace("\"", "") + "\"}";
                } else {
                    File downloadsDir = Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS);
                    if (!downloadsDir.exists()) {
                        downloadsDir.mkdirs();
                    }
                    File outFile = new File(downloadsDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        fos.write(bytes);
                        fos.flush();
                    }
                    MediaScannerConnection.scanFile(
                            MainActivity.this,
                            new String[]{outFile.getAbsolutePath()},
                            new String[]{"application/pdf"},
                            null
                    );
                    return "{\"ok\":true,\"path\":\"Downloads/" + safeName.replace("\"", "") + "\"}";
                }
            } catch (Exception e) {
                String msg = e.getMessage() == null ? "Save failed" : e.getMessage().replace("\"", "'");
                return "{\"ok\":false,\"error\":\"" + msg + "\"}";
            }
        }
    }
}
