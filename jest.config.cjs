module.exports = {
  testEnvironment: 'jest-environment-jsdom',
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  // Memberi tahu Jest untuk ikut menerjemahkan package isows dan supabase
  transformIgnorePatterns: [
    '/node_modules/(?!(isows|@supabase)/)',
  ],
  // Mencegah error jika LoginPage meng-import file CSS atau gambar
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/fileMock.js',
  },
};