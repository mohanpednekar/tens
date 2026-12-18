// A narrow C wrapper over QuickJS, so Swift never handles JSValue directly.
#ifndef TENS_QUICKJS_H
#define TENS_QUICKJS_H

#include <stddef.h>

typedef struct TensJS TensJS;

/// Creates a JavaScript runtime and context. Returns NULL when memory runs out.
TensJS *tens_js_create(void);

/// Runs global code and returns the result converted to a string.
/// On a JavaScript error, sets *failed to 1 and returns the error with its stack.
/// `code` must be NUL-terminated at code[length]. Free the result with tens_js_free_string.
char *tens_js_eval(TensJS *js, const char *code, size_t length, int *failed);

void tens_js_free_string(char *text);
void tens_js_destroy(TensJS *js);

#endif
