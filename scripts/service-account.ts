// This is a helper file to safely load the service account JSON.
// It will first try to load from an environment variable, then from a local file.

let serviceAccountJson: any;

try {
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON) {
    serviceAccountJson = JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS_JSON);
  } else {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    serviceAccountJson = require('../service-account.json');
  }
} catch (e) {
  console.error(
    'Error: Could not load Firebase service account credentials.' +
    ' Please ensure you have set the GOOGLE_APPLICATION_CREDENTIALS_JSON environment variable' +
    ' or placed the service-account.json file in the root directory.'
  );
  process.exit(1);
}

export const serviceAccount = serviceAccountJson;
