package com.mohanpednekar.tens;

import android.util.AtomicFile;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

@CapacitorPlugin(name = "SandboxFile")
public class SandboxFilePlugin extends Plugin {
    private AtomicFile saveFile(PluginCall call) {
        String slotId = call.getString("slotId");
        if (slotId == null || !slotId.matches("[0-9]{1,3}")) {
            call.reject("Invalid save slot");
            return null;
        }
        return new AtomicFile(new File(getContext().getNoBackupFilesDir(), "sandbox-" + slotId + ".json"));
    }

    @PluginMethod
    public void read(PluginCall call) {
        AtomicFile file = saveFile(call);
        if (file == null) return;

        try {
            JSObject result = new JSObject();
            result.put("data", new String(file.readFully(), StandardCharsets.UTF_8));
            call.resolve(result);
        } catch (FileNotFoundException error) {
            call.resolve();
        } catch (IOException error) {
            call.reject("Could not read sandbox", error);
        }
    }

    @PluginMethod
    public void write(PluginCall call) {
        String data = call.getString("data");
        if (data == null) {
            call.reject("Sandbox data required");
            return;
        }

        AtomicFile file = saveFile(call);
        if (file == null) return;

        FileOutputStream stream = null;
        try {
            stream = file.startWrite();
            stream.write(data.getBytes(StandardCharsets.UTF_8));
            file.finishWrite(stream);
            call.resolve();
        } catch (IOException error) {
            file.failWrite(stream);
            call.reject("Could not save sandbox", error);
        }
    }
}
