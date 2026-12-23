package app.sajilonepali;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * "Pandu's word of the day" home-screen widget. The app writes the next 7 days of words (PanduWidgetPlugin);
 * the widget shows today's one, refreshing every few hours so it moves on by itself after midnight.
 * Tapping it opens the app. Shows नमस्ते until the app has been opened once.
 */
public class PanduWidgetProvider extends AppWidgetProvider {
    static final String PREFS = "pandu_widget", KEY = "wotd";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        String ne = "नमस्ते", rom = "namaste", en = "Hello";
        try {
            String json = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null);
            if (json != null) {
                JSONArray days = new JSONObject(json).getJSONArray("days");
                String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
                JSONObject pick = null;
                for (int i = 0; i < days.length(); i++) { JSONObject d = days.getJSONObject(i); if (today.equals(d.optString("d"))) { pick = d; break; } }
                if (pick == null && days.length() > 0) pick = days.getJSONObject(days.length() - 1);
                if (pick != null) { ne = pick.optString("ne", ne); rom = pick.optString("rom", rom); en = pick.optString("en", en); }
            }
        } catch (Exception ignored) { }
        Intent open = new Intent(ctx, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent tap = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        for (int id : ids) {
            RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.pandu_widget);
            v.setTextViewText(R.id.pw_ne, ne);
            v.setTextViewText(R.id.pw_rom, rom);
            v.setTextViewText(R.id.pw_en, en);
            v.setOnClickPendingIntent(R.id.pw_root, tap);
            mgr.updateAppWidget(id, v);
        }
    }
}
