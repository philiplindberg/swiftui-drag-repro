# SwiftUI button pressed by a drag in a sheet

A minimal reproduction for `@expo/ui` on iOS: in a sheet, a drag that starts on a SwiftUI `Button` inside a React Native `ScrollView` presses the button when the finger lifts, where the scroll should cancel the press.

## Run

```sh
bun install
bunx expo run:ios --configuration Release
```

## Reproduce

1. On the first screen, put a finger on either SwiftUI button and drag about 90 pt so the list scrolls, then release. Try it quickly and after holding still for 400 ms first. "Presses" stays the same.
2. Tap "Open the same list in a page sheet" and do the same there. "Presses" goes up.

On the iOS 27.2 Simulator, the sheet counted 4 presses over 5 drags, and the first screen 0 over 5. A plain tap presses in both.
