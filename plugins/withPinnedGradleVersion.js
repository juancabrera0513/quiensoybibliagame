const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

// React Native 0.85's default Gradle wrapper (9.x) crashes with a known
// Gradle/foojay-resolver incompatibility (`JvmVendorSpec.IBM_SEMERU` missing)
// against the Android Gradle Plugin version this project resolves. Pin a
// known-good 8.x release here so every prebuild (local or EAS) gets it,
// instead of relying on manually editing the generated android/ folder.
const GRADLE_VERSION = '8.13';

function withPinnedGradleVersion(config) {
  return withDangerousMod(config, [
    'android',
    async (config) => {
      const wrapperPropertiesPath = path.join(
        config.modRequest.platformProjectRoot,
        'gradle',
        'wrapper',
        'gradle-wrapper.properties'
      );

      if (fs.existsSync(wrapperPropertiesPath)) {
        const contents = fs.readFileSync(wrapperPropertiesPath, 'utf8');
        const patched = contents.replace(
          /distributionUrl=.*gradle-[\d.]+-bin\.zip/,
          `distributionUrl=https\\://services.gradle.org/distributions/gradle-${GRADLE_VERSION}-bin.zip`
        );
        fs.writeFileSync(wrapperPropertiesPath, patched);
      }

      return config;
    },
  ]);
}

module.exports = withPinnedGradleVersion;
