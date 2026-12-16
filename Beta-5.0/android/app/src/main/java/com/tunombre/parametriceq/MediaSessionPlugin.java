package com.tunombre.parametriceq;

import android.content.Intent;
import android.os.Build;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "MediaSession")
public class MediaSessionPlugin extends Plugin {
    private static volatile MediaSessionPlugin instance;

    @Override
    public void load() {
        instance = this;
    }

    @PluginMethod
    public void updateSession(PluginCall call) {
        Intent intent = new Intent(getContext(), MediaPlaybackService.class)
            .setAction(MediaPlaybackService.ACTION_UPDATE)
            .putExtra(MediaPlaybackService.EXTRA_TITLE, call.getString("title", "Parametric EQ"))
            .putExtra(MediaPlaybackService.EXTRA_ARTIST, call.getString("artist", ""))
            .putExtra(MediaPlaybackService.EXTRA_ALBUM, call.getString("album", ""))
            .putExtra(MediaPlaybackService.EXTRA_PLAYING, Boolean.TRUE.equals(call.getBoolean("playing", false)))
            .putExtra(MediaPlaybackService.EXTRA_POSITION, valueOrZero(call.getLong("position", 0L)))
            .putExtra(MediaPlaybackService.EXTRA_DURATION, valueOrZero(call.getLong("duration", 0L)))
            .putExtra(MediaPlaybackService.EXTRA_HAS_PREVIOUS, Boolean.TRUE.equals(call.getBoolean("hasPrevious", false)))
            .putExtra(MediaPlaybackService.EXTRA_HAS_NEXT, Boolean.TRUE.equals(call.getBoolean("hasNext", false)))
            .putExtra(MediaPlaybackService.EXTRA_REPEAT_MODE, call.getString("repeatMode", "off"));

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            getContext().startForegroundService(intent);
        } else {
            getContext().startService(intent);
        }
        call.resolve();
    }

    @PluginMethod
    public void clearSession(PluginCall call) {
        Intent intent = new Intent(getContext(), MediaPlaybackService.class)
            .setAction(MediaPlaybackService.ACTION_CLEAR);
        getContext().startService(intent);
        call.resolve();
    }

    static void dispatchMediaAction(String action, long position) {
        MediaSessionPlugin plugin = instance;
        if (plugin == null) {
            return;
        }

        JSObject data = new JSObject();
        data.put("action", action);
        data.put("position", position / 1000.0);
        plugin.notifyListeners("mediaAction", data, true);
    }

    private static long valueOrZero(Long value) {
        return value == null ? 0L : Math.max(0L, value);
    }
}
