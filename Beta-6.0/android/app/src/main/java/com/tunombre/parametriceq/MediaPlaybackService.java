package com.tunombre.parametriceq;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.media.MediaMetadata;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.os.Build;
import android.os.Bundle;
import android.os.IBinder;
import android.os.SystemClock;

public class MediaPlaybackService extends Service {
    static final String ACTION_UPDATE = "com.tunombre.parametriceq.UPDATE_MEDIA_SESSION";
    static final String ACTION_CLEAR = "com.tunombre.parametriceq.CLEAR_MEDIA_SESSION";
    private static final String ACTION_PLAY = "com.tunombre.parametriceq.MEDIA_PLAY";
    private static final String ACTION_PAUSE = "com.tunombre.parametriceq.MEDIA_PAUSE";
    private static final String ACTION_STOP = "com.tunombre.parametriceq.MEDIA_STOP";
    private static final String ACTION_PREVIOUS = "com.tunombre.parametriceq.MEDIA_PREVIOUS";
    private static final String ACTION_NEXT = "com.tunombre.parametriceq.MEDIA_NEXT";
    private static final String ACTION_LOOP_PLAYLIST = "com.tunombre.parametriceq.MEDIA_LOOP_PLAYLIST";
    private static final String ACTION_LOOP_TRACK = "com.tunombre.parametriceq.MEDIA_LOOP_TRACK";
    private static final String ACTION_DISMISS = "com.tunombre.parametriceq.MEDIA_DISMISS";
    private static final String CHANNEL_ID = "media_playback";
    private static final int NOTIFICATION_ID = 42;
    static final String EXTRA_TITLE = "title";
    static final String EXTRA_ARTIST = "artist";
    static final String EXTRA_ALBUM = "album";
    static final String EXTRA_PLAYING = "playing";
    static final String EXTRA_POSITION = "position";
    static final String EXTRA_DURATION = "duration";
    static final String EXTRA_HAS_PREVIOUS = "hasPrevious";
    static final String EXTRA_HAS_NEXT = "hasNext";
    static final String EXTRA_REPEAT_MODE = "repeatMode";

    private MediaSession mediaSession;
    private String title = "Parametric EQ";
    private String artist = "";
    private String album = "";
    private long position;
    private long positionUpdatedAt = SystemClock.elapsedRealtime();
    private long duration;
    private boolean playing;
    private boolean hasPrevious;
    private boolean hasNext;
    private boolean foreground;
    private boolean metadataChanged = true;
    private boolean metadataPublished;
    private Bitmap artwork;
    private String repeatMode = "off";

    @Override
    public void onCreate() {
        super.onCreate();
        createNotificationChannel();
        artwork = createArtwork();
        createSession();
    }

    private void createSession() {
        metadataPublished = false;
        mediaSession = new MediaSession(this, "Parametric EQ");
        mediaSession.setCallback(new MediaSession.Callback() {
            @Override
            public void onPlay() {
                MediaSessionPlugin.dispatchMediaAction("play", position);
            }

            @Override
            public void onPause() {
                MediaSessionPlugin.dispatchMediaAction("pause", position);
            }

            @Override
            public void onStop() {
                MediaSessionPlugin.dispatchMediaAction("stop", position);
            }

            @Override
            public void onSkipToPrevious() {
                MediaSessionPlugin.dispatchMediaAction("previous", position);
            }

            @Override
            public void onSkipToNext() {
                MediaSessionPlugin.dispatchMediaAction("next", position);
            }

            @Override
            public void onSeekTo(long newPosition) {
                MediaSessionPlugin.dispatchMediaAction("seekTo", newPosition);
            }

            @Override
            public void onCustomAction(String action, Bundle extras) {
                if (ACTION_LOOP_PLAYLIST.equals(action)) {
                    toggleRepeatMode("playlist");
                } else if (ACTION_LOOP_TRACK.equals(action)) {
                    toggleRepeatMode("track");
                }
            }
        });
        mediaSession.setFlags(MediaSession.FLAG_HANDLES_MEDIA_BUTTONS | MediaSession.FLAG_HANDLES_TRANSPORT_CONTROLS);
        mediaSession.setActive(true);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null) {
            return START_NOT_STICKY;
        }

