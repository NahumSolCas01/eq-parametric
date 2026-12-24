package com.tunombre.parametriceq;

import android.annotation.SuppressLint;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Locale;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Shows the YouTube site in its own WebView on top of the area the web app reserves
 * for it. The page never gets access to the Capacitor bridge: yt-page.js is injected
 * and only answers the commands sent from here.
 */
@CapacitorPlugin(name = "YouTube")
public class YouTubePlugin extends Plugin {
    private static final String HOME = "https://m.youtube.com/";
    private static YouTubePlugin instance;

    private WebView player;
    private View fullscreenView;
    private WebChromeClient.CustomViewCallback fullscreenCallback;
    private String pageScript = "";
    private String equalizer = "null";
    private boolean visible;

    @Override
    public void load() {
        instance = this;
        try (InputStream input = getContext().getAssets().open("public/yt-page.js")) {
            ByteArrayOutputStream output = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int read;
            while ((read = input.read(buffer)) != -1) {
                output.write(buffer, 0, read);
            }
            pageScript = output.toString("UTF-8");
        } catch (IOException error) {
            throw new IllegalStateException("yt-page.js is missing from the app", error);
        }
    }

    static boolean handleBack() {
        YouTubePlugin plugin = instance;
        if (plugin == null) {
            return false;
        }
        if (plugin.fullscreenView != null) {
            plugin.closeFullscreen();
            return true;
        }
        if (plugin.visible && plugin.player != null && plugin.player.canGoBack()) {
            plugin.player.goBack();
            return true;
        }
        return false;
    }

    @PluginMethod
    public void show(PluginCall call) {
        float density = getContext().getResources().getDisplayMetrics().density;
        int x = Math.round(call.getFloat("x", 0f) * density);
        int y = Math.round(call.getFloat("y", 0f) * density);
        int width = Math.round(call.getFloat("width", 0f) * density);
        int height = Math.round(call.getFloat("height", 0f) * density);
        getActivity().runOnUiThread(() -> {
            ensurePlayer();
            ViewGroup.LayoutParams size = player.getLayoutParams();
            if (size.width != width || size.height != height) {
                size.width = width;
                size.height = height;
                player.setLayoutParams(size);
            }
            WebView app = getBridge().getWebView();
            player.setX(app.getX() + x);
            player.setY(app.getY() + y);
            visible = true;
            call.resolve();
        });
    }

    // Moved out of the screen instead of hidden: the video keeps playing while the
    // equalizer is open, and is paused as soon as the app leaves the foreground.
    @PluginMethod
    public void hide(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            visible = false;
            if (player != null) {
                player.setX(getBridge().getWebView().getWidth() * 2f);
            }
            call.resolve();
        });
    }

    @PluginMethod
    public void navigate(PluginCall call) {
        String url = call.getString("url", HOME);
        if (!isAllowed(Uri.parse(url))) {
            call.reject("Only YouTube addresses can be opened here.");
            return;
        }
        getActivity().runOnUiThread(() -> {
            ensurePlayer();
            player.loadUrl(url);
            call.resolve();
        });
    }

    @PluginMethod
    public void back(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            if (player != null && player.canGoBack()) {
                player.goBack();
            }
            call.resolve();
        });
    }

    @PluginMethod
    public void command(PluginCall call) {
        String name = call.getString("name", "state");
        double value = call.getData().optDouble("value", 0);
        getActivity().runOnUiThread(() -> {
            if (player == null) {
                call.resolve(new JSObject());
                return;
            }
            String script = "window.__peq ? window.__peq.command(" + JSONObject.quote(name) + "," + value + ") : null";
            player.evaluateJavascript(script, (result) -> {
                try {
                    call.resolve(result == null || "null".equals(result) ? new JSObject() : new JSObject(result));
                } catch (JSONException error) {
                    call.reject("Unexpected answer from the YouTube page", error);
                }
            });
        });
    }

    @PluginMethod
    public void setEqualizer(PluginCall call) {
        equalizer = call.getData().toString();
        getActivity().runOnUiThread(() -> {
            applyEqualizer();
            call.resolve();
        });
    }

    private void applyEqualizer() {
        if (player != null) {
            player.evaluateJavascript("window.__peq && window.__peq.setEqualizer(" + equalizer + ")", null);
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void ensurePlayer() {
        if (player != null) {
            return;
        }
        player = new WebView(getActivity());
        player.setBackgroundColor(Color.rgb(15, 15, 15));
        WebSettings settings = player.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        CookieManager.getInstance().setAcceptThirdPartyCookies(player, true);

        player.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (!request.isForMainFrame() || isAllowed(request.getUrl())) {
                    return false;
                }
                String scheme = request.getUrl().getScheme();
                if (request.hasGesture() && ("https".equals(scheme) || "http".equals(scheme))) {
                    Intent open = new Intent(Intent.ACTION_VIEW, request.getUrl());
                    if (open.resolveActivity(getContext().getPackageManager()) != null) {
                        getActivity().startActivity(open);
                    }
                }
                return true;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                view.evaluateJavascript(pageScript, null);
                applyEqualizer();
            }
        });
        player.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                closeFullscreen();
                fullscreenView = view;
                fullscreenCallback = callback;
                view.setBackgroundColor(Color.BLACK);
                ((ViewGroup) getActivity().getWindow().getDecorView()).addView(view, new FrameLayout.LayoutParams(
                    ViewGroup.LayoutParams.MATCH_PARENT,
                    ViewGroup.LayoutParams.MATCH_PARENT
                ));
            }

            @Override
            public void onHideCustomView() {
                closeFullscreen();
            }
        });

        ViewGroup parent = (ViewGroup) getBridge().getWebView().getParent();
        parent.addView(player, new ViewGroup.LayoutParams(1, 1));
        player.loadUrl(HOME);
    }

    private void closeFullscreen() {
        if (fullscreenView == null) {
            return;
        }
        ((ViewGroup) getActivity().getWindow().getDecorView()).removeView(fullscreenView);
        fullscreenView = null;
        WebChromeClient.CustomViewCallback callback = fullscreenCallback;
        fullscreenCallback = null;
        callback.onCustomViewHidden();
    }

    private static boolean isAllowed(Uri uri) {
        String host = uri.getHost();
        if (!"https".equals(uri.getScheme()) || host == null) {
            return false;
        }
        host = host.toLowerCase(Locale.ROOT);
        return host.equals("youtu.be") || host.equals("youtube.com") || host.endsWith(".youtube.com") ||
            host.equals("consent.google.com") || host.equals("accounts.google.com");
    }

    @Override
    protected void handleOnPause() {
        if (player != null) {
            player.evaluateJavascript("window.__peq && window.__peq.command('pause', 0)", null);
        }
        super.handleOnPause();
    }

    @Override
    protected void handleOnDestroy() {
        if (player != null) {
            player.destroy();
            player = null;
        }
        if (instance == this) {
            instance = null;
        }
        super.handleOnDestroy();
    }
}
