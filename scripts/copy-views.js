const ncp = require('ncp').ncp;
const path = require('path');

ncp(path.join(__dirname, '..', 'views'), path.join(__dirname, '..', 'dist', 'views'), function (err) {
  if (err) {
    return console.error(err);
  }
  console.log('Views copied to dist');
});
