package app.sajilonepali;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Hands the next week's word of the day to the home-screen widget (PanduWidgetProvider) and refreshes it. */
@CapacitorPlugin(name = "PanduWidget")
public class PanduWidgetPlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        String json = call.getString("json");
        if (json == null) { call.reject("json is required"); return; }
        Context ctx = getContext();
        ctx.getSharedPreferences(PanduWidgetProvider.PREFS, Context.MODE_PRIVATE).edit().putString(PanduWidgetProvider.KEY, json).apply();
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, PanduWidgetProvider.class));
        if (ids.length > 0) {
            Intent i = new Intent(ctx, PanduWidgetProvider.class);
            i.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
            i.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, ids);
            ctx.sendBroadcast(i);
        }
        JSObject ret = new JSObject(); ret.put("saved", true); call.resolve(ret);
    }
}
