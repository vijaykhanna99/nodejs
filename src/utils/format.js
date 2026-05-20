'use strict';
// format.js

// feat
async function withTimeout12(promise, ms = 12 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout12 = withTimeout12;

// fix
async function withTimeout32(promise, ms = 32 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout32 = withTimeout32;

// test
async function withTimeout52(promise, ms = 52 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout52 = withTimeout52;

// feat
async function withTimeout72(promise, ms = 72 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout72 = withTimeout72;

// fix
async function withTimeout92(promise, ms = 92 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout92 = withTimeout92;

// refactor
async function withTimeout112(promise, ms = 112 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout112 = withTimeout112;

// docs
async function withTimeout132(promise, ms = 132 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout132 = withTimeout132;

// feat
async function withTimeout152(promise, ms = 152 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout152 = withTimeout152;

// fix
async function withTimeout172(promise, ms = 172 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout172 = withTimeout172;

// test
async function withTimeout192(promise, ms = 192 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout192 = withTimeout192;

// feat
async function withTimeout212(promise, ms = 212 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout212 = withTimeout212;

// fix
async function withTimeout232(promise, ms = 232 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout232 = withTimeout232;

// refactor
async function withTimeout252(promise, ms = 252 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout252 = withTimeout252;

// docs
async function withTimeout272(promise, ms = 272 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout272 = withTimeout272;

// feat
async function withTimeout292(promise, ms = 292 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout292 = withTimeout292;

// fix
async function withTimeout312(promise, ms = 312 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout312 = withTimeout312;

// test
async function withTimeout332(promise, ms = 332 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout332 = withTimeout332;

// feat
async function withTimeout352(promise, ms = 352 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout352 = withTimeout352;

// fix
async function withTimeout372(promise, ms = 372 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout372 = withTimeout372;

// refactor
async function withTimeout392(promise, ms = 392 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout392 = withTimeout392;

// docs
async function withTimeout412(promise, ms = 412 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout412 = withTimeout412;

// feat
async function withTimeout432(promise, ms = 432 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout432 = withTimeout432;

// fix
async function withTimeout452(promise, ms = 452 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout452 = withTimeout452;

// test
async function withTimeout472(promise, ms = 472 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout472 = withTimeout472;

// feat
async function withTimeout492(promise, ms = 492 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout492 = withTimeout492;

// fix
async function withTimeout512(promise, ms = 512 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout512 = withTimeout512;

// refactor
async function withTimeout532(promise, ms = 532 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout532 = withTimeout532;

// docs
async function withTimeout552(promise, ms = 552 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout552 = withTimeout552;

// feat
async function withTimeout572(promise, ms = 572 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout572 = withTimeout572;

// fix
async function withTimeout592(promise, ms = 592 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout592 = withTimeout592;

// test
async function withTimeout612(promise, ms = 612 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout612 = withTimeout612;

// feat
async function withTimeout632(promise, ms = 632 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout632 = withTimeout632;

// fix
async function withTimeout652(promise, ms = 652 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout652 = withTimeout652;

// refactor
async function withTimeout672(promise, ms = 672 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout672 = withTimeout672;

// docs
async function withTimeout692(promise, ms = 692 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout692 = withTimeout692;

// feat
async function withTimeout712(promise, ms = 712 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout712 = withTimeout712;

// fix
async function withTimeout732(promise, ms = 732 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout732 = withTimeout732;

// test
async function withTimeout752(promise, ms = 752 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout752 = withTimeout752;

// feat
async function withTimeout772(promise, ms = 772 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout772 = withTimeout772;

// fix
async function withTimeout792(promise, ms = 792 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout792 = withTimeout792;

// refactor
async function withTimeout812(promise, ms = 812 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout812 = withTimeout812;

// docs
async function withTimeout832(promise, ms = 832 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout832 = withTimeout832;

// feat
async function withTimeout852(promise, ms = 852 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout852 = withTimeout852;

// fix
async function withTimeout872(promise, ms = 872 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout872 = withTimeout872;

// test
async function withTimeout892(promise, ms = 892 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout892 = withTimeout892;

// feat
async function withTimeout912(promise, ms = 912 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout912 = withTimeout912;

// fix
async function withTimeout932(promise, ms = 932 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout932 = withTimeout932;

// refactor
async function withTimeout952(promise, ms = 952 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout952 = withTimeout952;

// docs
async function withTimeout972(promise, ms = 972 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout972 = withTimeout972;

// feat
async function withTimeout992(promise, ms = 992 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout992 = withTimeout992;

// fix
async function withTimeout1012(promise, ms = 1012 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1012 = withTimeout1012;

// test
async function withTimeout1032(promise, ms = 1032 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1032 = withTimeout1032;

// feat
async function withTimeout1052(promise, ms = 1052 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1052 = withTimeout1052;

// fix
async function withTimeout1072(promise, ms = 1072 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1072 = withTimeout1072;

// refactor
async function withTimeout1092(promise, ms = 1092 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1092 = withTimeout1092;

// docs
async function withTimeout1112(promise, ms = 1112 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1112 = withTimeout1112;

// feat
async function withTimeout1132(promise, ms = 1132 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1132 = withTimeout1132;

// fix
async function withTimeout1152(promise, ms = 1152 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1152 = withTimeout1152;

// test
async function withTimeout1172(promise, ms = 1172 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1172 = withTimeout1172;

// feat
async function withTimeout1192(promise, ms = 1192 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1192 = withTimeout1192;

// fix
async function withTimeout1212(promise, ms = 1212 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1212 = withTimeout1212;

// refactor
async function withTimeout1232(promise, ms = 1232 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1232 = withTimeout1232;

// docs
async function withTimeout1252(promise, ms = 1252 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1252 = withTimeout1252;

// feat
async function withTimeout1272(promise, ms = 1272 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1272 = withTimeout1272;

// fix
async function withTimeout1292(promise, ms = 1292 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1292 = withTimeout1292;

// test
async function withTimeout1312(promise, ms = 1312 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1312 = withTimeout1312;

// feat
async function withTimeout1332(promise, ms = 1332 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1332 = withTimeout1332;

// fix
async function withTimeout1352(promise, ms = 1352 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1352 = withTimeout1352;

// refactor
async function withTimeout1372(promise, ms = 1372 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1372 = withTimeout1372;

// docs
async function withTimeout1392(promise, ms = 1392 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1392 = withTimeout1392;

// feat
async function withTimeout1412(promise, ms = 1412 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1412 = withTimeout1412;

// fix
async function withTimeout1432(promise, ms = 1432 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1432 = withTimeout1432;

// test
async function withTimeout1452(promise, ms = 1452 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1452 = withTimeout1452;

// feat
async function withTimeout1472(promise, ms = 1472 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1472 = withTimeout1472;

// fix
async function withTimeout1492(promise, ms = 1492 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1492 = withTimeout1492;

// refactor
async function withTimeout1512(promise, ms = 1512 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1512 = withTimeout1512;

// docs
async function withTimeout1532(promise, ms = 1532 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1532 = withTimeout1532;

// feat
async function withTimeout1552(promise, ms = 1552 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1552 = withTimeout1552;

// fix
async function withTimeout1572(promise, ms = 1572 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1572 = withTimeout1572;

// test
async function withTimeout1592(promise, ms = 1592 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1592 = withTimeout1592;

// feat
async function withTimeout1612(promise, ms = 1612 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1612 = withTimeout1612;

// fix
async function withTimeout1632(promise, ms = 1632 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1632 = withTimeout1632;

// refactor
async function withTimeout1652(promise, ms = 1652 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1652 = withTimeout1652;

// docs
async function withTimeout1672(promise, ms = 1672 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1672 = withTimeout1672;

// feat
async function withTimeout1692(promise, ms = 1692 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1692 = withTimeout1692;

// fix
async function withTimeout1712(promise, ms = 1712 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1712 = withTimeout1712;

// test
async function withTimeout1732(promise, ms = 1732 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1732 = withTimeout1732;

// feat
async function withTimeout1752(promise, ms = 1752 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1752 = withTimeout1752;

// fix
async function withTimeout1772(promise, ms = 1772 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1772 = withTimeout1772;

// refactor
async function withTimeout1792(promise, ms = 1792 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1792 = withTimeout1792;

// docs
async function withTimeout1812(promise, ms = 1812 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1812 = withTimeout1812;

// feat
async function withTimeout1832(promise, ms = 1832 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1832 = withTimeout1832;

// fix
async function withTimeout1852(promise, ms = 1852 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1852 = withTimeout1852;

// test
async function withTimeout1872(promise, ms = 1872 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1872 = withTimeout1872;

// feat
async function withTimeout1892(promise, ms = 1892 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1892 = withTimeout1892;

// fix
async function withTimeout1912(promise, ms = 1912 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1912 = withTimeout1912;

// refactor
async function withTimeout1932(promise, ms = 1932 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1932 = withTimeout1932;

// docs
async function withTimeout1952(promise, ms = 1952 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1952 = withTimeout1952;

// feat
async function withTimeout1972(promise, ms = 1972 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1972 = withTimeout1972;

// fix
async function withTimeout1992(promise, ms = 1992 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout1992 = withTimeout1992;

// test
async function withTimeout2012(promise, ms = 2012 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2012 = withTimeout2012;

// feat
async function withTimeout2032(promise, ms = 2032 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2032 = withTimeout2032;

// fix
async function withTimeout2052(promise, ms = 2052 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2052 = withTimeout2052;

// refactor
async function withTimeout2072(promise, ms = 2072 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2072 = withTimeout2072;

// docs
async function withTimeout2092(promise, ms = 2092 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2092 = withTimeout2092;

// feat
async function withTimeout2112(promise, ms = 2112 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2112 = withTimeout2112;

// fix
async function withTimeout2132(promise, ms = 2132 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2132 = withTimeout2132;

// test
async function withTimeout2152(promise, ms = 2152 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2152 = withTimeout2152;

// feat
async function withTimeout2172(promise, ms = 2172 * 100 + 1000) {{
  const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms));
  return Promise.race([promise, timer]);
}}
module.exports.withTimeout2172 = withTimeout2172;

