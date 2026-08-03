# Jay Flutter Snippets

Personal Dart/Flutter snippets for Freezed models and sealed classes.

## Snippets

| Prefix | What it generates |
|---|---|
| `frf` | Freezed data class — `abstract class` + `const factory` with a named-param block, plus `fromJson`/part directives |
| `sealed1` | Plain Dart `sealed class` with manual `Success`/`Error` implementations (no Freezed) |
| `sealed2` | Freezed `sealed class` with `.success`/`.error` factory variants |
| `json` | `@JsonSerializable` class scaffold (json_annotation, no Freezed) |
| `fromjson` | Just the `fromJson`/`toJson` pair, for an existing JsonSerializable class |
| `when` | Exhaustive `switch` over a sealed `Result<T>` (Dart 3 pattern matching) |
| `scaffold` | Basic `Scaffold` with `AppBar` + `body` |
| `vmstate` | Private `_state` field + public `state` getter (ChangeNotifier ViewModel) |
| `stream1` | Single-subscription `StreamController` + exposed `Stream` getter |
| `stream2` | Broadcast `StreamController` + exposed `Stream` getter |
| `cnp` | `ChangeNotifierProvider` wiring a ViewModel + Screen |
| `disetup` | `get_it` + `injectable` DI bootstrap file |

## Install

`Extensions: Install from VSIX...` in VS Code / Cursor / Antigravity, then pick `jay-flutter-snippets-0.0.1.vsix`.
