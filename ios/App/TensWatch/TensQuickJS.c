#include "TensQuickJS.h"

#include <stdlib.h>
#include <string.h>

#include "QuickJS/quickjs.h"

struct TensJS {
    JSRuntime *runtime;
    JSContext *context;
};

// Min It needs a few megabytes; the cap keeps a runaway script from taking the watch down.
static const size_t TensMemoryLimit = 48 * 1024 * 1024;

static char *copy_text(const char *text) {
    return strdup(text ? text : "");
}

static char *describe_exception(JSContext *ctx) {
    JSValue error = JS_GetException(ctx);
    const char *message = JS_ToCString(ctx, error);
    const char *stack = NULL;
    JSValue stackValue = JS_UNDEFINED;
    if (JS_IsObject(error)) {
        stackValue = JS_GetPropertyStr(ctx, error, "stack");
        if (JS_IsString(stackValue)) stack = JS_ToCString(ctx, stackValue);
    }
    size_t size = strlen(message ? message : "JavaScript error") + (stack ? strlen(stack) + 1 : 0) + 1;
    char *out = malloc(size);
    if (out) {
        strcpy(out, message ? message : "JavaScript error");
        if (stack) {
            strcat(out, "\n");
            strcat(out, stack);
        }
    }
    if (stack) JS_FreeCString(ctx, stack);
    if (message) JS_FreeCString(ctx, message);
    JS_FreeValue(ctx, stackValue);
    JS_FreeValue(ctx, error);
    return out;
}

TensJS *tens_js_create(void) {
    TensJS *js = calloc(1, sizeof(TensJS));
    if (!js) return NULL;
    js->runtime = JS_NewRuntime();
    if (!js->runtime) {
        free(js);
        return NULL;
    }
    JS_SetMemoryLimit(js->runtime, TensMemoryLimit);
    // Below the watch main thread's stack, so runaway recursion throws instead of crashing.
    JS_SetMaxStackSize(js->runtime, 256 * 1024);
    js->context = JS_NewContext(js->runtime);
    if (!js->context) {
        JS_FreeRuntime(js->runtime);
        free(js);
        return NULL;
    }
    return js;
}

char *tens_js_eval(TensJS *js, const char *code, size_t length, int *failed) {
    *failed = 0;
    // The watch may call from another thread than the one that made the runtime.
    JS_UpdateStackTop(js->runtime);
    JSValue value = JS_Eval(js->context, code, length, "<tens-watch>", JS_EVAL_TYPE_GLOBAL);
    if (JS_IsException(value)) {
        *failed = 1;
        return describe_exception(js->context);
    }
    const char *text = JS_ToCString(js->context, value);
    char *out = text ? copy_text(text) : NULL;
    if (text) JS_FreeCString(js->context, text);
    JS_FreeValue(js->context, value);
    if (!out) {
        *failed = 1;
        return describe_exception(js->context);
    }
    return out;
}

void tens_js_free_string(char *text) {
    free(text);
}

void tens_js_destroy(TensJS *js) {
    if (!js) return;
    JS_FreeContext(js->context);
    JS_FreeRuntime(js->runtime);
    free(js);
}