        String action = intent.getAction();
        if (ACTION_CLEAR.equals(action)) {
            clearSession();
            stopSelf(startId);
            return START_NOT_STICKY;
        }
        if (ACTION_UPDATE.equals(action)) {
            boolean notificationChanged = updateState(intent);
            publishSession(notificationChanged);
            return START_NOT_STICKY;
        }
        handleNotificationAction(action);
        return START_NOT_STICKY;
    }

    private boolean updateState(Intent intent) {
        String updatedTitle = intent.getStringExtra(EXTRA_TITLE);
        String updatedArtist = intent.getStringExtra(EXTRA_ARTIST);
        String updatedAlbum = intent.getStringExtra(EXTRA_ALBUM);
        if (updatedTitle == null) {
            updatedTitle = "Parametric EQ";
        }
        if (updatedArtist == null) {
            updatedArtist = "";
        }
        if (updatedAlbum == null) {
            updatedAlbum = "";
        }
        boolean metadataWasChanged = !title.equals(updatedTitle) ||
            !artist.equals(updatedArtist) ||
            !album.equals(updatedAlbum);
        boolean playbackWasChanged = playing != intent.getBooleanExtra(EXTRA_PLAYING, false) ||
            hasPrevious != intent.getBooleanExtra(EXTRA_HAS_PREVIOUS, false) ||
            hasNext != intent.getBooleanExtra(EXTRA_HAS_NEXT, false);
        long updatedDuration = intent.getLongExtra(EXTRA_DURATION, 0L);
        long updatedPosition = intent.getLongExtra(EXTRA_POSITION, 0L);
        String updatedRepeatMode = intent.getStringExtra(EXTRA_REPEAT_MODE);
        if (!"playlist".equals(updatedRepeatMode) && !"track".equals(updatedRepeatMode)) {
            updatedRepeatMode = "off";
        }
        boolean durationWasChanged = duration != updatedDuration;
        boolean repeatModeChanged = !repeatMode.equals(updatedRepeatMode);
        // From Android 11 on the system draws the progress bar from the session, so
        // the notification is only reposted every second for its text on older versions.
        boolean displayedPositionChanged = Build.VERSION.SDK_INT < Build.VERSION_CODES.R &&
            position / 1000L != updatedPosition / 1000L;
        title = updatedTitle;
        artist = updatedArtist;
        album = updatedAlbum;
        playing = intent.getBooleanExtra(EXTRA_PLAYING, false);
        position = updatedPosition;
        positionUpdatedAt = SystemClock.elapsedRealtime();
        duration = updatedDuration;
        hasPrevious = intent.getBooleanExtra(EXTRA_HAS_PREVIOUS, false);
        hasNext = intent.getBooleanExtra(EXTRA_HAS_NEXT, false);
        repeatMode = updatedRepeatMode;
        metadataChanged = metadataWasChanged || durationWasChanged;
        return metadataChanged || playbackWasChanged || repeatModeChanged || displayedPositionChanged;
    }

    private void publishSession(boolean notificationChanged) {
        // A song can start before Android has finished stopping a cleared service.
        if (mediaSession == null) {
            createSession();
        }
        if (metadataChanged || !metadataPublished) {
            MediaMetadata.Builder metadata = new MediaMetadata.Builder()
                .putString(MediaMetadata.METADATA_KEY_TITLE, title)
                .putString(MediaMetadata.METADATA_KEY_ARTIST, artist)
                .putString(MediaMetadata.METADATA_KEY_ALBUM, album)
                .putBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART, artwork)
                .putBitmap(MediaMetadata.METADATA_KEY_ART, artwork);
            if (duration > 0L) {
                metadata.putLong(MediaMetadata.METADATA_KEY_DURATION, duration);
            }
            mediaSession.setMetadata(metadata.build());
            metadataChanged = false;
            metadataPublished = true;
        }

        long actions = PlaybackState.ACTION_PLAY | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE |
            PlaybackState.ACTION_STOP | PlaybackState.ACTION_SEEK_TO;
        if (hasPrevious) {
            actions |= PlaybackState.ACTION_SKIP_TO_PREVIOUS;
        }
        if (hasNext) {
            actions |= PlaybackState.ACTION_SKIP_TO_NEXT;
        }
        PlaybackState state = new PlaybackState.Builder()
            .setActions(actions)
            .setState(playing ? PlaybackState.STATE_PLAYING : PlaybackState.STATE_PAUSED, position, playing ? 1f : 0f, positionUpdatedAt)
            .addCustomAction(new PlaybackState.CustomAction.Builder(
                ACTION_LOOP_PLAYLIST,
                repeatMode.equals("playlist") ? "Loop album on" : "Loop album",
                loopPlaylistIcon()
            ).build())
            .addCustomAction(new PlaybackState.CustomAction.Builder(
                ACTION_LOOP_TRACK,
                repeatMode.equals("track") ? "Repeat track on" : "Repeat track",
                loopTrackIcon()
            ).build())
            .build();
        mediaSession.setPlaybackState(state);

        if (!foreground) {
            startForeground(NOTIFICATION_ID, buildNotification(artwork));
            foreground = true;
        } else if (notificationChanged) {
            getSystemService(NotificationManager.class).notify(NOTIFICATION_ID, buildNotification(artwork));
        }
    }

    private Notification buildNotification(Bitmap artwork) {
        PendingIntent openApp = PendingIntent.getActivity(
            this,
            0,
            new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP),
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
        Notification.Builder builder = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O
            ? new Notification.Builder(this, CHANNEL_ID)
            : new Notification.Builder(this);

        builder.setSmallIcon(R.drawable.ic_stat_audio)
            .setLargeIcon(artwork)
            .setContentTitle(title)
            .setContentText(artist)
            .setSubText(Build.VERSION.SDK_INT < Build.VERSION_CODES.R
                ? formatTime(position) + " / " + formatTime(duration)
                : null)
            .setContentInfo(album)
            .setContentIntent(openApp)
            .setCategory(Notification.CATEGORY_TRANSPORT)
            .setVisibility(Notification.VISIBILITY_PUBLIC)
            .setColor(Color.rgb(164, 22, 22))
            .setShowWhen(false)
            .setOnlyAlertOnce(true)
            .setOngoing(playing);

        int actionIndex = 0;
        int previousIndex = -1;
        int playPauseIndex;
        int nextIndex = -1;
        if (hasPrevious) {
            previousIndex = actionIndex++;
            addAction(builder, android.R.drawable.ic_media_previous, "Previous", ACTION_PREVIOUS, 1);
        }
        playPauseIndex = actionIndex++;
        addAction(
            builder,
            playing ? android.R.drawable.ic_media_pause : android.R.drawable.ic_media_play,
            playing ? "Pause" : "Play",
            playing ? ACTION_PAUSE : ACTION_PLAY,
            2
        );
        if (hasNext) {
            nextIndex = actionIndex;
            addAction(builder, android.R.drawable.ic_media_next, "Next", ACTION_NEXT, 3);
            actionIndex++;
        }
        addAction(
            builder,
            loopPlaylistIcon(),
            repeatMode.equals("playlist") ? "Loop album on" : "Loop album",
            ACTION_LOOP_PLAYLIST,
            5
        );
        addAction(
            builder,
            loopTrackIcon(),
            repeatMode.equals("track") ? "Repeat track on" : "Repeat track",
            ACTION_LOOP_TRACK,
            6
        );

        Notification.MediaStyle mediaStyle = new Notification.MediaStyle()
            .setMediaSession(mediaSession.getSessionToken());
        int[] compactActions;
        if (previousIndex >= 0 && nextIndex >= 0) {
            compactActions = new int[] { previousIndex, playPauseIndex, nextIndex };
        } else if (previousIndex >= 0) {
            compactActions = new int[] { previousIndex, playPauseIndex };
        } else if (nextIndex >= 0) {
            compactActions = new int[] { playPauseIndex, nextIndex };
        } else {
            compactActions = new int[] { playPauseIndex };
        }
        mediaStyle.setShowActionsInCompactView(compactActions);
        builder.setStyle(mediaStyle);
        builder.setDeleteIntent(actionIntent(ACTION_DISMISS, 4));
        return builder.build();
    }

    private void addAction(Notification.Builder builder, int icon, String label, String action, int requestCode) {
        builder.addAction(new Notification.Action.Builder(icon, label, actionIntent(action, requestCode)).build());
    }

    private PendingIntent actionIntent(String action, int requestCode) {
        Intent intent = new Intent(this, MediaPlaybackService.class).setAction(action);
        return PendingIntent.getService(
            this,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
        );
    }

    private void handleNotificationAction(String action) {
        if (ACTION_PLAY.equals(action)) {
            MediaSessionPlugin.dispatchMediaAction("play", position);
        } else if (ACTION_PAUSE.equals(action)) {
            MediaSessionPlugin.dispatchMediaAction("pause", position);
        } else if (ACTION_STOP.equals(action)) {
            MediaSessionPlugin.dispatchMediaAction("stop", position);
        } else if (ACTION_PREVIOUS.equals(action)) {
            MediaSessionPlugin.dispatchMediaAction("previous", position);
        } else if (ACTION_NEXT.equals(action)) {
            MediaSessionPlugin.dispatchMediaAction("next", position);
        } else if (ACTION_LOOP_PLAYLIST.equals(action)) {
            toggleRepeatMode("playlist");
        } else if (ACTION_LOOP_TRACK.equals(action)) {
            toggleRepeatMode("track");
        } else if (ACTION_DISMISS.equals(action)) {
            MediaSessionPlugin.dispatchMediaAction("dismiss", position);
            clearSession();
            stopSelf();
        }
    }

    // One field holds the mode, so album loop and track loop can never both be on.
    // The controls are redrawn right away; the web app is then told the exact mode.
    private void toggleRepeatMode(String mode) {
        repeatMode = repeatMode.equals(mode) ? "off" : mode;
        MediaSessionPlugin.dispatchRepeatMode(repeatMode);
        if (mediaSession != null) {
            publishSession(true);
        }
    }

    private int loopPlaylistIcon() {
        return repeatMode.equals("playlist") ? R.drawable.ic_loop_all_on : R.drawable.ic_loop_all;
    }

    private int loopTrackIcon() {
        return repeatMode.equals("track") ? R.drawable.ic_loop_track_on : R.drawable.ic_loop_track;
    }

    private String formatTime(long millis) {
        long totalSeconds = Math.max(0L, millis) / 1000L;
        return (totalSeconds / 60L) + ":" + String.format(java.util.Locale.ROOT, "%02d", totalSeconds % 60L);
    }

    private Bitmap createArtwork() {
        int size = 512;
        Bitmap bitmap = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas canvas = new Canvas(bitmap);
        Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        float center = size / 2f;
        float radius = size * 0.47f;
        paint.setColor(Color.rgb(12, 12, 12));
        canvas.drawCircle(center, center, radius, paint);
        paint.setStyle(Paint.Style.STROKE);
        paint.setStrokeWidth(2f);
        for (int ring = 1; ring <= 12; ring++) {
            paint.setColor(ring % 2 == 0 ? 0xFF292929 : 0xFF171717);
            canvas.drawCircle(center, center, radius * (0.45f + ring * 0.035f), paint);
        }
        paint.setStyle(Paint.Style.FILL);
        paint.setColor(Color.rgb(164, 22, 22));
        canvas.drawCircle(center, center, radius * 0.36f, paint);
        paint.setColor(Color.WHITE);
        canvas.drawCircle(center, center, radius * 0.035f, paint);
        return bitmap;
    }

    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) {
            return;
        }
        NotificationChannel channel = new NotificationChannel(
            CHANNEL_ID,
            "Media playback",
            NotificationManager.IMPORTANCE_LOW
        );
        channel.setDescription("Playback controls for Parametric EQ");
        channel.setShowBadge(false);
        getSystemService(NotificationManager.class).createNotificationChannel(channel);
    }

    private void clearSession() {
        if (mediaSession != null) {
            mediaSession.setActive(false);
            mediaSession.release();
            mediaSession = null;
        }
        if (foreground) {
            stopForeground(true);
            foreground = false;
        }
        NotificationManager manager = getSystemService(NotificationManager.class);
        if (manager != null) {
            manager.cancel(NOTIFICATION_ID);
        }
    }

    @Override
    public void onDestroy() {
        clearSession();
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
