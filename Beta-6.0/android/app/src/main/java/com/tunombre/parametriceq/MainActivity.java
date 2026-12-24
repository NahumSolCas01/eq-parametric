package com.tunombre.parametriceq;

import android.graphics.Color;
import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(MediaSessionPlugin.class);
        registerPlugin(YouTubePlugin.class);
        registerPlugin(DownloadsPlugin.class);
        super.onCreate(savedInstanceState);

        // Android 15 draws apps edge to edge: this color shows behind the system bars.
        getWindow().getDecorView().setBackgroundColor(Color.rgb(7, 11, 18));
        WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        bars.setAppearanceLightStatusBars(false);
        bars.setAppearanceLightNavigationBars(false);
    }

    @Override
    public void onBackPressed() {
        if (!YouTubePlugin.handleBack()) {
            super.onBackPressed();
        }
    }
}
