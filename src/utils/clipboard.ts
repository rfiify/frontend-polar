import { NativeModules, TurboModuleRegistry } from 'react-native';

type ClipboardLike = {
  setString?: (text: string) => void;
  getString?: () => Promise<string>;
};

function getNativeClipboard(): ClipboardLike | null {
  try {
    const turbo = TurboModuleRegistry.get('RNCClipboard') as unknown as
      | ClipboardLike
      | null;
    if (turbo && typeof turbo.setString === 'function') {
      return turbo;
    }
  } catch {
    // Ignore if TurboModule is unavailable
  }

  const legacy = (NativeModules as Record<string, ClipboardLike | undefined>)
    .RNCClipboard;
  if (legacy && typeof legacy.setString === 'function') {
    return legacy;
  }

  return null;
}

const SafeClipboard = {
  setString(text: string): void {
    const mod = getNativeClipboard();
    if (mod?.setString) {
      mod.setString(text);
    }
  },
  async getString(): Promise<string> {
    const mod = getNativeClipboard();
    if (mod?.getString) {
      return mod.getString();
    }
    return '';
  },
};

export default SafeClipboard;
