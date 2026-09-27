module.exports = ({ config }) => {
  const plugins = [...(config.plugins || [])];

  if (process.env.APP_BUILD_PROFILE === 'preview') {
    plugins.push([
      'expo-build-properties',
      {
        android: {
          buildArchs: ['arm64-v8a', 'armeabi-v7a'],
        },
      },
    ]);
  }

  return {
    ...config,
    plugins,
  };
};
