// @ts-nocheck
import { state, CURRENT_VERSION, breakerLevel, sleepMs, fetchT, usageTotalBytes, usageDailyBytes, limitReqToBytes, getGamma } from "./src/config.js";
import { safeBtoa, generateHardwareId } from "./src/crypto.js";
import { loadSysConfig, handleLogs } from "./src/db.js";
import { probeDeadRelays, probeGraveyard } from "./src/relays.js";
import { processTelemetryStream, wsRateCheck } from "./src/tunnel.js";
import { handleTelegramWebhook } from "./src/telegram/bot.js";
import { handleAuth, handleConfigSync, handleUsersApi, handleStatsApi, handleUpdateApi, handleApiKeys, handleSyncPanel, isAuthorized } from "./src/api.js";
import { buildUriProfile, buildYamlProfile, buildClashJsonProfile, buildSingBoxJsonProfile, buildVJsonProfile } from "./src/subs/generators.js";
const _0x_key = 79;
const _0x_tbl = ["KCs5", "PCssPigiGSk1Jyg8", "PDsv", "Oj0oPg==", "OyEmKSU=", "Jio=", "PDcjLw==", "PDsvPyg4IDgzLyoh", "Ky8+JA==", "Lj4k", "Oyk=", "Kys9ICQz", "KyEuPw==", "OCcmJQ==", "JyshPA==", "JiApKTM=", "Ky8+JCklKDoj", "JiAuID4uLDs=", "OzwkIQ==", "OyEBIzwvOwsmNSA=", "KiApPxwjPSA=", "YSY5ISc=", "PCIkLy4=", "YD04Lg==", "YD04LjgpOyE3MiwgIA==", "", "PDosPj85HiEzLg==", "YD04LmQ=", "YD04LjgpOyE3MiwgIGI=", "IysjKz8i", "YA==", "YQ==", "Jj0MPjkrMA==", "Oj0oPjg=", "KScjKA==", "IS8gKQ==", "PSs9ICopLA==", "Yg==", "KA==", "Jj0eOSkYJj0zIw==", "Oy8/Ky4+Gj0l", "HBsPHwgYABgTDwoBERgeBw==", "ICU=", "Oys1OA==", "HBsPHwgYABgTDwoBEQ4IBRUcGgs=", "Jzo5PDhwZmckIithJD4oLiYgPjVoKyo6YisjZSA8ND8gLSsmJC5lJykvJysPIywlJWU6PSU1Jj0nPTgiJSdmLzIoIw==", "Dh0eCR8Z", "KSs5LyM=", "YD04LjgpOyE3MiwgIGMkPycl", "PDosOD45", "CysrLT4mPQ==", "Li05JT0vDS0xLyYqByk=", "f359fHt6eXhqdnV/fmB8e3p5ZXd2dX9jfXx7enl4d3Z1f359", "PDc+GTgrLi0EJyYnKw==", "PSs8Pw==", "KxwoPTg=", "Iy8+OA8rMA==", "PD4hJT8=", "OyEEHwQZPTouKCI=", "Gw==", "IycgJT8eJjwmKhcqPw==", "IycgJT8OKCErPxcqPw==", "OyELJTMvLQ==", "GiAhJSYjPS0j", "KjY9JTkzBDs=", "bw==", "OyEZJSYvGjw1Lyso", "ISE6", "Li05JT0v", "Jj0dLT45LCw=", "Kyc+LSkmLCwVIyQ8ISM=", "Ky8kIDI=", "Ky8kIDIGICUuMg==", "OzwsKi0jKg==", "PjsiOCo=", "IycgJT8=", "KjY9JTk=", "KjY9JTkvLQ==", "Py84Py4u", "Iicj", "Ii81", "OS8/ZGZnKicrKTdiKiwiLC87YQ==", "OS8/ZGZnKicrKTdiOSw+JSMnL24=", "OS8/ZGZnKicrKTdiPj8lJis7MW4=", "RW5tbGtqaWhnZmVvbnEoIjxpKysnNjxzbzw5JS46IjU2YiwsPmYoLmgwayM6IiFudUBpaGdmZW9ubWxramloZ2ZlcyokOmspJSk0NXhtJmAqPiYlaDM0JCE9JDgiJSdlJiopbyo4Pio+ICcpa3Z/fm9sOD4wJCJ7ZzgnKTgjcGk=", "anVtLiopIi81KTAhKnds", "dGxzcGQuID55TGVvbm1sa2ppaGdmZXNhKSU9dENoZ2Zlb25tbGtqaWh7Iiw5bi4gKjk6dWUgKSo2bSY+OT0hIT9oLSs5Oy4vJ2guMiAiPWAvLiQ9LTVmMSo2OWEQe3k4PxtlOys1OGYnPDwiImUpISM4ZicmJihmKDtjfGJ+aHdCZ2Zlb25tbGtqaWhnZmVvbnE/Oysndg==", "am4YPy4udWc0NiQhcEdsa2ppaGdmZW9ubWxramloezU1LiBz", "bwkPbCcvLzx7aTY/LyNyQWppaGdmZW9ubWxranVnIy8zcQ==", "RW5tbGtqaWhnZmVvbnEoIjxpKysnNjxzbzw5JS46IjU2YiwsPmYoLmgwayM6IiFudUBpaGdmZW9ubWxramloZ2ZlcyokOmspJSk0NXhtJmAqPiYlamc1MTYiKHFpPSAsMy5/b399fG5xaSomJS4oPCI5JS5zaDEnN2djYC8kJiY6ajY3JiMsPjJjcmp5emorJztyQWppaGdmZW9ubWxranVnIy8zcURtbGtqaWhnZmVvbm1wLyM/aCQqJDw9cG4tJiwwZywwPDokKjJnKy0zMSAqIG0lPy8kO2olICE6KD5rPiwwM2sefn49NBZqPS0/MmgiOzkpL2ovJykyaCIhIyNrJz1ldmhwbXBHbGtqaWhnZmVvbm1sa2ppaHs1NS4gbSgqPihlLnd9IXNvOSUmICUuMiArHiEtJWh3HSkqLCInOSkvahkkJih5YD09LSV0Q2hnZmVvbm1sa2ppaGdmZW9yPjwqJHd4aXZ1b2FtrsPUaQ8Femo8PiwidUBpaGdmZW9ubWxraml0aCIsOXA=", "OS8/ZGZnKicrKTdiPTgvKC86O24=", "am4ZIy8rMHRoNTUuIHNGa2ppaGdmZW9ubWxramloZ3o2Py8jcg==", "RW5tbGtqaWhnZmVvbnEoIjxpKysnNjxzbzw5JS46IjU2YiwsPmYoLmgwayM6IiFudUBpaGdmZW9ubWxramloZ2ZlcyokOmspJSk0NXhtJmAqPiYlamc1MTYiKHFpPSAsMy5/b399fG5xaSomJS4oPCI5JS5zaDEnN2djYC8kJiY6ajUwLC0oPzhjcmp5emorJztyQWppaGdmZW9ubWxranVnIy8zcURtbGtqaWhnZmVvbm1wLyM/aCQqJDw9cG4tJiwwZywwPDokKjJnKy0zMSAqIG0lPy8kO2olICE6KD5rPiwwM2sefn49NBZqPS0/MmgiOzkpL2ovJykyaCIhIyNrJz1ldmhwbXBHbGtqaWhnZmVvbm1sa2ppaHs1NS4gbSgqPihlLnd9IXNvIiQOKCErPwkmIyQ4aXQHJ2cCJCYiNGwHIyQhM3pqPD4sInVAaWhnZmVvbm1sa2ppaGdmZXM9PS0ldAgrMy8zKm4ZIy8rMHRoNTUuIHNGa2ppaGdmZW9ubWxrdmYsLjB7", "PzwiOCQpJiQ=", "Jzo5PDhw", "YGE=", "Lj4kHiQ/PS0=", "PDc+DyQkLyEg", "cD04LnY=", "KSIsK3Y4KD8=", "cA==", "aQ==", "EBEYHw4YFgYGCwAQEQ==", "EBEYHw4YFgEDGRo=", "EBEIFBsDGxEYAgQbCxIT", "EBEeGAoeHBsYBQoLCxIT", "EBEZAx8LBRcABBoQ", "EBEBBQYDHRcTCREOAhILCRUW", "EBEBBQYDHRcABBoQ", "EBEZAx8LBRcXFAoIHAgfGBUW", "EBEJDQIGEBcABBoQ", "EBEBBQYDHRcDBwwDFxILCRUW", "EBEJDQIGEBcXFAoIHAgfGBUW", "EBEeFQUJFgYIFAgOAhIOChkMfnMZGg==", "EBEeFQUJFgYIFAgOAhIT", "EBEeFQUJFhoGERoQ", "JyssKC44Og==", "DCEjOC4kPWUTPzUq", "Oys1OGQiPSUrfWUsJiw+OC89dTIyI2J2", "DC8uJC5nCicpMjcgIg==", "ISFgPz8lOy1rZisgYy4tKCIsZGcrMDw6YD4uPCgkLiIkOys=", "ASE5bA0lPCYj", "Ii8kIj8vJykpJSAHIT44", "KSchOC44", "Ii89", "Yw==", "Jzo5PDhwZmcwMTJhOy85JT48ZiQpKA==", "LChgLyQkJy0kMiwhKWAlOw==", "f2B9YntkeQ==", "PSspOSgv", "KTwiIQ==", "LCYsPgglLS0GMg==", "Jzo5PA==", "Jzo5PDhwZmc=", "Py85JCUrJC0=", "PCssPigi", "PCs5", "ByE+OA==", "JyE+OCUrJC0=", "KyshKT8v", "N2MrIzk9KDojIyFiKCI+", "Iis5JCQu", "PSspJTkvKjw=", "KSEhICQ9", "CAsZ", "BwsMCA==", "LSEpNQ==", "OyEeODkjJy8=", "Jj0iICo+LBszJzc7GiQhLg==", "BgALAAINARwYDhEbHg==", "PCc3KQ==", "LCEjKiItGy0gLzY7PDQ=", "LCIoLTk=", "OzwiJiokASk0LgYuLSUp", "Iy8+OBkvJSk+FTIqKz0=", "OC8kOB4kPSEr", "Kys7JSgvACw=", "Ojwh", "Gj4qPiouLA==", "OCsvPyQpIi0z", "YCosPyM=", "YC89JWQrPDwv", "YC89JWQ5MCYk", "YDoq", "YDoqYzgzJysYNiQhKyE=", "YC89JWQmJi80", "YC89JWQ/Oi01NQ==", "YC89JWQ5PSkzNQ==", "YC89JWQ/OSwmMiA=", "YC89JWQhLDE0", "YCcjKC4yZyAzKyk=", "YCooPCclMA==", "YCoiLzg=", "YDkkJyI=", "YCYoIDs=", "HwEfGAoGFh0VCg==", "Jzo5PDhwZmckIithJD4oLiYgPjVoKyo6YisjZSA8ND8gLSsmJC5lJykvJysPIywlJWUgJiMjPWEmOSEn", "Ii8kIj8vJykpJSACISkp", "Ai8kIj8vJykpJSBvJyNsOzgmLzUjNjxibT4uPjsxZyokOys/", "HSs5PjJnCC4zIzc=", "fnx9", "Cw8eBAkFCBoDGRAdAg==", "YCosPyMoJik1ImsnOiAg", "Jzo5PDhwZmc1JzJhKSQ4Iz8rPTQjNywhIzguJD1mJCkoYCc5PzIvKy0sLiBgICwkKiRmJSYvK2AqLD8jKCYpNSJrJzogIA==", "EBEOGRkYDAYTGRMKHB4FBAQWFw==", "EBEFDRgVDQoYEQQdAAQCDBUW", "BgEZEw8I", "cyokOmspJSk0NXhtIy9hfmo5ZXNmNyA7IyguLmR6PyplKSIoNGsjPS0qNWg8Oiw+P2ouKTdrdm1uPjgyJix1ZSQkLCUqPiQ/Jyx9NCItL2V+eHNlfn9qc3difWJ7cmBzJSk3Kys/dno6MWg0KSkmKm0+LCgoYHV1fGN4dWB9cmV4aXRsdGxzcDg6KCZnNTE2IihxaSkmJCg0f2wodXt6fXhzZXin1e6i9MR2Zjs3Jytxcj48KiRpKysnNjxzbzguMj1lNCtnbz05NScvdGokKSkgPHdvLSkofSZzfm1wCS0/KyspNCNlISE5bCglJyYiJTEqKmNsGC89PC4oIjxuOiMlbT1oJSNlPC87KS9kdWc0NiQhcHFjLyM/dg==", "Oys1OGQiPSUrfSYnLz8/Lj50PTMgaHc=", "CS8kIC4uaTwoZikgLylsLys6ICUpJD0q", "AB4ZBQQEGg==", "Di0uKTg5ZAsoKDE9ISFhCiYlJzBrCj0nKiUl", "ZQ==", "Di0uKTg5ZAsoKDE9ISFhCiYlJzBrCCo6JSMvOQ==", "HwEeGGdqBhgTDwoBHQ==", "Di0uKTg5ZAsoKDE9ISFhCiYlJzBrDSovKSk5OQ==", "DCEjOC4kPWUTPzUqYm0NPj4hJzUvPy46JCMl", "HwEeGA==", "e354", "Gj0oPmYLLi0pMg==", "KSIsKw==", "KSE/ISo+", "Di0uKTs+", "HCsuYQ0vPSsvawEqPTk=", "LCIsPyM=", "PCcjK2YoJjA=", "PCcjKyklMQ==", "JycpKCIsMA==", "OXw/LTI=", "PCYsKCQ9OyckLSA7", "PDo/KSI5KCYj", "Iis5LQ==", "IiclIyYl", "KyEuOSYvJzw=", "Oys1OGQiPSUr", "IiE3JScmKA==", "LCY/IyYv", "PC8rLTkj", "JzogIA==", "OScoOw==", "CSE/LiIuLS0p", "JiA+KSg/Oy0=", "Ozw4KQ==", "ISFgPz8lOy0=", "JT0iIg==", "JiArIw==", "PDo/JSUtIC4+", "Oj0oPgUrJC0=", "Oj0oPgIu", "OyE5LScNKw==", "IycgJT8eJjwmKgIt", "Ky8kIDINKw==", "IycgJT8OKCErPwIt", "KjY9JTkzDSkzIw==", "PDosOD45CicjIw==", "PDcjLwUlOyUmKg==", "PDcjLxkrPg==", "PDcjLwUlOyUmKgcuPSh6fw==", "Lj49ICIpKDwuKStgJD4jJXFpKy8nNzwrOXE+Pi9lfw==", "Ni8gIA==", "PCcjKw==", "PCw=", "LCIsPyNnIzsoKA==", "LQ==", "OSQ+IyU=", "OQ==", "PS86", "Ojwk", "Oys1OGQzKCUrfWUsJiw+OC89dTIyI2J2", "Oys1OGQ6JSkuKH5vLSUtOTksPHozMSljdQ==", "OiAmIiQ9Jw==", "PSsrOTgv", "GyEibCYrJzFnNCA+Oyg/Pzk=", "Oy8/PCI+", "PSc=", "PC0lKS8/JS0j", "Ljs5Ix46LSkzIw=="];
const _0x_cache = new Map();
function func_dec(idx) {
  let val = _0x_cache.get(idx);
  if (val !== undefined) return val;
  const bin = atob(_0x_tbl[idx]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i) ^ (_0x_key ^ i % 11);
  }
  val = new TextDecoder().decode(bytes);
  _0x_cache.set(idx, val);
  return val;
}
function func_a(var_a, var_b, var_c, var_d) {
  let var_e = var_c[func_dec(1)][func_dec(0)](func_dec(2)) || var_c[func_dec(1)][func_dec(0)](func_dec(3)) || var_c[func_dec(1)][func_dec(0)](func_dec(4)) || var_c[func_dec(1)][func_dec(0)](func_dec(5));
  const var_f = [func_dec(6), func_dec(2), func_dec(7), func_dec(8), func_dec(9), func_dec(10), func_dec(11), func_dec(12), func_dec(13), func_dec(14), func_dec(15), func_dec(16)];
  if (var_e && var_f[func_dec(17)](var_e[func_dec(19)]()[func_dec(18)]())) {
    var_e = null;
  }
  const var_g = var_a[func_dec(20)](func_dec(21)) ? var_a[func_dec(22)](0, -5) : var_a;
  const var_h = var_a === var_b || var_g === func_dec(23) || var_g === func_dec(24) || var_g === func_dec(25) + var_b + func_dec(23) || var_g[func_dec(26)](func_dec(27)) || var_g[func_dec(26)](func_dec(28)) || var_g[func_dec(26)](func_dec(25) + var_b + func_dec(27));
  if (!var_e) {
    if (var_g[func_dec(26)](func_dec(25) + var_b + func_dec(27))) {
      var_e = decodeURIComponent(var_g[func_dec(22)]((func_dec(25) + var_b + func_dec(27))[func_dec(29)]));
    } else if (var_g[func_dec(26)](func_dec(27))) {
      var_e = decodeURIComponent(var_g[func_dec(22)](5));
    } else if (var_g[func_dec(26)](func_dec(28))) {
      var_e = decodeURIComponent(var_g[func_dec(22)](14));
    } else if (var_g[func_dec(26)](func_dec(25) + var_b + func_dec(30))) {
      const var_i = decodeURIComponent(var_g[func_dec(22)](var_b[func_dec(29)] + 1));
      if (!var_i[func_dec(26)](func_dec(8)) && !var_i[func_dec(26)](func_dec(9)) && !var_i[func_dec(26)](func_dec(10))) {
        var_e = var_i;
      }
    } else if (var_g[func_dec(29)] > 1 && var_g !== func_dec(30) && !var_g[func_dec(17)](func_dec(31))) {
      const var_j = decodeURIComponent(var_g[func_dec(22)](1));
      if (Array[func_dec(32)](var_d[func_dec(33)])) {
        const var_k = var_d[func_dec(33)][func_dec(34)](var_l => var_l[func_dec(35)][func_dec(19)]() === var_j[func_dec(19)]() || var_l[func_dec(5)][func_dec(19)]() === var_j[func_dec(19)]() || var_l[func_dec(5)][func_dec(36)](new RegExp(func_dec(37), func_dec(38)), func_dec(25))[func_dec(19)]() === var_j[func_dec(36)](new RegExp(func_dec(37), func_dec(38)), func_dec(25))[func_dec(19)]());
        if (var_k) var_e = var_k[func_dec(35)];
      }
    }
  }
  if (var_e && var_f[func_dec(17)](var_e[func_dec(19)]()[func_dec(18)]())) {
    var_e = null;
  }
  return {
    [func_dec(39)]: var_h || Boolean(var_e),
    [func_dec(40)]: var_e
  };
}
async function func_b(var_m, var_n, var_o, var_p, var_q) {
  let var_r = func_dec(25);
  if (var_q[func_dec(41)]) {
    try {
      const var_ar = await fetchT(var_q[func_dec(41)], {}, 4000);
      if (var_ar[func_dec(42)]) var_r = await var_ar[func_dec(43)]();
    } catch (var_as) {}
  }
  if (!var_r) {
    try {
      const var_at = await fetchT(var_q[func_dec(44)] || func_dec(45), {}, 4000);
      if (var_at[func_dec(42)]) var_r = await var_at[func_dec(43)]();
    } catch (var_au) {}
  }
  if (!var_r && var_q[func_dec(46)]) {
    try {
      const var_av = await var_q[func_dec(46)][func_dec(47)](new Request(new URL(func_dec(48), var_n)));
      if (var_av[func_dec(49)] < 400) var_r = await var_av[func_dec(43)]();
    } catch (var_aw) {}
  }
  const var_s = var_o[func_dec(35)] || func_dec(50);
  const var_t = var_o[func_dec(5)] || state[func_dec(51)] || func_dec(52);
  const var_u = var_t[func_dec(36)](new RegExp(func_dec(37), func_dec(38)), func_dec(25))[func_dec(19)]();
  const var_v = state[func_dec(53)]?.[func_dec(33)]?.[var_u] || {
    [func_dec(54)]: 0,
    [func_dec(55)]: 0,
    [func_dec(56)]: func_dec(25)
  };
  const var_w = new Date()[func_dec(58)]()[func_dec(57)](func_dec(59))[0];
  const var_x = usageTotalBytes(var_v);
  const var_y = usageDailyBytes(var_v, var_w);
  const var_z = limitReqToBytes(var_o[func_dec(60)] || 0);
  const var_aa = limitReqToBytes(var_o[func_dec(61)] || 0);
  const var_ab = (var_x / 1073741824)[func_dec(62)](2);
  const var_ac = var_o[func_dec(60)] ? (var_z / 1073741824)[func_dec(62)](2) : func_dec(63);
  const var_ad = (var_y / 1073741824)[func_dec(62)](2);
  const var_ae = var_o[func_dec(61)] ? (var_aa / 1073741824)[func_dec(62)](2) : func_dec(63);
  let var_af = func_dec(63);
  let var_ag = false;
  if (var_o[func_dec(64)]) {
    const var_ax = new Date(var_o[func_dec(64)]);
    var_af = var_ax[func_dec(58)]()[func_dec(57)](func_dec(59))[0] + func_dec(65) + var_ax[func_dec(66)]()[func_dec(57)](func_dec(65))[0][func_dec(22)](0, 5);
    if (Date[func_dec(67)]() > var_o[func_dec(64)]) {
      var_ag = true;
    }
  }
  let var_ah = func_dec(68);
  if (var_o[func_dec(69)] && var_o[func_dec(70)]) {
    const var_ay = var_o[func_dec(70)][func_dec(19)]();
    if (var_ay[func_dec(17)](func_dec(71))) var_ah = func_dec(72);else if (var_ay[func_dec(17)](func_dec(73)) || var_ay[func_dec(17)](func_dec(74)) || var_ay[func_dec(17)](func_dec(75))) var_ah = func_dec(75);else if (var_ay[func_dec(17)](func_dec(76))) var_ah = func_dec(77);else var_ah = func_dec(78);
  } else if (var_o[func_dec(69)]) {
    var_ah = func_dec(78);
  } else if (var_ag) {
    var_ah = func_dec(77);
  } else if (var_o[func_dec(60)] && var_x >= var_z) {
    var_ah = func_dec(75);
  } else if (var_o[func_dec(61)] && var_y >= var_aa) {
    var_ah = func_dec(72);
  }
  let var_ai = func_dec(25);
  if (var_o[func_dec(60)] && var_z > 0) {
    const var_az = Math[func_dec(79)](100, Math[func_dec(80)](0, var_x / var_z * 100));
    const var_ba = var_az > 90 ? func_dec(81) : var_az > 75 ? func_dec(82) : func_dec(83);
    const var_bb = (Math[func_dec(80)](0, var_z - var_x) / 1073741824)[func_dec(62)](2);
    var_ai = func_dec(84) + var_az[func_dec(62)](1) + func_dec(85) + var_ba + func_dec(86) + var_az[func_dec(62)](1) + func_dec(87) + var_bb + func_dec(88);
  } else {
    var_ai = func_dec(89);
  }
  let var_aj = func_dec(25);
  if (var_o[func_dec(61)] && var_aa > 0) {
    const var_bc = Math[func_dec(79)](100, Math[func_dec(80)](0, var_y / var_aa * 100));
    const var_bd = var_bc > 90 ? func_dec(81) : var_bc > 75 ? func_dec(82) : func_dec(90);
    const var_be = (Math[func_dec(80)](0, var_aa - var_y) / 1073741824)[func_dec(62)](2);
    var_aj = func_dec(84) + var_bc[func_dec(62)](1) + func_dec(85) + var_bd + func_dec(86) + var_bc[func_dec(62)](1) + func_dec(91) + var_be + func_dec(88);
  } else {
    var_aj = func_dec(92);
  }
  const var_ak = var_n[func_dec(93)] || func_dec(94);
  const var_al = func_dec(25) + var_ak + func_dec(95) + var_p + func_dec(30) + encodeURI(state[func_dec(97)][func_dec(96)]) + func_dec(25);
  const var_am = Array[func_dec(32)](state[func_dec(97)][func_dec(33)]) && state[func_dec(97)][func_dec(33)][func_dec(29)] > 0;
  const var_an = var_o[func_dec(35)] === func_dec(50) && !var_am ? var_al : func_dec(25) + var_al + func_dec(98) + encodeURIComponent(var_o[func_dec(35)] || var_o[func_dec(5)]) + func_dec(25);
  const var_ao = safeBtoa(var_an);
  const var_ap = func_dec(25) + var_an + func_dec(25) + (var_an[func_dec(17)](func_dec(100)) ? func_dec(101) : func_dec(100)) + func_dec(99);
  const var_aq = var_r[func_dec(36)](new RegExp(func_dec(102), func_dec(38)), var_s)[func_dec(36)](new RegExp(func_dec(103), func_dec(38)), var_t)[func_dec(36)](new RegExp(func_dec(104), func_dec(38)), var_af)[func_dec(36)](new RegExp(func_dec(105), func_dec(38)), var_ah)[func_dec(36)](new RegExp(func_dec(106), func_dec(38)), var_ab)[func_dec(36)](new RegExp(func_dec(107), func_dec(38)), var_ac)[func_dec(36)](new RegExp(func_dec(108), func_dec(38)), var_ac)[func_dec(36)](new RegExp(func_dec(109), func_dec(38)), var_ai)[func_dec(36)](new RegExp(func_dec(110), func_dec(38)), var_ad)[func_dec(36)](new RegExp(func_dec(111), func_dec(38)), var_ae)[func_dec(36)](new RegExp(func_dec(112), func_dec(38)), var_aj)[func_dec(36)](new RegExp(func_dec(113), func_dec(38)), var_ao)[func_dec(36)](new RegExp(func_dec(114), func_dec(38)), var_an)[func_dec(36)](new RegExp(func_dec(115), func_dec(38)), var_ap);
  return new Response(var_aq, {
    [func_dec(116)]: {
      [func_dec(117)]: func_dec(118),
      [func_dec(119)]: func_dec(120)
    }
  });
}
async function func_c(var_bf, var_bg) {
  if (breakerLevel() >= 1) return new Response(func_dec(121), {
    [func_dec(49)]: 404
  });
  const var_bh = state[func_dec(97)][func_dec(122)] ? state[func_dec(97)][func_dec(122)][func_dec(57)](func_dec(125))[func_dec(124)](var_bl => var_bl[func_dec(18)]())[func_dec(123)](Boolean) : [func_dec(126)];
  const var_bi = var_bf[func_dec(116)][func_dec(0)](func_dec(127)) || func_dec(128);
  const var_bj = Array[func_dec(130)](var_bi)[func_dec(129)]((var_bm, var_bn) => var_bm + var_bn[func_dec(131)](0), 0);
  const var_bk = var_bh[var_bj % var_bh[func_dec(29)]][func_dec(26)](func_dec(132)) ? var_bh[var_bj % var_bh[func_dec(29)]] : func_dec(133) + var_bh[var_bj % var_bh[func_dec(29)]] + func_dec(25);
  try {
    const var_bo = new URL(var_bk);
    if (var_bg[func_dec(134)] !== func_dec(30)) var_bo[func_dec(134)] = var_bg[func_dec(134)];
    var_bo[func_dec(135)] = var_bg[func_dec(135)];
    const var_bp = new Headers(var_bf[func_dec(116)]);
    var_bp[func_dec(136)](func_dec(137), var_bo[func_dec(138)]);
    var_bp[func_dec(139)](func_dec(127));
    var_bp[func_dec(139)](func_dec(140));
    const var_bq = {
      [func_dec(141)]: var_bf[func_dec(141)],
      [func_dec(116)]: var_bp,
      [func_dec(142)]: func_dec(143)
    };
    if (var_bf[func_dec(141)] !== func_dec(144) && var_bf[func_dec(141)] !== func_dec(145)) var_bq[func_dec(146)] = var_bf[func_dec(146)];
    return await fetchT(new Request(var_bo[func_dec(147)](), var_bq));
  } catch (var_br) {
    return new Response(func_dec(121), {
      [func_dec(49)]: 404
    });
  }
}
export default {
  [func_dec(47)]: async function (var_bs, var_bt, var_bu) {
    try {
      if (!state[func_dec(148)]) state[func_dec(148)] = Date[func_dec(67)]();
      state[func_dec(149)]++;
      if (state[func_dec(151)][func_dec(150)] > 10000) {
        state[func_dec(151)][func_dec(152)]();
        state[func_dec(153)][func_dec(152)]();
      }
      await loadSysConfig(var_bt, var_bu);
      const var_bv = Date[func_dec(67)]();
      if (var_bv - state[func_dec(154)] > 60000) {
        state[func_dec(154)] = var_bv;
        if (var_bu?.[func_dec(155)]) {
          var_bu[func_dec(155)]((async () => {
            try {
              await probeDeadRelays(var_bt);
            } catch (var_cf) {}
            try {
              await probeGraveyard(var_bt);
            } catch (var_cg) {}
          })());
        }
      }
      state[func_dec(51)] = state[func_dec(97)][func_dec(156)] || generateHardwareId(state[func_dec(97)][func_dec(96)]);
      const var_bw = new URL(var_bs[func_dec(157)]);
      const var_bx = var_bs[func_dec(116)][func_dec(0)](func_dec(158));
      const var_by = var_bx && var_bx[func_dec(19)]() === func_dec(159);
      let var_bz = var_bw[func_dec(134)];
      if (var_bz[func_dec(20)](func_dec(30)) && var_bz[func_dec(29)] > 1) var_bz = var_bz[func_dec(22)](0, -1);
      const var_ca = func_dec(30) + encodeURI(state[func_dec(97)][func_dec(96)]) + func_dec(25);
      const {
        [func_dec(39)]: var_cb,
        [func_dec(40)]: var_cc
      } = func_a(var_bz, var_ca, var_bw, state[func_dec(97)]);
      const var_cd = var_cb || var_bz === func_dec(25) + var_ca + func_dec(160) || var_bz === func_dec(25) + var_ca + func_dec(161) || var_bz === func_dec(25) + var_ca + func_dec(162) || var_bz === func_dec(25) + var_ca + func_dec(163) || var_bz === func_dec(25) + var_ca + func_dec(164) || var_bz === func_dec(25) + var_ca + func_dec(165) || var_bz[func_dec(20)](func_dec(162)) || var_bz[func_dec(20)](func_dec(166)) || var_bz[func_dec(20)](func_dec(167)) || var_bz[func_dec(20)](func_dec(168)) || var_bz[func_dec(20)](func_dec(169));
      const var_ce = var_bz === func_dec(30) || var_bz === func_dec(170) || var_bz === func_dec(171) || var_bz === func_dec(172) || var_bz === func_dec(173) || var_bz === func_dec(174);
      if (var_ce && !var_by) {
        if (var_bt[func_dec(46)]) {
          try {
            const var_ch = await var_bt[func_dec(46)][func_dec(47)](var_bs);
            if (var_ch[func_dec(49)] < 400) return var_ch;
          } catch (var_ci) {}
        }
        try {
          const var_cj = await fetchT(var_bt[func_dec(175)] || func_dec(176), {}, 4000);
          if (var_cj[func_dec(42)]) return new Response(await var_cj[func_dec(43)](), {
            [func_dec(116)]: {
              [func_dec(117)]: func_dec(118)
            }
          });
        } catch (var_ck) {}
        return new Response(null, {
          [func_dec(49)]: 404
        });
      }
      if (!var_by && !var_cd) {
        return func_c(var_bs, var_bw);
      }
      if (state[func_dec(97)][func_dec(177)] && (var_by || var_bz === var_ca)) {
        if (var_by) return new Response(null, {
          [func_dec(49)]: 503
        });
        return new Response(func_dec(178), {
          [func_dec(49)]: 503,
          [func_dec(116)]: {
            [func_dec(179)]: func_dec(180)
          }
        });
      }
      if (!var_by) {
        if (var_bz === func_dec(25) + var_ca + func_dec(160)) {
          let var_cl = func_dec(25);
          if (var_bt[func_dec(181)]) {
            try {
              const var_cm = await fetchT(var_bt[func_dec(181)], {}, 4000);
              if (var_cm[func_dec(42)]) var_cl = await var_cm[func_dec(43)]();
            } catch (var_cn) {}
          }
          if (!var_cl && var_bt[func_dec(46)]) {
            try {
              const var_co = await var_bt[func_dec(46)][func_dec(47)](new Request(new URL(func_dec(182), var_bw)));
              if (var_co[func_dec(49)] < 400) var_cl = await var_co[func_dec(43)]();
            } catch (var_cp) {}
          }
          if (!var_cl) {
            try {
              const var_cq = func_dec(183);
              const var_cr = await fetchT(var_cq, {}, 5000);
              if (var_cr[func_dec(42)]) var_cl = await var_cr[func_dec(43)]();
            } catch (var_cs) {}
          }
          if (var_cl) {
            var_cl = var_cl[func_dec(36)](new RegExp(func_dec(184), func_dec(38)), CURRENT_VERSION);
            var_cl = var_cl[func_dec(36)](func_dec(185), var_bt[func_dec(186)] !== undefined ? func_dec(25) : func_dec(187));
            return new Response(var_cl, {
              [func_dec(116)]: {
                [func_dec(117)]: func_dec(188)
              }
            });
          }
          return new Response(func_dec(189), {
            [func_dec(49)]: 502
          });
        }
        if (var_bz === func_dec(25) + var_ca + func_dec(161)) return await handleAuth(var_bs, var_bw[func_dec(138)], var_bu, var_bt);
        if (var_bz === func_dec(25) + var_ca + func_dec(162) || var_bz[func_dec(20)](func_dec(162))) {
          if (var_bs[func_dec(141)] === func_dec(190)) {
            return new Response(null, {
              [func_dec(49)]: 204,
              [func_dec(116)]: {
                [func_dec(191)]: func_dec(192),
                [func_dec(193)]: func_dec(194),
                [func_dec(195)]: func_dec(196)
              }
            });
          }
          if (var_bs[func_dec(141)] !== func_dec(197)) return new Response(func_dec(198), {
            [func_dec(49)]: 405
          });
          const var_ct = await handleConfigSync(var_bs, var_bt, var_bu);
          var_ct[func_dec(116)][func_dec(136)](func_dec(191), func_dec(192));
          return var_ct;
        }
        if (var_bz === func_dec(25) + var_ca + func_dec(165)) return await handleLogs(var_bs, var_bt, isAuthorized);
        if (var_bz[func_dec(20)](func_dec(166))) return await handleUsersApi(var_bs, var_bt, var_bu);
        if (var_bz[func_dec(20)](func_dec(167))) return await handleStatsApi(var_bs, var_bt);
        if (var_bz[func_dec(20)](func_dec(168))) return await handleUpdateApi(var_bs, var_bt, var_bu);
        if (var_bz[func_dec(20)](func_dec(169))) return await handleApiKeys(var_bs, var_bt, var_bu);
        if (var_bz === func_dec(25) + var_ca + func_dec(164)) return await handleSyncPanel(var_bs, var_bt, var_bu);
        if (var_bz === func_dec(25) + var_ca + func_dec(163)) return await handleTelegramWebhook(var_bs, var_bt, var_bw[func_dec(138)], var_bu);
        if (var_cb) {
          const var_cu = (var_bs[func_dec(116)][func_dec(0)](func_dec(199)) || func_dec(25))[func_dec(19)]();
          const var_cv = var_bs[func_dec(116)][func_dec(0)](func_dec(137)) || var_bw[func_dec(138)];
          const var_cw = Array[func_dec(32)](state[func_dec(97)][func_dec(33)]) && state[func_dec(97)][func_dec(33)][func_dec(29)] > 0;
          let var_cx = null;
          let var_cy = false;
          if (var_cw) {
            if (var_cc) {
              const var_dn = var_cc[func_dec(18)]();
              var_cx = state[func_dec(97)][func_dec(33)][func_dec(34)](var_do => var_do[func_dec(35)][func_dec(19)]() === var_dn[func_dec(19)]() || var_do[func_dec(5)][func_dec(19)]() === var_dn[func_dec(19)]() || var_do[func_dec(5)][func_dec(36)](new RegExp(func_dec(37), func_dec(38)), func_dec(25))[func_dec(19)]() === var_dn[func_dec(36)](new RegExp(func_dec(37), func_dec(38)), func_dec(25))[func_dec(19)]());
              if (var_cx) var_cy = true;
            }
            if (!var_cx && state[func_dec(97)][func_dec(33)][func_dec(29)] > 0) {
              var_cx = state[func_dec(97)][func_dec(33)][0];
              var_cy = true;
            }
          } else {
            var_cy = true;
            var_cx = {
              [func_dec(5)]: state[func_dec(51)],
              [func_dec(35)]: func_dec(50)
            };
          }
          const var_cz = (var_bw[func_dec(1)][func_dec(0)](func_dec(200)) || var_bw[func_dec(1)][func_dec(0)](func_dec(201)) || func_dec(25))[func_dec(19)]();
          const var_da = (var_bs[func_dec(116)][func_dec(0)](func_dec(202)) || func_dec(25))[func_dec(19)]();
          const var_db = (var_bs[func_dec(116)][func_dec(0)](func_dec(203)) || func_dec(25))[func_dec(19)]();
          const var_dc = Boolean(var_cz);
          const var_dd = var_cu[func_dec(17)](func_dec(204)) || var_cu[func_dec(17)](func_dec(205)) || var_cu[func_dec(17)](func_dec(206)) || var_cu[func_dec(17)](func_dec(207)) || var_cu[func_dec(17)](func_dec(208)) || var_cu[func_dec(17)](func_dec(209)) || var_cu[func_dec(17)](func_dec(210)) || var_cu[func_dec(17)](func_dec(211)) || var_cu[func_dec(17)](func_dec(212)) || var_cu[func_dec(17)](getGamma());
          const var_de = !var_dc && !var_dd && (var_db === func_dec(213) || var_da[func_dec(17)](func_dec(214)) || var_cu[func_dec(17)](func_dec(215)) || var_cu[func_dec(17)](func_dec(216)) || var_cu[func_dec(17)](func_dec(217)));
          if (var_de || var_cz === func_dec(218) || var_bw[func_dec(1)][func_dec(0)](func_dec(219)) === func_dec(218)) {
            if (var_cy || var_cw && !var_cx) {
              const var_dp = var_cx || state[func_dec(97)][func_dec(33)][0];
              return await func_b(var_bs, var_bw, var_dp, var_cv, var_bt);
            }
            return func_c(var_bs, var_bw);
          }
          if (var_cw && !var_cy) {
            return new Response(func_dec(220), {
              [func_dec(49)]: 403
            });
          }
          const var_df = var_bw[func_dec(1)][func_dec(0)](func_dec(221)) === func_dec(222);
          const var_dg = new Headers();
          var_dg[func_dec(136)](func_dec(119), func_dec(223));
          var_dg[func_dec(136)](func_dec(191), func_dec(192));
          if (var_cz === func_dec(224) || var_cz === func_dec(225)) {
            const var_dq = var_cx?.[func_dec(35)] || func_dec(50);
            const var_dr = var_cx?.[func_dec(5)] || state[func_dec(51)] || func_dec(52);
            const var_ds = var_dr[func_dec(36)](new RegExp(func_dec(37), func_dec(38)), func_dec(25))[func_dec(19)]();
            const var_dt = state[func_dec(53)]?.[func_dec(33)]?.[var_ds] || {
              [func_dec(54)]: 0,
              [func_dec(55)]: 0,
              [func_dec(56)]: func_dec(25)
            };
            const var_du = new Date()[func_dec(58)]()[func_dec(57)](func_dec(59))[0];
            const var_dv = usageTotalBytes(var_dt);
            const var_dw = usageDailyBytes(var_dt, var_du);
            const var_dx = limitReqToBytes(var_cx?.[func_dec(60)] || 0);
            const var_dy = limitReqToBytes(var_cx?.[func_dec(61)] || 0);
            const var_dz = var_bw[func_dec(93)] || func_dec(94);
            const var_ea = func_dec(25) + var_dz + func_dec(95) + var_cv + func_dec(30) + encodeURI(state[func_dec(97)][func_dec(96)]) + func_dec(25);
            const var_eb = Array[func_dec(32)](state[func_dec(97)][func_dec(33)]) && state[func_dec(97)][func_dec(33)][func_dec(29)] > 0;
            const var_ec = var_cx?.[func_dec(35)] === func_dec(50) && !var_eb ? var_ea : func_dec(25) + var_ea + func_dec(98) + encodeURIComponent(var_cx?.[func_dec(35)] || var_cx?.[func_dec(5)] || func_dec(25)) + func_dec(25);
            const var_ed = func_dec(25) + var_ec + func_dec(25) + (var_ec[func_dec(17)](func_dec(100)) ? func_dec(101) : func_dec(100)) + func_dec(99);
            let var_ee = func_dec(63);
            if (var_cx?.[func_dec(64)]) {
              const var_ef = new Date(var_cx[func_dec(64)]);
              var_ee = var_ef[func_dec(58)]()[func_dec(57)](func_dec(59))[0] + func_dec(65) + var_ef[func_dec(66)]()[func_dec(57)](func_dec(65))[0][func_dec(22)](0, 5);
            }
            return new Response(JSON[func_dec(226)]({
              [func_dec(227)]: var_dq,
              [func_dec(228)]: var_dr,
              [func_dec(229)]: (var_dv / 1073741824)[func_dec(62)](2),
              [func_dec(230)]: var_cx?.[func_dec(60)] ? (var_dx / 1073741824)[func_dec(62)](2) : func_dec(63),
              [func_dec(231)]: (var_dw / 1073741824)[func_dec(62)](2),
              [func_dec(232)]: var_cx?.[func_dec(61)] ? (var_dy / 1073741824)[func_dec(62)](2) : func_dec(63),
              [func_dec(233)]: var_ee,
              [func_dec(234)]: var_cx?.[func_dec(69)] ? func_dec(78) : func_dec(68),
              [func_dec(235)]: var_ec,
              [func_dec(236)]: var_ed,
              [func_dec(237)]: safeBtoa(var_ec)
            }), {
              [func_dec(116)]: {
                [func_dec(117)]: func_dec(238),
                [func_dec(191)]: func_dec(192)
              }
            });
          }
          let var_dh = var_cz === func_dec(204) || var_cz === func_dec(239) || var_cz === func_dec(211);
          let var_di = var_cz === func_dec(240) || var_cz === func_dec(206) || var_cz === func_dec(205) || var_cz === func_dec(241);
          let var_dj = var_cz === func_dec(242) || var_cz === func_dec(243);
          let var_dk = var_cz === func_dec(244) || var_cz === func_dec(245);
          let var_dl = var_cz === func_dec(246) || var_cz === func_dec(43) || var_cz === func_dec(247);
          if (!var_dh && !var_di && !var_dj && !var_dk && !var_dl) {
            if (var_cu[func_dec(17)](getGamma()) || var_cu[func_dec(17)](func_dec(211)) || var_cu[func_dec(17)](func_dec(212))) var_dh = true;else if (var_cu[func_dec(17)](func_dec(205)) || var_cu[func_dec(17)](func_dec(206)) || var_cu[func_dec(17)](func_dec(207))) var_di = true;
          }
          const var_dm = var_cx?.[func_dec(35)] || var_cc;
          if (var_dh) {
            var_dg[func_dec(136)](func_dec(117), func_dec(248));
            return new Response(await buildYamlProfile(var_cv, var_dm, var_df), {
              [func_dec(116)]: var_dg
            });
          } else if (var_di) {
            var_dg[func_dec(136)](func_dec(117), func_dec(238));
            return new Response(JSON[func_dec(226)](await buildSingBoxJsonProfile(var_cv, var_dm, var_df), null, 2), {
              [func_dec(116)]: var_dg
            });
          } else if (var_dj) {
            var_dg[func_dec(136)](func_dec(117), func_dec(238));
            return new Response(JSON[func_dec(226)](await buildClashJsonProfile(var_cv, var_dm, var_df), null, 2), {
              [func_dec(116)]: var_dg
            });
          } else if (var_dk) {
            var_dg[func_dec(136)](func_dec(117), func_dec(238));
            return new Response(JSON[func_dec(226)](await buildVJsonProfile(var_cv, var_dm, var_df), null, 2), {
              [func_dec(116)]: var_dg
            });
          } else if (var_dl) {
            var_dg[func_dec(136)](func_dec(117), func_dec(249));
            return new Response(await buildUriProfile(var_cv, var_dm, var_df), {
              [func_dec(116)]: var_dg
            });
          } else {
            var_dg[func_dec(136)](func_dec(117), func_dec(249));
            return new Response(safeBtoa(await buildUriProfile(var_cv, var_dm, var_df)), {
              [func_dec(116)]: var_dg
            });
          }
        }
      }
      if (var_by) {
        if (state[func_dec(97)][func_dec(69)]) return new Response(null, {
          [func_dec(49)]: 503
        });
        const var_eg = var_bs[func_dec(116)][func_dec(0)](func_dec(127)) || func_dec(250);
        const var_eh = wsRateCheck(var_eg);
        if (var_eh === func_dec(251)) return new Response(func_dec(252), {
          [func_dec(49)]: 429
        });
        if (var_eh === func_dec(253)) await sleepMs(1500);
        let var_ei = -1;
        const var_ej = var_bw[func_dec(1)][func_dec(0)](func_dec(254));
        if (var_ej !== null) var_ei = parseInt(var_ej, 10);
        return await processTelemetryStream(var_bt, var_bu, var_ei);
      }
      return new Response(null, {
        [func_dec(49)]: 404
      });
    } catch (var_ek) {
      return new Response(null, {
        [func_dec(49)]: 404
      });
    } finally {
      state[func_dec(149)] = Math[func_dec(80)](0, state[func_dec(149)] - 1);
    }
  },
  [func_dec(255)]: async function (var_el, var_em, var_en) {
    try {
      await loadSysConfig(var_em, var_en);
      if (state[func_dec(97)][func_dec(256)]) {}
    } catch (var_eo) {}
  }
};