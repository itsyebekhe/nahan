// @ts-nocheck
import { state, SYSTEM_DEFAULTS, CACHE_TTL_CONFIG, CACHE_TTL_USAGE, CACHE_TTL_BACKUP_IP, NAHAN_RUNNER_LEASE_TTL_MS } from "./config.js";
const _0x_key = 79;
const _0x_tbl = ["BgEZEw8I", "Cww=", "BgEZEw8IFgEJDxEGDwEFEQ8N", "PTsj", "PzwoPCo4LA==", "DBwIDR8PaRwGBAkKbgQKawQGHGcDHQYdGR9rIT8XNDIqPSttZCAvMGgTAx0bbh0eAgcIGh5mDgoXYWw9KyU9ImYRChYZZQ==", "PSs+OSc+Og==", "LiIh", "LScjKA==", "HAsBCQgeaT4mKjAqbgseBAdpIzEZNjshPylrHQENFQNlJCs0bHZqdg==", "IysjKz8i", "OS8hOS4=", "BgAeCRkeaQEJEgpvJTsTOD4mOiJmbSQrNGBrPCgkMiNsbxgMAB4PGmhveWlvcWRsBARpCwgIAwMHDhhjISwxbmYBAG4YHA8LHQ1nFQAbbjstJz8sdSI+JiM7KSkvZD8pKzMg", "PDc+EyglJy4uIQ==", "PDc+DyQkLyEgBSQsJigYIics", "PDc+Ez45KC8i", "PDc+GTgrLi0EJyYnKxklJi8=", "LS8uJz46FiE3", "LS8uJz46ADgEJyYnKxklJi8=", "K39gOSUrPykuKiQtIig=", "IS8lLSVnOy0rJzw=", "IS8lLSUVJSckLX8=", "IS8lLSUVOz0pKCA9ESEtOD4W", "JSEv", "ISE6", "Gh4JDR8PaSMxGTY7IT8paxkMHGcwJCM7KHF0ah4AAhQAbyUoNXZ1aQkJAmUMDx4YYzwoJDIjZQ4dbQUFHgwPAhRsc3E=", "Iis5LQ==", "LCYsIiwvOg==", "IyEuJwAvMA==", "OiA5JSc=", "PC0lKS8/JS0MIzw=", "BgAeCRkeaQcVZgwIAAIeDmoABhMJZSQ4Ej8/JTstby0gNmI7LSc/LGFnEAQDGwgfY3Vld24=", "KSc/Pz8=", "HAsBCQgeaT4mKjAqbgseBAdpIzEZNjshPylrHQENFQNlJCs0cXQ=", "BgAeCRkeaQEJEgpvJTsTOD4mOiJuLio3YToqJjwtbmYTDgIYCRhidmR4b2UAAG0PBAQPBA4FEWclKDViag0HZxMVCw8ZCWsZDBxnMCQjOyhxLjIqJDIiICtgOy0nPyw=", "Gh4JDR8PaSMxGTY7IT8paxkMHGcwJCM7KHF0ah4AAhQAbyUoNXZ1aQkJAmU5LyE5Lnd2", "CwsBCR8PaQ4VCQhvJTsTOD4mOiJmEgcLHwlrISwxenllDgAJbD0rJT0ie3o=", "PCIsOi4EJiwiNQ==", "OzwkIQ==", "IycjJy4uGSkpIyk8", "KSchOC44", "Ii89", "PD4hJT8=", "FBI/ECVmchVs", "", "PDcjLwo6IAMiPw==", "KSE/CSopIQ==", "OyEBIzwvOwsmNSA=", "PyE9", "PSs9ICopLA==", "ERUsYTELZBIabX8TYRFj", "YA==", "Dw==", "dQ==", "PCEgKQ==", "Ojwh", "Pzs+JA==", "Lj4kBy4z", "KScjLScmMA==", "LC85LyM=", "OyYoIg==", "PDc+DyQkLyEg", "Py8/Py4=", "PDo/JSUtIC4+", "OC8kOB4kPSEr", "KTsjLz8jJiY=", "PDc+GTgrLi0EJyYnKw==", "Oj0oPjg=", "PSs+Iyc8LA==", "LS8uJz46ADgEJyYnKw==", "LDs+OCQnGy0rJzw=", "HQsBDRIVABg=", "OyEEHwQZPTouKCI=", "PDc+EyclLjs=", "OiA+JCIsPQ==", "Oz0=", "Ozc9KQ==", "Kys5LSIm", "PCIkLy4=", "Iis5JCQu", "HwEeGA==", "JT0iIg==", "PDsuLy45Og==", "PDosOD45", "IyEqPw==", "AAU="];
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
function func_a(var_d) {
  if (var_d && !var_d[func_dec(0)] && var_d[func_dec(1)]) var_d[func_dec(0)] = var_d[func_dec(1)];
  return var_d;
}
async function func_b(var_e) {
  var_e = func_a(var_e);
  if (var_e[func_dec(0)] && !var_e[func_dec(2)]) {
    try {
      await var_e[func_dec(0)][func_dec(4)](func_dec(5))[func_dec(3)]();
      var_e[func_dec(2)] = true;
    } catch (var_f) {
      var_e[func_dec(2)] = true;
    }
  }
}
export { func_b as d1Init };
async function func_c(var_g, var_h) {
  var_g = func_a(var_g);
  if (!var_g || !var_g[func_dec(0)]) return null;
  await func_b(var_g);
  try {
    const {
      [func_dec(6)]: var_i
    } = await var_g[func_dec(0)][func_dec(4)](func_dec(9))[func_dec(8)](var_h)[func_dec(7)]();
    if (var_i && var_i[func_dec(10)] > 0) return var_i[0][func_dec(11)];
  } catch (var_j) {}
  return null;
}
export { func_c as d1Get };
async function func_d(var_k, var_l, var_m) {
  var_k = func_a(var_k);
  if (!var_k || !var_k[func_dec(0)]) return;
  await func_b(var_k);
  try {
    await var_k[func_dec(0)][func_dec(4)](func_dec(12))[func_dec(8)](var_l, var_m)[func_dec(3)]();
  } catch (var_n) {}
}
export { func_d as d1Put };
async function func_e(var_o, var_p, var_q) {
  var_o = func_a(var_o);
  await func_d(var_o, var_p, var_q);
  if (var_p === func_dec(13)) state[func_dec(14)] = 0;else if (var_p === func_dec(15)) state[func_dec(16)] = 0;else if (var_p === func_dec(17)) state[func_dec(18)] = 0;
}
export { func_e as cachedD1Put };
async function func_f(var_r, var_s, var_t) {
  var_r = func_a(var_r);
  if (!var_r || !var_r[func_dec(0)]) throw new Error(func_dec(19));
  await func_b(var_r);
  await var_r[func_dec(0)][func_dec(4)](func_dec(12))[func_dec(8)](var_s, var_t)[func_dec(3)]();
}
export { func_f as d1PutStrict };
async function func_g(var_u, var_v, var_w, var_x = func_dec(20)) {
  var_u = func_a(var_u);
  const var_y = func_dec(21) + String(var_x || func_dec(20));
  const var_z = func_dec(22) + String(var_v || func_dec(23));
  let var_aa = null;
  try {
    if (!var_u || !var_u[func_dec(0)]) return null;
    const var_ab = Date[func_dec(24)]();
    const var_ac = var_ab + NAHAN_RUNNER_LEASE_TTL_MS;
    try {
      const var_ae = await var_u[func_dec(0)][func_dec(4)](func_dec(25))[func_dec(8)](String(var_ac), var_y, var_ab)[func_dec(3)]();
      if (var_ae && var_ae[func_dec(26)] && var_ae[func_dec(26)][func_dec(27)] > 0) var_aa = {
        [func_dec(28)]: var_y,
        [func_dec(29)]: var_ac,
        [func_dec(30)]: var_z
      };
    } catch (var_af) {}
    if (!var_aa) {
      try {
        const var_ag = await var_u[func_dec(0)][func_dec(4)](func_dec(31))[func_dec(8)](var_y, String(var_ac))[func_dec(3)]();
        if (var_ag && var_ag[func_dec(26)] && var_ag[func_dec(26)][func_dec(27)] > 0) var_aa = {
          [func_dec(28)]: var_y,
          [func_dec(29)]: var_ac,
          [func_dec(30)]: var_z
        };
      } catch (var_ah) {}
    }
    if (!var_aa) return null;
    let var_ad = 0;
    try {
      const var_ai = await var_u[func_dec(0)][func_dec(4)](func_dec(33))[func_dec(8)](var_z)[func_dec(32)]();
      var_ad = Number(var_ai && var_ai[func_dec(11)] || 0) || 0;
    } catch (var_aj) {}
    if (var_w > 0 && var_ab - var_ad < var_w) {
      await func_i(var_u, var_aa);
      return null;
    }
    try {
      await var_u[func_dec(0)][func_dec(4)](func_dec(34))[func_dec(8)](var_z, String(var_ab))[func_dec(3)]();
    } catch (var_ak) {
      await func_i(var_u, var_aa);
      return null;
    }
    return var_aa;
  } catch (var_al) {
    try {
      if (var_aa) await func_i(var_u, var_aa);
    } catch (var_am) {}
    return null;
  }
}
export { func_g as acquireNahanRunnerLock };
async function func_h(var_an, var_ao) {
  var_an = func_a(var_an);
  try {
    if (!var_ao || !var_an || !var_an[func_dec(0)]) return false;
    const var_ap = Date[func_dec(24)]() + NAHAN_RUNNER_LEASE_TTL_MS;
    const var_aq = await var_an[func_dec(0)][func_dec(4)](func_dec(35))[func_dec(8)](String(var_ap), var_ao[func_dec(28)], String(var_ao[func_dec(29)]))[func_dec(3)]();
    if (var_aq && var_aq[func_dec(26)] && var_aq[func_dec(26)][func_dec(27)] > 0) {
      var_ao[func_dec(29)] = var_ap;
      return true;
    }
  } catch (var_ar) {}
  return false;
}
export { func_h as refreshNahanRunnerLease };
async function func_i(var_as, var_at) {
  var_as = func_a(var_as);
  try {
    if (var_at && var_as && var_as[func_dec(0)]) {
      await var_as[func_dec(0)][func_dec(4)](func_dec(36))[func_dec(8)](var_at[func_dec(28)], String(var_at[func_dec(29)]))[func_dec(3)]();
    }
  } catch (var_au) {}
}
export { func_i as releaseNahanRunnerLock };
function func_j(var_av) {
  let var_aw = false;
  if (var_av && var_av[func_dec(37)] && var_av[func_dec(37)][func_dec(38)]()[func_dec(10)] > 0) {
    if (!var_av[func_dec(39)]) var_av[func_dec(39)] = [];
    let var_ax = var_av[func_dec(37)][func_dec(42)](new RegExp(func_dec(43), func_dec(44)))[func_dec(41)](var_az => var_az[func_dec(38)]())[func_dec(40)](Boolean);
    let var_ay = var_av[func_dec(45)] || func_dec(44);
    var_ax[func_dec(46)](var_ba => {
      let var_bb = var_ba[func_dec(49)](new RegExp(func_dec(50), func_dec(44)), func_dec(44))[func_dec(42)](func_dec(51))[0][func_dec(42)](func_dec(52))[func_dec(48)]()[func_dec(42)](func_dec(53))[0][func_dec(47)]();
      let var_bc = var_av[func_dec(39)][func_dec(54)](var_bd => {
        if (!var_bd || !var_bd[func_dec(55)]) return false;
        let var_be = var_bd[func_dec(55)][func_dec(49)](new RegExp(func_dec(50), func_dec(44)), func_dec(44))[func_dec(42)](func_dec(51))[0][func_dec(42)](func_dec(52))[func_dec(48)]()[func_dec(42)](func_dec(53))[0][func_dec(47)]();
        return var_be === var_bb;
      });
      if (!var_bc) {
        var_av[func_dec(39)][func_dec(56)]({
          [func_dec(55)]: var_ba,
          [func_dec(57)]: var_ay
        });
        var_aw = true;
      }
    });
    var_av[func_dec(37)] = func_dec(44);
    var_aw = true;
  }
  return var_aw;
}
export { func_j as migrateSlaveNodesToLinkedPanels };
let var_a = null;
let var_b = null;
let var_c = null;
async function func_k(var_bf, var_bg = null) {
  var_bf = func_a(var_bf);
  const var_bh = Date[func_dec(24)]();
  if (var_bf[func_dec(0)]) {
    if (var_bh - state[func_dec(14)] > CACHE_TTL_CONFIG) {
      if (!var_a) {
        var_a = func_c(var_bf, func_dec(13))[func_dec(60)](var_bi => {
          state[func_dec(61)] = {
            ...SYSTEM_DEFAULTS,
            ...(var_bi ? JSON[func_dec(62)](var_bi) : null)
          };
          state[func_dec(14)] = Date[func_dec(24)]();
          if (func_j(state[func_dec(61)])) {
            const var_bj = func_e(var_bf, func_dec(13), JSON[func_dec(63)](state[func_dec(61)]));
            if (var_bg && typeof var_bg[func_dec(64)] === func_dec(65)) {
              var_bg[func_dec(64)](var_bj[func_dec(59)](() => {}));
            } else {
              var_bj[func_dec(59)](() => {});
            }
          }
        })[func_dec(59)](() => {
          state[func_dec(61)] = {
            ...SYSTEM_DEFAULTS
          };
          state[func_dec(14)] = Date[func_dec(24)]();
        })[func_dec(58)](() => {
          var_a = null;
        });
      }
      await var_a;
    }
    if (var_bh - state[func_dec(16)] > CACHE_TTL_USAGE) {
      if (!var_b) {
        var_b = func_c(var_bf, func_dec(15))[func_dec(60)](var_bk => {
          if (var_bk) state[func_dec(66)] = JSON[func_dec(62)](var_bk);else state[func_dec(66)] = {
            [func_dec(67)]: {}
          };
          state[func_dec(16)] = Date[func_dec(24)]();
        })[func_dec(59)](() => {
          state[func_dec(66)] = {
            [func_dec(67)]: {}
          };
          state[func_dec(16)] = Date[func_dec(24)]();
        })[func_dec(58)](() => {
          var_b = null;
        });
      }
      await var_b;
    }
  }
  if (var_bh - state[func_dec(18)] > CACHE_TTL_BACKUP_IP) {
    if (!var_c) {
      var_c = (var_bf[func_dec(0)] ? func_c(var_bf, func_dec(17)) : Promise[func_dec(68)](null))[func_dec(60)](var_bl => {
        state[func_dec(69)] = var_bl;
        state[func_dec(18)] = Date[func_dec(24)]();
      })[func_dec(59)](() => {
        state[func_dec(18)] = Date[func_dec(24)]();
      })[func_dec(58)](() => {
        var_c = null;
      });
    }
    await var_c;
  }
  state[func_dec(61)][func_dec(70)] = state[func_dec(69)] ?? var_bf[func_dec(71)] ?? func_dec(44);
}
export { func_k as loadSysConfig };
async function func_l(var_bm, var_bn, var_bo) {
  var_bm = func_a(var_bm);
  if (!var_bm || !var_bm[func_dec(0)]) return;
  try {
    const var_bp = new Date()[func_dec(72)]();
    let var_bq = [];
    const var_br = await func_c(var_bm, func_dec(73));
    if (var_br) var_bq = JSON[func_dec(62)](var_br);
    var_bq[func_dec(74)]({
      [func_dec(75)]: var_bp,
      [func_dec(76)]: var_bn,
      [func_dec(77)]: var_bo
    });
    if (var_bq[func_dec(10)] > 50) var_bq = var_bq[func_dec(78)](0, 50);
    await func_d(var_bm, func_dec(73), JSON[func_dec(63)](var_bq));
  } catch (var_bs) {}
}
export { func_l as logActivity };
async function func_m(var_bt, var_bu, var_bv) {
  var_bu = func_a(var_bu);
  try {
    if (var_bt[func_dec(79)] === func_dec(80)) {
      const var_bw = await var_bt[func_dec(81)]();
      if (!var_bv(var_bt, var_bw)) {
        return new Response(JSON[func_dec(63)]({
          [func_dec(82)]: false
        }), {
          [func_dec(83)]: 401
        });
      }
      let var_bx = [];
      if (var_bu[func_dec(0)]) {
        const var_by = await func_c(var_bu, func_dec(73));
        if (var_by) var_bx = JSON[func_dec(62)](var_by);
      }
      return new Response(JSON[func_dec(63)]({
        [func_dec(82)]: true,
        [func_dec(84)]: var_bx
      }), {
        [func_dec(83)]: 200
      });
    }
    return new Response(func_dec(85), {
      [func_dec(83)]: 200
    });
  } catch (var_bz) {
    return new Response(JSON[func_dec(63)]({
      [func_dec(82)]: false
    }), {
      [func_dec(83)]: 400
    });
  }
}
export { func_m as handleLogs };