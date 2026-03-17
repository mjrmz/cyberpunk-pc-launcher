module.exports = {
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'vertex_launcher'
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['win']
    }
  ],
  publishers: [
    {
      name: '@electron-forge/publisher-github',
      config: {
        repository: {
          owner: 'mjrmz',
          name: 'cyberpunk-pc-launcher'
        },
        prerelease: false,
        draft: true
      }
    }
  ]
};