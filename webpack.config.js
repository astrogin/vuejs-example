const path = require('path');
const webpack = require('webpack');
const Dotenv = require('dotenv-webpack');
const VueLoaderPlugin = require('vue-loader/lib/plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const BundleAnalyzerPlugin =
  require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
const argv = require('yargs').argv;

module.exports = {
  target: 'web',
  entry: {
    'build': argv.embed ? './src/embed.js' : './src/main.js',
  },
  mode: process.env.NODE_ENV,
  output: {
    path: path.resolve(__dirname, process.env.DIST_PATH),
    publicPath: process.env.PUBLIC_PATH,
    filename: argv.embed ? 'build-embed.js' : 'build.js',
  },
  stats: {
    entrypoints: false,
    children: false,
  },
  module: {
    rules: [
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        options: {
          preserveWhitespace: false,
          loaders: {
            'scss': [
              'vue-style-loader',
              'css-loader',
              'sass-loader',
            ],
            'sass': [
              'vue-style-loader',
              'css-loader',
              'sass-loader?indentedSyntax',
            ],
          },
        },
      },
      {
        test: /\.js$/,
        loader: ['babel-loader'],
        exclude: /node_modules/,
        include: [
          path.resolve('src'),
          path.resolve('node_modules/vue-awesome'),
        ],
      },
      {
        test: /\.(png|jpg|gif|svg|ico)$/,
        loader: 'file-loader',
        options: {
          name: '[name].[ext]?[hash]',
        },
      },
      {
        test: /\.(eot|ttf|woff|woff2)$/,
        loader: 'file-loader',
        options: {
          name: '[name].[ext]?[hash]',
        },
      },
      {
        test: /\.(css|sass|scss)$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'postcss-loader',
          'sass-loader',
        ],
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: argv.embed ? 'app-embed.css' : 'app.css',
    }),
    new Dotenv(),
    new VueLoaderPlugin(),
    new webpack.LoaderOptionsPlugin({
      minimize: true,
    }),
    // Jquery loader plugin.
    new webpack.ProvidePlugin({
      '$': 'jquery',
      'jQuery': 'jquery',
      'window.jQuery': 'jquery',
      'window.$': 'jquery',
    }),
    new webpack.EnvironmentPlugin({
      BUILD_TYPE: argv.embed ? 'embed' : 'full',
    }),
  ],
  resolve: {
    alias: {
      components: path.resolve(__dirname, './src/components'),
      parts: path.resolve(__dirname, './src/components/ui/rightbar/parts'),
      utils: path.resolve(__dirname, './src/utils'),
      mixins: path.resolve(__dirname, './src/mixins'),
      config: path.resolve(__dirname, './src/config'),
      store: path.resolve(__dirname, './src/store'),
      views: path.resolve(__dirname, './src/views'),
      assets: path.resolve(__dirname, './src/assets'),
      render: path.resolve(__dirname, './src/render'),
      plugins: path.resolve(__dirname, './src/plugins'),
      bootstrap: path.resolve(__dirname, './src/bootstrap'),
      services: path.resolve(__dirname, './src/services'),
      api: path.resolve(__dirname, './src/api'),
    },
    extensions: ['.js', '.vue', '.css', '.scss'],
  },
  devServer: {
    historyApiFallback: true,
    noInfo: true,
    host: process.env.DEV_HOST,
    port: 8008,
    overlay: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods':
        'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers':
        'X-Requested-With, content-type, Authorization',
    },
  },
  performance: {
    hints: false,
  },
};

if (process.env.NODE_ENV === 'development') {
  module.exports.devtool = '#source-map';
  module.exports.plugins = (module.exports.plugins || []).concat([
    new webpack.HotModuleReplacementPlugin(),
    new BundleAnalyzerPlugin(),
  ]);
}
