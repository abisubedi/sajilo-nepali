package app.sajilonepali;

import android.os.Bundle;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PanduWidgetPlugin.class);   // 1.7: the home-screen widget's word of the day
        super.onCreate(savedInstanceState);
    }
}
