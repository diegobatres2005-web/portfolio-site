const mysql = require('mysql2');
const c = mysql.createConnection({host:'127.0.0.1', port:3306, user:'root', password:'resume', database:'resume', connectTimeout:20000});
c.connect(err => { if (err) console.error('TCP connect error:', err); else console.log('TCP connected'); c.end();});
