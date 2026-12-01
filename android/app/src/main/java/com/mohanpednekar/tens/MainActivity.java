package com.mohanpednekar.tens;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(SandboxFilePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
