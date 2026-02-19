const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

let conf = {
  entry: path.resolve(__dirname, './index.js'),
  output: {
    clean: true,
    assetModuleFilename: 'assets/[name][ext]',
  },
  module: {
    rules: [
      {
        test: /\.(js)$/,
        use: ['babel-loader'],
      },
      {
        test: /\.html$/,
        use: [
          'html-loader'
        ]
      },
      {
        test: /\.(png|svg|jpg|jpeg|ico|gif|mp4|mp3)$/i,
        type: 'asset/resource',
      },
      {
        test: /\.scss$/,
        use: ['style-loader', 'css-loader', 'sass-loader']
      },
    ]
  },

  devServer: {
    static: path.resolve(__dirname, './dist')
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html'
    }),
  ]
};

module.exports = (env, options) => {
  let production = options.mode === 'production';

  conf.devtool = production ? 'source-map' : 'eval-source-map';

  return conf;
}
