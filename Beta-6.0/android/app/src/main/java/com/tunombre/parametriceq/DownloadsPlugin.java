package com.tunombre.parametriceq;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.DocumentsContract;
import android.provider.DocumentsContract.Document;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;

/**
 * Connects the library with Seal: sends it a video link to download, and reads the
 * folder where it leaves the audio. The user picks that folder once in Android's own
 * picker, so the app needs no storage permission.
 */
@CapacitorPlugin(name = "Downloads")
public class DownloadsPlugin extends Plugin {
    private static final String SEAL_PACKAGE = "com.junkfood.seal";
    private static final String PREFERENCES = "downloads";
    private static final String KEY_FOLDER = "folder";
    private static final int MAX_DEPTH = 4;

    @PluginMethod
    public void status(PluginCall call) {
        JSObject result = new JSObject();
        result.put("downloader", isSealInstalled());
        Uri folder = getFolder();
        result.put("folder", folder == null ? null : describe(folder));
        call.resolve(result);
    }

    @PluginMethod
    public void download(PluginCall call) {
        String url = call.getString("url");
        if (url == null || !url.startsWith("https://")) {
            call.reject("There is no video link to send.");
            return;
        }
        Intent intent = new Intent(Intent.ACTION_SEND)
            .setType("text/plain")
            .setPackage(SEAL_PACKAGE)
            .putExtra(Intent.EXTRA_TEXT, url);
        try {
            getActivity().startActivity(intent);
            call.resolve();
        } catch (ActivityNotFoundException error) {
            call.reject("Seal is not installed.");
        }
    }

    @PluginMethod
    public void pickFolder(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            intent.putExtra(DocumentsContract.EXTRA_INITIAL_URI, DocumentsContract.buildDocumentUri(
                "com.android.externalstorage.documents",
                "primary:Download/Seal"
            ));
        }
        startActivityForResult(call, intent, "folderPicked");
    }

    @ActivityCallback
    private void folderPicked(PluginCall call, ActivityResult result) {
        if (call == null) {
            return;
        }
        Intent data = result.getData();
        if (result.getResultCode() == Activity.RESULT_OK && data != null && data.getData() != null) {
            ContentResolver resolver = getContext().getContentResolver();
            Uri previous = getFolder();
            Uri folder = data.getData();
            resolver.takePersistableUriPermission(folder, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            if (previous != null && !previous.equals(folder)) {
                resolver.releasePersistableUriPermission(previous, Intent.FLAG_GRANT_READ_URI_PERMISSION);
            }
            preferences().edit().putString(KEY_FOLDER, folder.toString()).apply();
        }
        status(call);
    }

    @PluginMethod
    public void list(PluginCall call) {
        Uri folder = getFolder();
        JSArray files = new JSArray();
        if (folder != null) {
            try {
                collect(folder, DocumentsContract.getTreeDocumentId(folder), 0, files);
            } catch (RuntimeException error) {
                call.reject("The downloads folder can no longer be read. Choose it again.", error);
                return;
            }
        }
        JSObject result = new JSObject();
        result.put("files", files);
        call.resolve(result);
    }

    private void collect(Uri tree, String documentId, int depth, JSArray files) {
        String[] columns = {
            Document.COLUMN_DOCUMENT_ID,
            Document.COLUMN_DISPLAY_NAME,
            Document.COLUMN_MIME_TYPE,
            Document.COLUMN_SIZE,
            Document.COLUMN_LAST_MODIFIED,
        };
        Uri children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, documentId);
        try (Cursor cursor = getContext().getContentResolver().query(children, columns, null, null, null)) {
            while (cursor != null && cursor.moveToNext()) {
                String id = cursor.getString(0);
                if (Document.MIME_TYPE_DIR.equals(cursor.getString(2))) {
                    if (depth < MAX_DEPTH) {
                        collect(tree, id, depth + 1, files);
                    }
                    continue;
                }
                JSObject file = new JSObject();
                file.put("id", id);
                file.put("name", cursor.getString(1));
                file.put("size", cursor.getLong(3));
                file.put("lastModified", cursor.getLong(4));
                files.put(file);
            }
        }
    }

    // Copies one file to the cache so the web app can fetch it; release() deletes it.
    @PluginMethod
    public void read(PluginCall call) {
        Uri folder = getFolder();
        String id = call.getString("id");
        if (folder == null || id == null) {
            call.reject("No downloads folder has been chosen.");
            return;
        }
        File copy = importFile();
        Uri source = DocumentsContract.buildDocumentUriUsingTree(folder, id);
        try (
            InputStream input = getContext().getContentResolver().openInputStream(source);
            OutputStream output = new FileOutputStream(copy)
        ) {
            if (input == null) {
                call.reject("The file could not be opened.");
                return;
            }
            byte[] buffer = new byte[65536];
            int read;
            while ((read = input.read(buffer)) != -1) {
                output.write(buffer, 0, read);
            }
        } catch (IOException | SecurityException error) {
            call.reject("The file could not be read.", new Exception(error));
            return;
        }
        JSObject result = new JSObject();
        result.put("path", copy.getAbsolutePath());
        call.resolve(result);
    }

    @PluginMethod
    public void release(PluginCall call) {
        importFile().delete();
        call.resolve();
    }

    private File importFile() {
        return new File(getContext().getCacheDir(), "library-import.bin");
    }

    private SharedPreferences preferences() {
        return getContext().getSharedPreferences(PREFERENCES, Context.MODE_PRIVATE);
    }

    private Uri getFolder() {
        String saved = preferences().getString(KEY_FOLDER, null);
        return saved == null ? null : Uri.parse(saved);
    }

    private static String describe(Uri folder) {
        String id = DocumentsContract.getTreeDocumentId(folder);
        return id.substring(id.indexOf(':') + 1);
    }

    private boolean isSealInstalled() {
        try {
            getContext().getPackageManager().getPackageInfo(SEAL_PACKAGE, 0);
            return true;
        } catch (PackageManager.NameNotFoundException error) {
            return false;
        }
    }
}
