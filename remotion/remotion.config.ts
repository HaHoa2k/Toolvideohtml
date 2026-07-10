import {Config} from '@remotion/cli/config';
import path from 'path';

// The Python pipeline writes generated audio to <repo>/output/audio. Pointing
// the public dir there lets compositions reference it via staticFile() in
// `remotion studio`, without copying audio files into the Remotion project.
// `remotion render` doesn't reliably pick this up, so main.py also passes
// --public-dir explicitly when invoking the CLI.
Config.setPublicDir(path.join(__dirname, '..', 'output'));

// Use the Chromium headless shell already present in this environment instead
// of having Remotion download its own on first render.
if (process.env.REMOTION_BROWSER_EXECUTABLE) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER_EXECUTABLE);
}
