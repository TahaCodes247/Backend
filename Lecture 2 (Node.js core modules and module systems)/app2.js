
const os = require("node:os") // os module

console.log(os.availableParallelism());
console.log(os.arch());
console.log(os.cpus().length);
console.log(os.version());
console.log(os.userInfo());
console.log(os.uptime());
console.log(os.totalmem());
console.log(os.release());