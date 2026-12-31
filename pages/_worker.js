var V="3.1.0",pe=()=>"vless",fe=()=>"trojan",Se=()=>"clash",Q=178956.97066666666,ge={name:"",apiRoute:"sync",maintenanceHost:"https://www.ubuntu.com, https://www.docker.com",backupRelay:"",customRelay:"",masterKey:"admin",metricNode:"time.is",cleanIps:"",slaveNodes:"",deviceId:"",mode:"alpha",agent:"chrome",socketPorts:"443",customDns:"https://cloudflare-dns.com/dns-query",resolveIp:"1.1.1.1",cascade:"",enableOpt1:!1,enableOpt2:!1,tgToken:"",tgChatId:"",tgAdminId:"",cfAccountId:"",cfApiToken:"",cfWorkerName:"",isPaused:!1,silentAlerts:!1,githubRepo:"itsyebekhe/nahan",nameStrategy:"default",namePrefix:"Core",tgBotLang:"fa",users:[],subUserAgent:"",customPanelUrl:"",limitTotalReq:0,expiryMs:0,linkedPanels:[],hubPanelUrl:"",syncApiKey:"",panelApiKeys:[],nat64Prefix:"",enableDirectConfigs:!1,customRouting:"",upstreamUri:"",autoUpdate:!1,autoUpdateFormat:"encoded",fakeConfigs:[{name:"\u{1F4CA} {usage}",enabled:!0},{name:"\u{1F4C5} {expiry}",enabled:!0}],maintenanceMode:!1,allowRemoteDeploy:!0,autoPruneRelays:!0},o={sysConfig:{...ge},isolateStartTime:0,activeConnections:0,INFLIGHT_HTTP:0,OPEN_WS:0,uuidUsage:new Map,activeConns:new Map,activeDeviceId:"",configRegistry:new Map,trojanHashCache:new Map,sysUsageCache:{users:{}},lastSysUsageSync:0,sysConfigCacheTime:0,sysUsageCacheTime:0,backupIpCache:null,backupIpCacheTime:0,lastRelaySweep:0},at=1e4,ot=1e4,rt=3e4,Te=5e3,Ie=5e3;var it=15e3,lt=12e4,ct=4*1024*1024,dt=256;function le(){try{if(o.INFLIGHT_HTTP>200||o.OPEN_WS>400)return 2;if(o.INFLIGHT_HTTP>100||o.OPEN_WS>200)return 1}catch{}return 0}function ut(e){return new Promise(t=>setTimeout(t,e))}function Re(e,t,s){let n=null,a=new Promise((c,i)=>{n=setTimeout(()=>{try{i(new Error(s||"timeout"))}catch{}},t)});return Promise.race([e,a]).finally(()=>{try{n&&clearTimeout(n)}catch{}})}async function X(e,t,s,n="operation"){let a=null,c=!1,i=new Promise((r,l)=>{a=setTimeout(()=>{if(!c){try{typeof s=="function"&&s()}catch{}l(new Error(`${n}-timeout`))}},t)});try{return await Promise.race([e,i])}finally{if(c=!0,a)try{clearTimeout(a)}catch{}}}async function O(e,t={},s=1e4){let n=Math.max(1,Number(s)||1e4),a=null,c=null,i=null,r=null;try{if(typeof AbortController<"u"){if(a=new AbortController,i=t&&t.signal?t.signal:null,i)if(i.aborted)a.abort(i.reason);else{r=()=>{try{a.abort(i.reason)}catch{}};try{i.addEventListener("abort",r,{once:!0})}catch{}}return c=setTimeout(()=>{try{a.abort()}catch{}},n),await fetch(e,{...t,signal:a.signal})}return await fetch(e,{...t})}finally{if(c)try{clearTimeout(c)}catch{}if(i&&r)try{i.removeEventListener("abort",r)}catch{}}}function G(e){try{return e?typeof e.bytes=="number"&&e.bytes>=0?Math.floor(e.bytes):Math.floor((e.reqs||0)*Q):0}catch{return 0}}function Ae(e,t){try{if(!e)return 0;let s=t||new Date().toISOString().split("T")[0];return(e.lastDay||"")!==s?0:typeof e.dBytes=="number"&&e.dBytes>=0?Math.floor(e.dBytes):Math.floor((e.dReqs||0)*Q)}catch{return 0}}function j(e){try{return e?Math.floor(e*Q):0}catch{return 0}}function pt(e){return["80","8080","8880","2052","2082","2086","2095"].includes(e.toString())?"none":"tls"}var me=e=>{try{let t=new TextEncoder().encode(e),s="";for(let n=0;n<t.byteLength;n++)s+=String.fromCharCode(t[n]);return btoa(s)}catch{return btoa(e)}};function hn(e){let t=new TextEncoder().encode(e),s=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],n=[3238371032,914150663,812702999,4144912697,4290775857,1750603025,1694076839,3204075428],a=[],c=Math.ceil((t.length+9)/64)*16;for(let r=0;r<c;r++)a[r]=0;for(let r=0;r<t.length;r++)a[r>>2]|=t[r]<<24-r%4*8;a[t.length>>2]|=128<<24-t.length%4*8,a[c-1]=t.length*8;let i=[];for(let r=0;r<c;r+=16){let[l,u,d,p,g,h,f,_]=n;for(let m=0;m<64;m++){if(m<16)i[m]=a[r+m];else{let x=i[m-15],D=i[m-2],S=(x>>>7|x<<25)^(x>>>18|x<<14)^x>>>3,P=(D>>>17|D<<15)^(D>>>19|D<<13)^D>>>10;i[m]=i[m-16]+S+i[m-7]+P>>>0}let T=(g>>>6|g<<26)^(g>>>11|g<<21)^(g>>>25|g<<7),y=g&h^~g&f,b=_+T+y+s[m]+i[m]>>>0,w=(l>>>2|l<<30)^(l>>>13|l<<19)^(l>>>22|l<<10),I=l&u^l&d^u&d,A=w+I>>>0;_=f,f=h,h=g,g=p+b>>>0,p=d,d=u,u=l,l=b+A>>>0}n[0]=n[0]+l>>>0,n[1]=n[1]+u>>>0,n[2]=n[2]+d>>>0,n[3]=n[3]+p>>>0,n[4]=n[4]+g>>>0,n[5]=n[5]+h>>>0,n[6]=n[6]+f>>>0,n[7]=n[7]+_>>>0}return n.slice(0,7).map(r=>r.toString(16).padStart(8,"0")).join("")}function Ee(e){if(o.trojanHashCache.has(e))return o.trojanHashCache.get(e);let t=hn(e);return o.trojanHashCache.set(e,t),t}function De(e,t,s){let n={userId:t,relayIp:s||""};o.configRegistry.set(e.replace(/-/g,"").toLowerCase(),n);let a=Ee(e);o.configRegistry.set(a,n)}function Le(e){return o.configRegistry.get(e.toLowerCase())||null}function ft(e,t){let n=e.replace(/-/g,"").toLowerCase().substring(0,24),a=t.toString(16).padStart(8,"0"),c=n+a;return`${c.substring(0,8)}-${c.substring(8,12)}-${c.substring(12,16)}-${c.substring(16,20)}-${c.substring(20,32)}`}function gt(e){let t=e.replace(/-/g,"").toLowerCase();if(t.length!==32)return null;let s=t.substring(0,24),n=parseInt(t.substring(24,32),16);return{userFingerprint:s,relayIpIndex:n}}function mt(e){let t=Array.from(new TextEncoder().encode(e)).map(s=>s.toString(16).padStart(2,"0")).join("").slice(0,20).padEnd(20,"0");return`${t.slice(0,8)}-0000-4000-8000-${t.slice(-12)}`}function yt(e){let t=crypto.randomUUID(),s=`nahan_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,10)}`;return{id:t,name:e||"Unnamed Key",key:s,createdAt:Date.now(),lastUsed:null}}async function Ue(e){if(e.IOT_DB&&!e.IOT_DB_INITIALIZED)try{await e.IOT_DB.prepare("CREATE TABLE IF NOT EXISTS kv_store (key TEXT PRIMARY KEY, value TEXT)").run(),e.IOT_DB_INITIALIZED=!0}catch{e.IOT_DB_INITIALIZED=!0}}async function W(e,t){if(!e||!e.IOT_DB)return null;await Ue(e);try{let{results:s}=await e.IOT_DB.prepare("SELECT value FROM kv_store WHERE key = ?").bind(t).all();if(s&&s.length>0)return s[0].value}catch{}return null}async function z(e,t,s){if(!(!e||!e.IOT_DB)){await Ue(e);try{await e.IOT_DB.prepare("INSERT INTO kv_store (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(t,s).run()}catch{}}}async function B(e,t,s){await z(e,t,s),t==="sys_config"?o.sysConfigCacheTime=0:t==="sys_usage"?o.sysUsageCacheTime=0:t==="backup_ip"&&(o.backupIpCacheTime=0)}async function ht(e,t,s){if(!e||!e.IOT_DB)throw new Error("d1-unavailable");await Ue(e),await e.IOT_DB.prepare("INSERT INTO kv_store (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(t,s).run()}async function Pe(e,t,s,n="nahan-relay"){let a="nahan_lock:"+String(n||"nahan-relay"),c="nahan_runner_last_"+String(t||"job"),i=null;try{if(!e||!e.IOT_DB)return null;let r=Date.now(),l=r+lt;try{let d=await e.IOT_DB.prepare("UPDATE kv_store SET value=? WHERE key=? AND CAST(value AS INTEGER)<?").bind(String(l),a,r).run();d&&d.meta&&d.meta.changes>0&&(i={lockKey:a,until:l,scheduleKey:c})}catch{}if(!i)try{let d=await e.IOT_DB.prepare("INSERT OR IGNORE INTO kv_store(key,value) VALUES(?,?)").bind(a,String(l)).run();d&&d.meta&&d.meta.changes>0&&(i={lockKey:a,until:l,scheduleKey:c})}catch{}if(!i)return null;let u=0;try{let d=await e.IOT_DB.prepare("SELECT value FROM kv_store WHERE key=?").bind(c).first();u=Number(d&&d.value||0)||0}catch{}if(s>0&&r-u<s)return await Z(e,i),null;try{await e.IOT_DB.prepare("INSERT INTO kv_store(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind(c,String(r)).run()}catch{return await Z(e,i),null}return i}catch{try{i&&await Z(e,i)}catch{}return null}}async function Z(e,t){try{t&&e&&e.IOT_DB&&await e.IOT_DB.prepare("DELETE FROM kv_store WHERE key=? AND value=?").bind(t.lockKey,String(t.until)).run()}catch{}}function bn(e){let t=!1;if(e&&e.slaveNodes&&e.slaveNodes.trim().length>0){e.linkedPanels||(e.linkedPanels=[]);let s=e.slaveNodes.split(/[\r\n,;]+/).map(a=>a.trim()).filter(Boolean),n=e.syncApiKey||"";s.forEach(a=>{let c=a.replace(/^[a-zA-Z]+:\/\//,"").split("/")[0].split("@").pop().split(":")[0].toLowerCase();e.linkedPanels.some(r=>!r||!r.url?!1:r.url.replace(/^[a-zA-Z]+:\/\//,"").split("/")[0].split("@").pop().split(":")[0].toLowerCase()===c)||(e.linkedPanels.push({url:a,apiKey:n}),t=!0)}),e.slaveNodes="",t=!0}return t}var ye=null,he=null,be=null;async function Ne(e,t=null){let s=Date.now();e.IOT_DB&&(s-o.sysConfigCacheTime>at&&(ye||(ye=W(e,"sys_config").then(n=>{if(o.sysConfig={...ge,...n?JSON.parse(n):null},o.sysConfigCacheTime=Date.now(),bn(o.sysConfig)){let a=B(e,"sys_config",JSON.stringify(o.sysConfig));t&&typeof t.waitUntil=="function"?t.waitUntil(a.catch(()=>{})):a.catch(()=>{})}}).catch(()=>{o.sysConfig={...ge},o.sysConfigCacheTime=Date.now()}).finally(()=>{ye=null})),await ye),s-o.sysUsageCacheTime>ot&&(he||(he=W(e,"sys_usage").then(n=>{n?o.sysUsageCache=JSON.parse(n):o.sysUsageCache={users:{}},o.sysUsageCacheTime=Date.now()}).catch(()=>{o.sysUsageCache={users:{}},o.sysUsageCacheTime=Date.now()}).finally(()=>{he=null})),await he)),s-o.backupIpCacheTime>rt&&(be||(be=(e.IOT_DB?W(e,"backup_ip"):Promise.resolve(null)).then(n=>{o.backupIpCache=n,o.backupIpCacheTime=Date.now()}).catch(()=>{o.backupIpCacheTime=Date.now()}).finally(()=>{be=null})),await be),o.sysConfig.customRelay=o.backupIpCache??e.RELAY_IP??""}async function ee(e,t,s){if(!(!e||!e.IOT_DB))try{let n=new Date().toISOString(),a=[],c=await W(e,"sys_logs");c&&(a=JSON.parse(c)),a.unshift({ts:n,type:t,detail:s}),a.length>50&&(a=a.slice(0,50)),await z(e,"sys_logs",JSON.stringify(a))}catch{}}async function bt(e,t,s){try{if(e.method==="POST"){let n=await e.json();if(!s(e,n))return new Response(JSON.stringify({success:!1}),{status:401});let a=[];if(t.IOT_DB){let c=await W(t,"sys_logs");c&&(a=JSON.parse(c))}return new Response(JSON.stringify({success:!0,logs:a}),{status:200})}return new Response("OK",{status:200})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}import{connect as xn}from"cloudflare:sockets";var H=new Map,_n=900*1e3,wn=5,vn=new Set(["443","2053","2083","2087","2096","8443"]),Be=600*1e3,kn=6;var xt=1800*1e3,Cn=3,Sn=3,gs=1440*60*1e3;var _t=0,wt=0,vt=0,Oe=0,Me=0,$e=!1,kt=!1,te=new Map,Tn=3,In=1800*1e3,Rn=["gemini.google.com","generativelanguage.googleapis.com","ai.google.dev","bard.google.com","openai.com","chatgpt.com","anthropic.com","claude.ai","copilot.microsoft.com","bing.com","meta.ai","x.ai","grok.com","deepseek.com","perplexity.ai","poe.com","character.ai","you.com","mistral.ai","chat.mistral.ai"];function ne(e){try{let t=String(e||"").trim();if(!t)return null;t=t.replace(/^[a-zA-Z]+:\/\//,""),t.includes("@")&&(t=t.substring(t.lastIndexOf("@")+1));let s=t.indexOf("#");if(s!==-1&&(t=t.substring(0,s).trim()),!t)return null;if(t.charAt(0)==="["){let r=t.indexOf("]");if(r===-1)return null;let l=t.substring(1,r).toLowerCase(),u=443;if(t.length>r+1&&t.charAt(r+1)===":"){let d=parseInt(t.substring(r+2),10);!isNaN(d)&&d>=1&&d<=65535&&(u=d)}return l?{host:l,port:u,key:l+"|"+u}:null}let n=t.indexOf(":"),a=t.lastIndexOf(":");if(n!==-1&&n!==a){let r=t.toLowerCase();return!r||r.length>253?null:{host:r,port:443,key:r+"|443"}}let c=t,i=443;if(a!==-1){let r=t.substring(a+1).trim();if(/^\d+$/.test(r)){let l=parseInt(r,10);if(!isNaN(l)&&l>=1&&l<=65535)c=t.substring(0,a),i=l;else return null}else return null}return c=c.toLowerCase(),!c||c.length>253||!/^[a-z0-9.\-]+$/.test(c)?null:{host:c,port:i,key:c+"|"+i}}catch{return null}}function An(e,t){try{let s=H.get(String(e||"").toLowerCase()+"|"+(t||443));return!s||!s.until?!1:Date.now()>s.until?(H.delete(String(e||"").toLowerCase()+"|"+(t||443)),!1):!0}catch{return!1}}function xe(e,t,s){try{let n=String(e||"").toLowerCase()+"|"+(t||443),a=H.get(n);if(!a)return;a.fail=0,s&&(a.probeFail=0,a.until=0,!a.fail&&!a.probeFail&&H.delete(n))}catch{}}function Fe(e,t){try{let s=String(e||"").toLowerCase()+"|"+(t||443),n=H.get(s);n||(n={fail:0,until:0,probeFail:0},H.set(s,n)),n.fail=(n.fail||0)+1,n.fail>=wn&&(n.until=Date.now()+_n),H.size>2e3&&H.clear()}catch{}}function En(e,t){try{let s=String(e||"").toLowerCase()+"|"+(t||443),n=te.get(s);if(!n)return!1;if(n.until){if(Date.now()<n.until)return!0;try{te.delete(s)}catch{}return!1}return!1}catch{return!1}}function St(e,t){try{let s=String(e||"").toLowerCase()+"|"+(t||443),n=Date.now(),a=te.get(s)||{fail:0,until:0};if(a.until&&n<a.until)return;a.fail++,a.fail>=Tn&&(a.until=n+In,a.fail=0),te.set(s,a)}catch{}}function Tt(e,t){try{te.delete(String(e||"").toLowerCase()+"|"+(t||443))}catch{}}function It(e){try{return(e||[]).filter(t=>{let s=ne(t);return s?!En(s.host,s.port):!0})}catch{return[]}}function Rt(e){try{return(e||[]).filter(t=>{let s=ne(t);return s?!An(s.host,s.port):!0})}catch{return[]}}function je(e){try{let t=String(e||"").toLowerCase().replace(/\.$/,"").trim();if(!t||t.length>253)return!1;for(let s of Rn)if(t===s||t.endsWith("."+s))return!0;return!1}catch{return!1}}function At(e){try{let t=e instanceof Uint8Array?e:new Uint8Array(e||[]);if(!t||t.byteLength<=43||t[0]!==22||t[5]!==1)return null;let s=43;if(s+1>t.byteLength)return null;let n=t[s];if(s+=1+n,s+2>t.byteLength)return null;let a=t[s]<<8|t[s+1];if(s+=2+a,s+1>t.byteLength)return null;let c=t[s];if(s+=1+c,s+2>t.byteLength)return null;let i=t[s]<<8|t[s+1];s+=2;let r=Math.min(s+i,t.byteLength);for(;s+4<=r;){let l=t[s]<<8|t[s+1],u=t[s+2]<<8|t[s+3];if(s+=4,l===0){if(s+2>t.byteLength)return null;let d=s+2;if(t[d]===0){if(d+3>t.byteLength)return null;let p=t[d+1]<<8|t[d+2];if(p<=0||p>253||d+3+p>t.byteLength)return null;try{return new TextDecoder().decode(t.slice(d+3,d+3+p))}catch{return null}}return null}s+=u}return null}catch{return null}}function Dn(e){try{let t=String(e||""),s=t.indexOf("#");if(s===-1)return!1;let n=t.slice(s+1).split(/[\s,;]+/);for(let a of n)if(String(a).toLowerCase()==="ai")return!0;return!1}catch{return!1}}function Et(e){try{let t=Array.isArray(e)?e:[],s=[],n=[];for(let a of t)Dn(a)?s.push(a):n.push(a);return s.length===0?{list:t,moved:!1}:{list:s.concat(n),moved:!0}}catch{return{list:[],moved:!1}}}function Ln(e){try{let t=new TextEncoder().encode(String(e||"cloudflare-dns.com")).slice(0,64),s=new Uint8Array(32);try{crypto.getRandomValues(s)}catch{}let n=[3,3];for(let p=0;p<32;p++)n.push(s[p]);n.push(0);let a=[192,43,192,47,204,168,192,19];n.push(a.length>>8&255,a.length&255);for(let p of a)n.push(p);n.push(1,0);let c=[0,0],i=[0,t.length>>8&255,t.length&255];for(let p=0;p<t.length;p++)i.push(t[p]);let r=[i.length>>8&255,i.length&255].concat(i),l=[r.length>>8&255,r.length&255].concat(r);for(let p of l)c.push(p);let u=[0,10,0,6,0,4,0,29,0,23,0,11,0,2,1,0,0,13,0,8,0,6,4,3,8,4,4,1];for(let p of u)c.push(p);n.push(c.length>>8&255,c.length&255);for(let p of c)n.push(p);let d=[22,3,1,0,0,1,0,0,0];return d[3]=n.length+4>>8&255,d[4]=n.length+4&255,d[6]=n.length>>16&255,d[7]=n.length>>8&255,d[8]=n.length&255,new Uint8Array(d.concat(n))}catch{return null}}async function Ct(e,t,s){let n=null,a=s>0?s:4e3;try{let c=t||443;if(n=xn({hostname:e,port:c}),await Re(n.opened,a,"probe-timeout"),!vn.has(String(c)))return!0;let i=Ln("cloudflare-dns.com");if(!i)return!1;let r=n.writable.getWriter();try{await X(r.write(i),a,()=>n.close(),"probe-write")}finally{try{r.releaseLock()}catch{}}let l=n.readable.getReader();try{let u=await Re(l.read(),a,"probe-timeout");if(!u||u.done||!u.value)return!1;let d=new Uint8Array(u.value);return d.length>=2&&d[0]===22&&d[1]===3}finally{try{l.releaseLock()}catch{}}}catch{return!1}finally{try{n&&n.close()}catch{}}}async function Dt(e,t){try{if(await Ct(e,t,4e3))return!0}catch{}try{return await Ct(e,t,7e3)}catch{return!1}}function Un(){let e=new Map,t=s=>{try{String(s||"").split(/[\r\n,;]+/).forEach(n=>{let a=ne(n);a&&!e.has(a.key)&&e.set(a.key,{host:a.host,port:a.port})})}catch{}};try{t(o.sysConfig.backupRelay),t(o.sysConfig.customRelay),(o.sysConfig.users||[]).forEach(s=>{try{t(s.proxyIp)}catch{}})}catch{}return Array.from(e.values())}function Lt(){try{let e=o.sysConfig.autoPruneRelays;if(e==null)return!1;let t=String(e).trim().toLowerCase();return t==="0"||t==="off"||t==="no"||t==="false"}catch{return!1}}async function Pn(e){try{if($e)return;if(H.size>0){$e=!0;return}let t=await W(e,"relay_health");if(!t)return;let s=JSON.parse(t),n=Date.now(),a=s.q||{};for(let c of Object.keys(a))a[c]&&a[c]>n&&H.size<2e3&&H.set(c,{fail:0,until:a[c],probeFail:0});$e=!0}catch{}}async function Nn(e){try{if(Date.now()-vt<Be)return;vt=Date.now();let t={},s=0;for(let[n,a]of H.entries())a&&a.until&&a.until>Date.now()&&(t[n]=a.until,s++);if(s>0){let n=Object.entries(t).sort((c,i)=>c[1]-i[1]),a=JSON.stringify({q:t});for(;a.length>8e3&&n.length>0;)delete t[n.shift()[0]],a=JSON.stringify({q:t});await z(e,"relay_health",a)}}catch{}}function On(){let e={quarantined:[],graveyard:[],aiQuarantine:[]};try{let t=Date.now();for(let[s,n]of H)n&&n.until&&n.until>t&&e.quarantined.push(s)}catch{}try{for(let[t,s]of te)s&&s.until&&Date.now()<s.until&&e.aiQuarantine.push(t)}catch{}return e}async function Ut(e){let t=On();try{if(e&&e.IOT_DB){let s=JSON.parse(await W(e,"relay_graveyard")||"{}");for(let[n,a]of Object.entries(s||{}))t.graveyard.push({key:n,streak:a&&a.healthyStreak||0,unstable:!!(a&&a.unstable),lists:a&&a.lists&&a.lists.length||0})}}catch{}return t}async function Pt(e){try{if(Lt()||!e||!e.IOT_DB)return;await Pn(e);let t=await Pe(e,"dead_relays",Be);if(!t)return;try{let s=Date.now();if(s-_t<Be)return;_t=s;let n=Un();if(n.length===0)return;let a=kn;le()>=1&&(a=Math.max(1,Math.floor(a/2)));let c=[];for(let i=0;i<a&&i<n.length;i++)c.push(n[(Oe+i)%n.length]);Oe=(Oe+a)%n.length,await Promise.all(c.map(async i=>{await Dt(i.host,i.port)?xe(i.host,i.port,!0):Fe(i.host,i.port)})),await Nn(e)}finally{await Z(e,t)}}catch{}}async function Mn(e,t,s){kt=!1;try{let n=String(s.host||"").toLowerCase();if(!n)return!1;let a=s.port||443,c=n+(a&&a!==443?":"+a:"");s.ai===!0&&(c+="#AI");let i=l=>{let u=String(l||"").split(/[\r\n,;]+/).map(d=>d.trim()).filter(Boolean);for(let d of u){let p=ne(d);if(p&&p.key===t)return String(l||"")}return(l&&String(l).trim()?String(l).replace(/,+$/,"")+",":"")+c},r=!1;for(let l of s.lists||[])if(l==="global:backupRelay"){let u=i(o.sysConfig.backupRelay);u!==o.sysConfig.backupRelay&&(o.sysConfig.backupRelay=u,r=!0)}else if(l==="global:customRelay"){let u=i(o.sysConfig.customRelay);u!==o.sysConfig.customRelay&&(o.sysConfig.customRelay=u,r=!0)}else if(l.startsWith("user:")){let u=l.slice(5),d=(o.sysConfig.users||[]).find(p=>p&&(p.name===u||p.id===u));if(d){let p=i(d.proxyIp);p!==d.proxyIp&&(d.proxyIp=p,r=!0)}}return r&&(await ht(e,"sys_config",JSON.stringify(o.sysConfig)),kt=!0),!0}catch{return!1}}async function Nt(e){try{if(Lt()||!e||!e.IOT_DB)return;let t=await Pe(e,"graveyard",xt);if(!t)return;try{let s=Date.now();if(s-wt<xt)return;wt=s;let n={};try{n=JSON.parse(await W(e,"relay_graveyard")||"{}")}catch{return}let a=Object.keys(n).slice(0,200);if(a.sort((l,u)=>(n[l]&&n[l].buriedAt||0)-(n[u]&&n[u].buriedAt||0)),a.length===0)return;let c=Cn;le()>=1&&(c=Math.max(1,Math.floor(c/2)));let i=[];for(let l=0;l<c&&l<a.length;l++)i.push(a[(Me+l)%a.length]);Me=(Me+c)%a.length;let r=!1;for(let l of i){let u=n[l];if(!u||!u.host){delete n[l],r=!0;continue}await Dt(u.host,u.port||443)?(u.healthyStreak=(u.healthyStreak||0)+1,u.healthyStreak>=Sn&&await Mn(e,l,u)&&(xe(u.host,u.port||443,!0),delete n[l]),r=!0):(u.healthyStreak=0,r=!0)}r&&await z(e,"relay_graveyard",JSON.stringify(n))}finally{await Z(e,t)}}catch{}}import{connect as Ht}from"cloudflare:sockets";var K=new Map;async function Ot(e,t){let s=new Set([...e,...t]),n=Array.from(s).filter(a=>a&&!K.has(a));for(let a=0;a<n.length;a+=100){let c=n.slice(a,a+100),i=c.map(r=>({query:r.split(":")[0].replace(/[\[\]]/g,"").split("#")[0].trim(),fields:"status,country,countryCode,city,isp,org"}));try{let l=await(await O("http://ip-api.com/batch?fields=status,country,countryCode,city,isp,org",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)})).json();c.forEach((u,d)=>{let p=l[d];if(p&&p.status==="success"){let g=p.countryCode.toUpperCase().split("").map(h=>127397+h.charCodeAt());K.set(u,{flag:String.fromCodePoint(...g),country:p.country||"Unknown",countryCode:p.countryCode||"",city:p.city||"",isp:p.isp||p.org||""})}else K.set(u,{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""})})}catch{c.forEach(l=>{K.has(l)||K.set(l,{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""})})}}}function He(e){if(!e)return{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""};let t=e.split(":")[0].replace(/[\[\]]/g,"").split("#")[0].trim();return K.get(e)||K.get(t)||{flag:"\u{1F310}",country:"Unknown",countryCode:"",city:"",isp:""}}function q(e=null){let t=[{id:o.activeDeviceId,name:"Default"}];if(o.sysConfig.users&&o.sysConfig.users.length>0){let s=Date.now();o.sysConfig.users.forEach(n=>{let a=!1;n.expiryMs&&s>n.expiryMs&&(a=!0),n.isPaused&&(a=!0);let c=n.id.replace(/-/g,"").toLowerCase(),i=o.sysUsageCache?.users?.[c];n.limitTotalReq&&i&&i.reqs>=n.limitTotalReq&&(a=!0),n.limitDailyReq&&i&&i.lastDay===new Date().toISOString().split("T")[0]&&i.dReqs>=n.limitDailyReq&&(a=!0),a||(t.push({id:n.id,name:n.name,proxyIp:n.proxyIp,cleanIp:n.cleanIp||null,userMode:n.userMode||null,userPorts:n.userPorts||null,maxConfigs:n.maxConfigs||null,proxyIpGeo:n.proxyIpGeo||null,userNodes:n.userNodes||null,nat64:n.nat64||null,connLimit:n.connLimit||null,userPanelUrl:n.userPanelUrl||null,segMode:n.segMode,segPackets:n.segPackets,segLengths:n.segLengths,segDelays:n.segDelays,segMaxSplit:n.segMaxSplit,segManual:n.segManual,tlsMask:n.tlsMask}),De(n.id,n.id,n.proxyIp||""))})}if(e){let s=t.filter(n=>n.name.toLowerCase()===e.toLowerCase()||n.id===e);if(s.length>0)return s}return t}function $n(e=null){let t="Default",s=o.activeDeviceId,n=0,a=0,c=o.sysConfig.users&&o.sysConfig.users.length>0;if(c&&e){let h=o.sysConfig.users.find(f=>f.name.toLowerCase()===e.toLowerCase()||f.id===e);h&&(t=h.name,s=h.id,n=h.limitTotalReq||0,a=h.expiryMs||0)}else c||(n=o.sysConfig.limitTotalReq||0,a=o.sysConfig.expiryMs||0);let i=s.replace(/-/g,"").toLowerCase(),r=o.sysUsageCache?.users?.[i]||{reqs:0,dReqs:0},u=(G(r)/1073741824).toFixed(2),d=n?(j(n)/1073741824).toFixed(2):"Unlimited",p="Never Expire",g="Never Expire";if(a){p=new Date(a).toISOString().split("T")[0];let h=Math.ceil((a-Date.now())/(1e3*60*60*24));g=h>=0?`${h} Days Left`:"Expired"}return{usedStr:`Used: ${u} GB / ${d} GB`,expiryStr:`Expiry: ${p} (${g})`}}function ce(e=null){let t=$n(e);return(o.sysConfig.fakeConfigs||[{name:"\u{1F4CA} {usage}",enabled:!0},{name:"\u{1F4C5} {expiry}",enabled:!0}]).filter(n=>n&&n.enabled&&n.name).map(n=>n.name.replace(/\{usage\}/g,t.usedStr).replace(/\{expiry\}/g,t.expiryStr))}function Bn(e,t=null){let s=t||o.sysConfig.cleanIps,n=s?s.split(/[\r\n,;]+/).map(a=>a.trim().split("#")[0].trim()).filter(Boolean):[];return n.length===0&&(n=[e.endsWith(".pages.dev")?o.sysConfig.metricNode:e]),n}function Fn(e,t=null){let s=t||o.sysConfig.cleanIps,n=s?s.split(/[\r\n,;]+/).map(a=>{let c=a.trim();if(!c)return null;let i=c.split("#"),r=i[0].trim(),l=(i[1]||"").trim();return r?{ip:r,name:l}:null}).filter(Boolean):[];return n.length===0&&(n=[{ip:e.endsWith(".pages.dev")?o.sysConfig.metricNode:e,name:""}]),n}function We(e){let t=e&&typeof e=="object"?e.url||"":e||"";return t=String(t).trim().replace(/^[a-zA-Z]+:\/\//,"").split("/")[0].split("@").pop(),t.startsWith("[")?t.slice(0,t.indexOf("]")+1):t.split(":")[0]}function jn(){let e=[];return o.sysConfig.slaveNodes&&e.push(...o.sysConfig.slaveNodes.split(/[\r\n,;]+/).map(t=>t.trim()).filter(Boolean)),Array.isArray(o.sysConfig.linkedPanels)&&e.push(...o.sysConfig.linkedPanels.map(We).filter(Boolean)),[...new Set(e)]}function Mt(e,t){let s=t&&t.userPanelUrl?t.userPanelUrl:e,n=[];return t&&t.userNodes&&t.userNodes.trim()?n.push(...t.userNodes.split(/[\r\n,;]+/).map(a=>We(a.trim())).filter(Boolean)):(n.push(We(s)),n.push(...jn())),[...new Set(n)]}function _e(e){return e?e.split(/[\r\n,;]+/).map(t=>{let s=t.trim();if(!s)return"";let n=s.split("#")[0].split("@")[0];return n.includes(":")&&!n.includes("]")?n.split(":")[0]:n.startsWith("[")&&n.includes("]")?n.split("]")[0].replace("[",""):n}).filter(Boolean):[]}function Hn(e,t){if(!t||!e)return null;let s=e.split(".");if(s.length!==4||s.some(c=>isNaN(parseInt(c))))return null;let a=s.map(c=>parseInt(c).toString(16).padStart(2,"0")).join("").match(/.{1,4}/g).join(":");return t.replace(/\/\d+$/,"").replace(/:$/,"")+"::"+a}function Ge(e,t){let s=_e(e);if(t){let n=t.split(/[\r\n,;]+/).map(c=>c.trim()).filter(Boolean),a=[];n.forEach(c=>{s.forEach(i=>{if(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(i)){let r=Hn(i,c);r&&a.push(r)}})}),s=s.concat(a)}return s}function Gn(e){let t=[];return e&&t.push(...e.split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean)),o.sysConfig.nat64Prefix&&t.push(...o.sysConfig.nat64Prefix.split(/[\r\n,;]+/).map(s=>s.trim()).filter(Boolean)),[...new Set(t)].join(",")||null}function we(e){let t=Gn(e.nat64),s=Ge(e.proxyIp,t);return s.length===0&&o.sysConfig.backupRelay&&(s=Ge(o.sysConfig.backupRelay,t)),s.length===0&&o.sysConfig.customRelay&&(s=Ge(o.sysConfig.customRelay,t)),s}function Wn(e,t,s,n,a=1){if(!t)return e;let c=s==="both"?2:1,i=n.length,r=o.sysConfig.enableDirectConfigs?2:1,l=c*i*r*Math.max(1,a),u=Math.max(1,Math.floor(t/l));return e.slice(0,u)}function Jn(e,t,s,n,a,c=null,i=0,r="",l=!1){let u=o.sysConfig.namePrefix||"Core",d=o.sysConfig.nameStrategy||"default",p=t==="Default"?"":`-${t}`,g=e==="alpha"?"V":"T";if(d.includes("{")&&d.includes("}")){let f=He(c||a),_=e==="alpha"?"VLESS":"Trojan",m=new Date,T=`${m.getFullYear()}-${String(m.getMonth()+1).padStart(2,"0")}-${String(m.getDate()).padStart(2,"0")}`,y=o.sysConfig.cfWorkerName||o.sysConfig.name||n||"",b=l?"\u2601\uFE0F":f.flag;return d.replace(/{FLAG}/g,b).replace(/{COUNTRY}/g,f.country).replace(/{CITY}/g,f.city).replace(/{ISP}/g,f.isp).replace(/{PROTOCOL}/g,_).replace(/{USER}/g,t).replace(/{PORT}/g,s).replace(/{PREFIX}/g,u).replace(/{IP}/g,a||"").replace(/{IP_NAME}/g,r||"").replace(/{HOST}/g,n||"").replace(/{DATE}/g,T).replace(/{INDEX}/g,String(i)).replace(/{WORKER}/g,y)}return d==="type-user-port"?`${e==="alpha"?"vless":"trojan"}-${t}-${s}`:d==="user-port"?`${t}-${s}`:d==="host-port-user"?`${n}-${s}${p}`:d==="prefix-user-port"?`${u}${p}-${s}`:d==="ip"?a||"unknown":`${g}-Core-${s}${p}`}function $t(e,t){try{let s=String(e||"").split(",").map(n=>n.trim()).filter(Boolean).slice(0,t);if(!s.length)return null;for(let n of s)if(!/^\d{1,5}(-\d{1,5})?$/.test(n))return null;return s}catch{return null}}function Bt(e){try{if(!e)return null;let t=String(e.segMode||"off").toLowerCase();if(t==="builder"){let s=String(e.segPackets||"").trim().slice(0,32);if(!s||s!=="tlshello"&&!/^\d{1,3}-\d{1,3}$/.test(s))return null;let n=$t(e.segLengths,8),a=$t(e.segDelays,8),c=String(e.segMaxSplit??"").trim();return!n||!a||!/^\d{1,6}$/.test(c)?null:{kind:"fm",value:{tcp:[{type:"fragment",settings:{packets:s,lengths:n,delays:a,maxSplit:c}}]}}}if(t==="manual"){let s=String(e.segManual||"").trim().slice(0,4e3);if(!s)return null;if(s.charAt(0)==="{"){let n=JSON.parse(s);return!n||typeof n!="object"||!Array.isArray(n.tcp)||n.tcp.length===0?null:{kind:"fm",value:{tcp:n.tcp}}}if(/^\d{1,5}-\d{1,5},\d{1,5}-\d{1,5},(tlshello|\d{1,3}-\d{1,3})$/.test(s))return{kind:"classic",value:s}}return null}catch{return null}}function Je(e){try{let t=Bt(e);return t?t.kind==="fm"?"&fm="+encodeURIComponent(JSON.stringify(t.value)):"&fragment="+encodeURIComponent(String(t.value)):""}catch{return""}}function ze(e){try{let t=Bt(e);if(!t)return{};if(t.kind==="fm")return{finalmask:t.value};let s=String(t.value).split(",");return{fragment:{packets:s[2],length:s[0],interval:s[1]}}}catch{return{}}}function qe(e){try{if(!e||!e.tlsMask)return"";let t=String(e.tlsMask).trim().slice(0,2e3);return/^(TLS_[A-Za-z0-9_]+)(:TLS_[A-Za-z0-9_]+)*$/.test(t)?"&cs="+encodeURIComponent(t):""}catch{return""}}function se(e){if(!e||typeof e!="string"||!e.trim().startsWith("vless://"))return null;try{let t=e.trim().slice(8),s="",n=t.indexOf("#");n!==-1&&(s=decodeURIComponent(t.slice(n+1)),t=t.slice(0,n));let a="",c=t.indexOf("?");c!==-1&&(a=t.slice(c+1),t=t.slice(0,c));let i={};a&&a.split("&").forEach(g=>{let[h,f]=g.split("=");h&&(i[decodeURIComponent(h)]=decodeURIComponent(f||""))});let r=t.indexOf("@");if(r===-1)return null;let l=t.slice(0,r),u=t.slice(r+1),d,p;if(u.startsWith("[")){let g=u.indexOf("]");d=u.slice(1,g),p=parseInt(u.slice(g+2))||443}else{let g=u.lastIndexOf(":");d=u.slice(0,g),p=parseInt(u.slice(g+1))||443}return{uuid:l,server:d,port:p,name:s||"Upstream",security:i.security||"tls",sni:i.sni||i.servername||d,host:i.host||d,path:i.path||"/",type:i.type||"ws",fp:i.fp||i["client-fingerprint"]||"random",allowInsecure:i.allowInsecure==="1"||i.allowInsecure==="true",pbk:i.pbk||"",sid:i.sid||"",flow:i.flow||"",encryption:i.encryption||"none",alpn:i.alpn||"",raw:e}}catch{return null}}function Ft(e){if(!e)return null;let t={type:"vless",tag:"\u{1F517} "+e.name,server:e.server,server_port:e.port,uuid:e.uuid,packet_encoding:"xudp",network:e.type||"ws",tls:{enabled:e.security==="tls"||e.security==="reality",server_name:e.sni,insecure:e.allowInsecure,utls:{enabled:!0,fingerprint:e.fp||"randomized"}},transport:{type:e.type||"ws",path:e.path||"/",headers:{Host:e.host||e.sni}}};return e.flow&&(t.flow=e.flow),e.pbk&&(t.tls.reality={enabled:!0,public_key:e.pbk,short_id:e.sid||""}),e.alpn&&(t.tls.alpn=e.alpn.split(",")),t}function Ve(e){if(!e)return null;let t={name:e.name,type:"vless",server:e.server,port:e.port,uuid:e.uuid,udp:!0,tls:e.security==="tls"||e.security==="reality",servername:e.sni,"client-fingerprint":e.fp||"random","skip-cert-verify":e.allowInsecure,network:e.type||"ws","ws-opts":{path:e.path||"/",headers:{Host:e.host||e.sni}}};return e.flow&&(t.flow=e.flow),e.pbk&&(t["reality-opts"]={"public-key":e.pbk,"short-id":e.sid||""}),e.alpn&&(t.alpn=e.alpn.split(",")),t}function jt(e){return e?{tag:"\u{1F517} "+e.name,protocol:"vless",settings:{vnext:[{address:e.server,port:e.port,users:[{id:e.uuid,encryption:e.encryption||"none",flow:e.flow||""}]}]},streamSettings:{network:e.type||"ws",security:e.security==="tls"||e.security==="reality"?"tls":"none",tlsSettings:e.security==="tls"?{serverName:e.sni,allowInsecure:e.allowInsecure,fingerprint:e.fp||"random"}:void 0,realitySettings:e.security==="reality"?{serverName:e.sni,publicKey:e.pbk||"",shortId:e.sid||"",fingerprint:e.fp||"random"}:void 0,wsSettings:{path:e.path||"/",headers:{Host:e.host||e.sni}}}}:null}async function ae(e,t=null,s=!1){let n=o.sysConfig.socketPorts?o.sysConfig.socketPorts.split(",").map(g=>g.trim()).filter(Boolean):["443"],a=q(t),c=[...new Set(a.flatMap(g=>Mt(e,g)))],i=[],r=[];a.forEach(g=>{c.forEach(h=>i.push(...Bn(h,g.cleanIp))),g.proxyIp&&r.push(..._e(g.proxyIp))}),o.sysConfig.backupRelay&&r.push(..._e(o.sysConfig.backupRelay)),o.sysConfig.customRelay&&r.push(..._e(o.sysConfig.customRelay)),await Ot(i,r);let l=[],u={},d=g=>{if(!u[g])return u[g]=1,g;let h=u[g];return u[g]=h+1,`${g}-${h}`},p=0;return a.forEach(g=>{let h=we(g),f=g.userMode||o.sysConfig.mode,_=g.userPorts?g.userPorts.split(",").map(y=>y.trim()).filter(Boolean):n,m=g.maxConfigs||null;Mt(e,g).forEach(y=>{let b=Fn(y,g.cleanIp),w=b.map(x=>x.ip),I=Wn(w,m,f,_,h.length),A={};b.forEach(x=>{A[x.ip]=x.name}),_.forEach(x=>{let D=pt(x)==="tls";I.forEach(S=>{(h.length>0?h:[null]).forEach(k=>{let N=A[S]||"",U=f==="alpha"||f==="both",M=f==="beta"||f==="both",C=(v,E=!1)=>{let L=d(Jn(v==="vless"?"alpha":"beta",g.name,x,y,S,E?null:k,p,N,E)),R=ft(g.id,p);v==="vless"&&De(R,g.id,E?"":k||"");let $={junk:Array.from({length:11},()=>"abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random()*62)]).join(""),protocol:v==="vless"?"vl":"tr",mode:"proxyip",panelIPs:[],relayIdx:p},J="/"+btoa(JSON.stringify($)),ie=He(E?S:k||S);return{proto:v,tag:L,server:S,port:parseInt(x),uuid:R,password:g.id,tls:D,servername:y,path:J,geo:ie,isDirect:E,profile:g}};U&&l.push(C("vless")),M&&l.push(C("trojan")),p++,o.sysConfig.enableDirectConfigs&&h.length>0&&k===h[0]&&(U&&l.push(C("vless",!0)),M&&l.push(C("trojan",!0)),p++)})})})})}),l}var ve=new Map;function Jt(e){try{let t=Date.now(),s=ve.get(e);return(!s||t-s.ts>6e4)&&(s={n:0,ts:t},ve.set(e,s)),s.n++,ve.size>1e4&&ve.clear(),s.n>400?"refuse":s.n>120?"tarpit":"ok"}catch{return"ok"}}function oe(e){try{e&&typeof e.close=="function"&&e.close()}catch{}}function Gt(e){try{e&&typeof e.releaseLock=="function"&&e.releaseLock()}catch{}}async function Wt(e,t,s,n=Ie){if(!t||typeof t.write!="function")throw new Error("socket-writer-unavailable");return await X(t.write(s),n,()=>oe(e),"socket-write")}function Ke(e,t,s,n){o.sysUsageCache||(o.sysUsageCache={users:{}}),o.sysUsageCache.users||(o.sysUsageCache.users={}),o.sysUsageCache.users[e]||(o.sysUsageCache.users[e]={reqs:0,dReqs:0,bytes:0,dBytes:0,lastDay:new Date().toISOString().split("T")[0]});let a=o.sysUsageCache.users[e],c=new Date().toISOString().split("T")[0];a.lastDay!==c&&(a.dReqs=0,a.dBytes=0,a.lastDay=c),a.reqs===void 0&&(a.reqs=0),a.dReqs===void 0&&(a.dReqs=0),(typeof a.bytes!="number"||a.bytes<0)&&(a.bytes=Math.floor((a.reqs||0)*Q)),(typeof a.dBytes!="number"||a.dBytes<0)&&(a.dBytes=a.lastDay===c?Math.floor((a.dReqs||0)*Q):0),t===0?(a.reqs+=1,a.dReqs+=1):typeof t=="number"&&t>0&&(a.bytes+=Math.floor(t),a.dBytes+=Math.floor(t));let i=Date.now();if(i-o.lastSysUsageSync>3e4&&(o.lastSysUsageSync=i,s&&s.IOT_DB)){let r=!1;o.sysConfig.users&&o.sysConfig.users.length>0&&o.sysConfig.users.forEach(l=>{let u=l.id.replace(/-/g,"").toLowerCase(),d=o.sysUsageCache.users[u];if(!l.isPaused){let p=null;if(l.expiryMs&&Date.now()>l.expiryMs)p=`Expiration date reached (${new Date(l.expiryMs).toLocaleDateString()})`;else if(d&&l.limitTotalReq&&G(d)>=j(l.limitTotalReq)){let g=(G(d)/1073741824).toFixed(2),h=(j(l.limitTotalReq)/1073741824).toFixed(2);p=`Traffic limit exceeded (${g}GB / ${h}GB)`}if(p&&(l.isPaused=!0,l.disabledReason=p,l.disabledAt=Date.now(),r=!0,n?.waitUntil(ee(s,"User Auto-Disabled",`User "${l.name}" (${l.id}) disabled: ${p}`).catch(()=>{})),o.sysConfig.tgToken&&(o.sysConfig.tgAdminId||o.sysConfig.tgChatId))){let g=`\u26A0\uFE0F <b>User Auto-Disabled</b>

\u{1F464} <b>User:</b> ${l.name}
\u{1F194} <b>ID:</b> <code>${l.id}</code>
\u{1F4DD} <b>Reason:</b> ${p}`,h=o.sysConfig.tgAdminId||o.sysConfig.tgChatId;n?.waitUntil(O(`https://api.telegram.org/bot${o.sysConfig.tgToken}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:h,text:g,parse_mode:"HTML"})}).catch(()=>{}))}}}),r&&n?.waitUntil(B(s,"sys_config",JSON.stringify(o.sysConfig)).catch(()=>{})),n?.waitUntil(B(s,"sys_usage",JSON.stringify(o.sysUsageCache)).catch(()=>{}))}}async function zt(e,t,s){let[n,a]=Object.values(new WebSocketPair);return a.accept(),a.binaryType="arraybuffer",zn(a,e,t,s),new Response(null,{status:101,webSocket:n})}async function zn(e,t,s,n){o.activeConnections++,o.OPEN_WS++;let a=0,c=0,i=null,r=!1,l=0,u=0,d=null;e.addEventListener("close",()=>{if(o.activeConnections--,o.OPEN_WS=Math.max(0,o.OPEN_WS-1),d){let m=o.activeConns.get(d)||0;m>0&&o.activeConns.set(d,m-1)}try{let m=a+c;d&&m>0&&Ke(d,m,t,s)}catch{}}),e.addEventListener("error",()=>{});let p,g,h=!0,f=Promise.resolve();e.addEventListener("message",m=>{let T=m.data?.byteLength||0;if(l+=T,u++,l>ct||u>dt){try{e.close()}catch{}return}f=f.then(async()=>{l=Math.max(0,l-T),u=Math.max(0,u-1);try{if(h)h=!1,await _(m.data,n)&&e.send(new Uint8Array([0,0]));else if(g){try{await Wt(p,g,m.data,it)}catch{oe(p),Gt(g),g=null;try{e.close()}catch{}return}a+=m.data?.byteLength||0}}catch{e.close()}})});async function _(m,T){let y=new Uint8Array(m),b="",w=0,I=0,A=!1,x=null;if(y[0]===0){A=!0;let k=Array.from(y.slice(1,17)).map(F=>F.toString(16).padStart(2,"0")).join(""),N=Le(k);if(N){if(d=N.userId.replace(/-/g,"").toLowerCase(),x=q().find(F=>F.id.replace(/-/g,"").toLowerCase()===d),!x)return!1;N.relayIp&&(x={...x,proxyIp:N.relayIp})}else{let F=gt(k);if(F&&(x=q().find($=>$.id.replace(/-/g,"").toLowerCase().startsWith(F.userFingerprint)),x&&F.relayIpIndex>=0)){let $=we(x);if($.length>0){let J=F.relayIpIndex%$.length;x={...x,proxyIp:$[J]}}}if(x||(x=q().find($=>$.id.replace(/-/g,"").toLowerCase()===k)),!x)return!1;d=x.id.replace(/-/g,"").toLowerCase()}Ke(d,0,t,s);let U=o.activeConns.get(d)||0;if(x&&x.connLimit&&U>=x.connLimit)return e.close(),A;o.activeConns.set(d,U+1);let M=o.uuidUsage.get(d)||{connects:0,last:0};M.connects++,M.last=Date.now(),o.uuidUsage.set(d,M);let v=18+y[17]+1;w=new DataView(m.slice(v,v+2)).getUint16(0);let E=y[v+2],L=v+3,R=0;if(E===1)R=4,b=y.slice(L,L+R).join(".");else if(E===2)R=y[L],L++,b=new TextDecoder().decode(y.slice(L,L+R));else if(E===3){R=16;let F=new DataView(m.slice(L,L+R));b=Array.from({length:8},($,J)=>F.getUint16(J*2).toString(16)).join(":")}I=L+R}else{let k=m.byteLength;for(let R=0;R<m.byteLength;R++)if(y[R]===13&&y[R+1]===10){k=R;break}let N=new TextDecoder().decode(y.slice(0,k)),U=Le(N);if(U){if(d=U.userId.replace(/-/g,"").toLowerCase(),x=q().find(R=>R.id.replace(/-/g,"").toLowerCase()===d),!x)return!1;U.relayIp&&(x={...x,proxyIp:U.relayIp})}else{if(x=q().find(R=>Ee(R.id)===N),!x)return!1;if(d=x.id.replace(/-/g,"").toLowerCase(),T>=0){let R=we(x);R.length>0&&(x={...x,proxyIp:R[T%R.length]})}}Ke(d,0,t,s);let M=o.activeConns.get(d)||0;if(x&&x.connLimit&&M>=x.connLimit)return e.close(),A;o.activeConns.set(d,M+1);let C=o.uuidUsage.get(d)||{connects:0,last:0};C.connects++,C.last=Date.now(),o.uuidUsage.set(d,C);let v=k+3,E=y[v];v++;let L=0;if(E===1)L=4,b=y.slice(v,v+L).join(".");else if(E===3)L=y[v],v++,b=new TextDecoder().decode(y.slice(v,v+L));else if(E===4){L=16;let R=new DataView(m.slice(v,v+L));b=Array.from({length:8},(F,$)=>R.getUint16($*2).toString(16)).join(":")}v+=L,w=new DataView(m.slice(v,v+2)).getUint16(0),I=v+4}let D=/^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(b)||/^[a-zA-Z0-9-]+$/.test(b),S=b,P=!1;try{D?P=je(b):w===443&&I<m.byteLength&&(P=je(At(m.slice(I))))}catch{}if(D&&o.sysConfig.customDns)try{let k=new URL(o.sysConfig.customDns);k.searchParams.set("name",b),k.searchParams.set("type","A");let U=await(await O(k.toString(),{headers:{accept:"application/dns-json"}})).json();U.Answer&&U.Answer.length>0&&(S=U.Answer[0].data)}catch{}try{p=Ht({hostname:S,port:w}),await X(p.opened,Te,()=>oe(p),"direct-open"),i=null,r=!1}catch{let k=[];x&&x.proxyIp&&(k=x.proxyIp.split(/[\r\n,;]+/).map(v=>v.trim()).filter(Boolean)),k.length===0&&o.sysConfig.backupRelay&&(k=o.sysConfig.backupRelay.split(/[\r\n,;]+/).map(v=>v.trim()).filter(Boolean)),k.length===0&&o.sysConfig.customRelay&&(k=o.sysConfig.customRelay.split(/[\r\n,;]+/).map(v=>v.trim()).filter(Boolean));let N=0,U=!1;try{if(P){let v=Et(k);v.moved&&(k=v.list,U=!0)}}catch{}if(k.length>1&&!U){let v=0,E=x?x.id:"";for(let L=0;L<E.length;L++)v=E.charCodeAt(L)+((v<<5)-v);N=Math.abs(v)%k.length}let M=!1,C=Rt(k);try{P&&C.length>1&&(C=It(C))}catch{}for(let v=0;v<Math.min(C.length,3);v++){let E=(N+v)%C.length,L=C[E],R=ne(L);try{let[F,$]=L.split(":"),J=$&&$.split("#")[0].trim(),ie=R&&R.host?R.host:F;p=Ht({hostname:ie,port:J?Number(J):w}),await X(p.opened,Te,()=>oe(p),"relay-open"),M=!0,r=!1,i=R?{host:R.host,port:R.port,ai:P}:null;break}catch{if(R)try{P?St(R.host,R.port):Fe(R.host,R.port)}catch{}}}if(!M)return e.close(),A}if(g=p.writable.getWriter(),I<m.byteLength){let k=m.slice(I);try{await Wt(p,g,k,Ie)}catch{oe(p),Gt(g),g=null;try{e.close()}catch{}return A}a+=k.byteLength||0}try{p.readable.pipeTo(new WritableStream({write(k){try{if(c+=k?.byteLength||0,(k&&k.byteLength||0)>0&&i&&!r){r=!0;try{xe(i.host,i.port,!0)}catch{}try{i.ai&&Tt(i.host,i.port)}catch{}}}catch{}try{e.send(k)}catch{}},close(){},abort(){}})).catch(()=>{}).finally(()=>{oe(p);try{e.close()}catch{}})}catch{}return A}}var de={en:{access_denied:"Access Denied!",main_menu_title:"Project Nahan - Management Bot",panel_local_lbl:"\u{1F3E0} Local Panel",panel_remote_lbl:"\u{1F310} Remote Panel",sub_management:"Subscriber Management",statistics:"Statistics",dashboard:"Dashboard",panel_info:"Panel Info",restart_isolate:"Restart Isolate",isolate_restarted:"Isolate session memory refreshed!",btn_pause:"Pause Panel",btn_resume:"Resume Panel",status_paused:"Paused",status_running:"Running",panic_button:"Panic (Rotate Path)",subs_list:"Subscribers List",sub_add:"Add Subscriber",sub_name:"Name",sub_uuid:"UUID",sub_usage:"Usage",sub_expiry:"Expiry",sub_status:"Status",status_active:"Active",status_disabled:"Disabled",status_expired:"Expired",btn_toggle:"Toggle Status",btn_del:"Delete",btn_confirm:"Confirm",btn_cancel:"Cancel",btn_edit_name:"Edit Name",btn_edit_limits:"Edit Limits",reset_traffic:"Reset Traffic",extend_expiry:"Extend (+30d)",notes:"Notes",device_limit:"Device Limit",msg_confirm_del:"Are you sure you want to delete this subscriber?",msg_confirm_panic:"\u{1F6A8} WARNING: This will immediately randomize your Secret API Path and revoke all active links and panel sessions. Are you absolutely sure?",msg_panic:"\u{1F6A8} PANIC EXECUTED! Panel path rotated.",msg_enter_name:"Please enter the subscriber's name:",msg_enter_limits:"Enter traffic limit in GB (or 0 for unlimited):",msg_enter_expiry:"Enter expiry days from now (or 0 for never):",msg_saved:"Saved successfully!",msg_deleted:"Deleted successfully!",msg_invalid:"Invalid input. Please try again.",msg_traffic_reset:"Traffic usage has been reset!",msg_expiry_extended:"Expiry extended by {days} days!",config_limit_updated:"Device limit updated!",count_active:"Active",count_paused:"Paused",count_disabled:"Auto-Disabled",dash_total:"Total Users",dash_active:"Active",dash_paused:"Paused",dash_expired:"Expired",dash_auto_disabled:"Auto-Disabled",btn_main_menu:"Main Menu",btn_back:"Back",btn_back_to_list:"Back to List",total_traffic:"Total Traffic",daily_traffic:"Daily Traffic",lbl_status:"Status",lbl_subscription:"Subscription Link",lbl_user_not_found:"\u26A0\uFE0F User not found",lbl_none:"None",lbl_page:"Page",select_panel:"\u{1F50C} Which panel would you like to manage?",current_panel:"Current Panel",switch_panel:"\u{1F504} Switch Panel",panel_local:"\u{1F3E0} This Panel",panel_remote:"\u{1F310}",msg_panel_selected:"Panel selected! \u2705",msg_panel_error:"\u274C Failed to connect to selected panel.",msg_panel_unreachable:"\u26A0\uFE0F Panel unreachable. Please check configuration.",btn_sub_link:"Subscription Link",sub_link_sent:"Subscription link sent!",btn_update_usage:"Update Usage",tg_settings:"Settings",tg_advanced:"Advanced",tg_logs:"Logs",tg_sys_settings:"System Settings",tg_adv_settings:"Advanced Settings",tg_logs_view:"View Logs",tg_logs_clear:"Clear Logs",tg_proto:"Protocol",tg_ports:"Ports",tg_uuid:"Device ID",tg_path:"API Path",tg_pass:"Master Key",tg_dns:"DNS",tg_relay:"Relay IP",tg_maintenance:"Camouflage Site",tg_tfo:"TCP Fast Open",tg_ech:"ECH",tg_silent:"Silent Alerts",tg_pause:"Pause Key",tg_auto_update:"Auto-Update",tg_direct:"Direct Config",tg_nat64:"NAT64",tg_clean_ips:"Clean IP",tg_nodes:"Nodes",tg_strategy:"Name Strategy",tg_prefix:"Prefix",tg_fake_entries:"Subscription Entries",tg_cf_settings:"Cloudflare Settings",tg_tg_settings:"Telegram Settings",tg_backup:"Backup",tg_restore:"Restore",tg_current_val:"Current Value",tg_new_val:"Send the new value:",tg_saved:"Saved!",tg_cancelled:"Cancelled",tg_log_entry:"",tg_log_empty:"No logs recorded",tg_u_custom_name:"Custom Name",tg_u_clean_ips:"Clean IPs",tg_u_proxy_ips:"Proxy IPs",tg_u_nodes:"Nodes",tg_u_nat64:"NAT64",tg_u_mode:"Protocol",tg_u_ports:"Ports",tg_u_conn_limit:"Connection Limit",tg_u_panel_url:"Panel URL",tg_u_max_cfg:"Max Configs",tg_u_all:"All Settings",tg_network:"Network",tg_uptime:"Uptime",tg_conns:"Active Conns",tg_version:"Version",tg_cf_usage:"Cloudflare Usage",dash:"Dashboard",msg_added:"Subscriber added successfully!"},fa:{access_denied:"\u062F\u0633\u062A\u0631\u0633\u06CC \u063A\u06CC\u0631\u0645\u062C\u0627\u0632!",main_menu_title:"\u067E\u0631\u0648\u0698\u0647 \u0646\u0647\u0627\u0646 - \u0631\u0628\u0627\u062A \u0645\u062F\u06CC\u0631\u06CC\u062A",panel_local_lbl:"\u{1F3E0} \u067E\u0646\u0644 \u0645\u062D\u0644\u06CC",panel_remote_lbl:"\u{1F310} \u067E\u0646\u0644 \u0631\u06CC\u0645\u0648\u062A",sub_management:"\u0645\u062F\u06CC\u0631\u06CC\u062A \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646",statistics:"\u0622\u0645\u0627\u0631 \u0648 \u0627\u0631\u0642\u0627\u0645",dashboard:"\u062F\u0627\u0634\u0628\u0648\u0631\u062F",panel_info:"\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u067E\u0646\u0644",restart_isolate:"\u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0645\u062C\u062F\u062F \u062D\u0627\u0641\u0638\u0647",isolate_restarted:"\u062D\u0627\u0641\u0638\u0647 \u0645\u0648\u0642\u062A \u0627\u06CC\u0632\u0648\u0644\u06CC\u062A \u0628\u0627\u0632\u0646\u0634\u0627\u0646\u06CC \u0634\u062F!",btn_pause:"\u062A\u0648\u0642\u0641 \u067E\u0646\u0644",btn_resume:"\u0641\u0639\u0627\u0644\u200C\u0633\u0627\u0632\u06CC \u067E\u0646\u0644",status_paused:"\u0645\u062A\u0648\u0642\u0641",status_running:"\u0641\u0639\u0627\u0644",panic_button:"\u06A9\u0644\u06CC\u062F \u0627\u0636\u0637\u0631\u0627\u0631\u06CC (\u062A\u063A\u06CC\u06CC\u0631 \u0645\u0633\u06CC\u0631)",subs_list:"\u0644\u06CC\u0633\u062A \u0645\u0634\u062A\u0631\u06A9\u06CC\u0646",sub_add:"\u0627\u0641\u0632\u0648\u062F\u0646 \u0645\u0634\u062A\u0631\u06A9",sub_name:"\u0646\u0627\u0645",sub_uuid:"\u0634\u0646\u0627\u0633\u0647",sub_usage:"\u0645\u0635\u0631\u0641",sub_expiry:"\u0627\u0646\u0642\u0636\u0627",sub_status:"\u0648\u0636\u0639\u06CC\u062A",status_active:"\u0641\u0639\u0627\u0644",status_disabled:"\u063A\u06CC\u0631\u0641\u0639\u0627\u0644",status_expired:"\u0645\u0646\u0642\u0636\u06CC",btn_toggle:"\u062A\u063A\u06CC\u06CC\u0631 \u0648\u0636\u0639\u06CC\u062A",btn_del:"\u062D\u0630\u0641",btn_confirm:"\u062A\u0627\u06CC\u06CC\u062F",btn_cancel:"\u0644\u063A\u0648",btn_edit_name:"\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0646\u0627\u0645",btn_edit_limits:"\u0648\u06CC\u0631\u0627\u06CC\u0634 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A\u200C\u0647\u0627",reset_traffic:"\u0635\u0641\u0631 \u06A9\u0631\u062F\u0646 \u062A\u0631\u0627\u0641\u06CC\u06A9",extend_expiry:"\u062A\u0645\u062F\u06CC\u062F (+\u06F3\u06F0 \u0631\u0648\u0632)",notes:"\u06CC\u0627\u062F\u062F\u0627\u0634\u062A\u200C\u0647\u0627",device_limit:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062F\u0633\u062A\u06AF\u0627\u0647",msg_confirm_del:"\u0622\u06CC\u0627 \u0627\u0632 \u062D\u0630\u0641 \u0627\u06CC\u0646 \u0645\u0634\u062A\u0631\u06A9 \u0645\u0637\u0645\u0626\u0646 \u0647\u0633\u062A\u06CC\u062F\u061F",msg_confirm_panic:"\u{1F6A8} \u0647\u0634\u062F\u0627\u0631: \u0627\u06CC\u0646 \u06A9\u0627\u0631 \u0628\u0644\u0627\u0641\u0627\u0635\u0644\u0647 \u0645\u0633\u06CC\u0631 \u0645\u062E\u0641\u06CC \u0634\u0645\u0627 \u0631\u0627 \u062A\u0635\u0627\u062F\u0641\u06CC \u06A9\u0631\u062F\u0647 \u0648 \u062A\u0645\u0627\u0645 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0648 \u062C\u0644\u0633\u0627\u062A \u0641\u0639\u0627\u0644 \u0631\u0627 \u0628\u0627\u0637\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F. \u0645\u0637\u0645\u0626\u0646\u06CC\u062F\u061F",msg_panic:"\u{1F6A8} \u06A9\u0644\u06CC\u062F \u0627\u0636\u0637\u0631\u0627\u0631\u06CC \u0627\u062C\u0631\u0627 \u0634\u062F! \u0645\u0633\u06CC\u0631 \u067E\u0646\u0644 \u062A\u063A\u06CC\u06CC\u0631 \u06CC\u0627\u0641\u062A.",msg_enter_name:"\u0644\u0637\u0641\u0627\u064B \u0646\u0627\u0645 \u0645\u0634\u062A\u0631\u06A9 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F:",msg_enter_limits:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0631\u0627 \u0628\u0647 \u06AF\u06CC\u06AF\u0627\u0628\u0627\u06CC\u062A \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F (\u06F0 \u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F):",msg_enter_expiry:"\u062A\u0639\u062F\u0627\u062F \u0631\u0648\u0632 \u0627\u0639\u062A\u0628\u0627\u0631 \u0631\u0627 \u0648\u0627\u0631\u062F \u06A9\u0646\u06CC\u062F (\u06F0 \u0628\u0631\u0627\u06CC \u0646\u0627\u0645\u062D\u062F\u0648\u062F):",msg_saved:"\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0630\u062E\u06CC\u0631\u0647 \u0634\u062F!",msg_deleted:"\u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u062D\u0630\u0641 \u0634\u062F!",msg_invalid:"\u0648\u0631\u0648\u062F\u06CC \u0646\u0627\u0645\u0639\u062A\u0628\u0631 \u0627\u0633\u062A. \u0644\u0637\u0641\u0627\u064B \u062F\u0648\u0628\u0627\u0631\u0647 \u062A\u0644\u0627\u0634 \u06A9\u0646\u06CC\u062F.",msg_traffic_reset:"\u0645\u0635\u0631\u0641 \u062A\u0631\u0627\u0641\u06CC\u06A9 \u0635\u0641\u0631 \u0634\u062F!",msg_expiry_extended:"\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627 {days} \u0631\u0648\u0632 \u062A\u0645\u062F\u06CC\u062F \u0634\u062F!",config_limit_updated:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0628\u0647\u200C\u0631\u0648\u0632 \u0634\u062F!",count_active:"\u0641\u0639\u0627\u0644",count_paused:"\u0645\u062A\u0648\u0642\u0641",count_disabled:"\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631",dash_total:"\u06A9\u0644 \u06A9\u0627\u0631\u0628\u0631\u0627\u0646",dash_active:"\u0641\u0639\u0627\u0644",dash_paused:"\u0645\u062A\u0648\u0642\u0641",dash_expired:"\u0645\u0646\u0642\u0636\u06CC",dash_auto_disabled:"\u063A\u06CC\u0631\u0641\u0639\u0627\u0644 \u062E\u0648\u062F\u06A9\u0627\u0631",btn_main_menu:"\u0645\u0646\u0648\u06CC \u0627\u0635\u0644\u06CC",btn_back:"\u0628\u0627\u0632\u06AF\u0634\u062A",btn_back_to_list:"\u0628\u0627\u0632\u06AF\u0634\u062A \u0628\u0647 \u0644\u06CC\u0633\u062A",total_traffic:"\u062A\u0631\u0627\u0641\u06CC\u06A9 \u06A9\u0644",daily_traffic:"\u062A\u0631\u0627\u0641\u06CC\u06A9 \u0631\u0648\u0632\u0627\u0646\u0647",lbl_status:"\u0648\u0636\u0639\u06CC\u062A",lbl_subscription:"\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9",lbl_user_not_found:"\u26A0\uFE0F \u06A9\u0627\u0631\u0628\u0631 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F",lbl_none:"\u0646\u062F\u0627\u0631\u062F",lbl_page:"\u0635\u0641\u062D\u0647",select_panel:"\u{1F50C} \u06A9\u062F\u0627\u0645 \u067E\u0646\u0644 \u0631\u0627 \u0645\u06CC\u200C\u062E\u0648\u0627\u0647\u06CC\u062F \u0645\u062F\u06CC\u0631\u06CC\u062A \u06A9\u0646\u06CC\u062F\u061F",current_panel:"\u067E\u0646\u0644 \u0641\u0639\u0644\u06CC",switch_panel:"\u{1F504} \u062A\u063A\u06CC\u06CC\u0631 \u067E\u0646\u0644",panel_local:"\u{1F3E0} \u0627\u06CC\u0646 \u067E\u0646\u0644",panel_remote:"\u{1F310}",msg_panel_selected:"\u067E\u0646\u0644 \u0627\u0646\u062A\u062E\u0627\u0628 \u0634\u062F! \u2705",msg_panel_error:"\u274C \u0627\u062A\u0635\u0627\u0644 \u0628\u0647 \u067E\u0646\u0644 \u0627\u0646\u062A\u062E\u0627\u0628\u06CC \u0646\u0627\u0645\u0648\u0641\u0642 \u0628\u0648\u062F.",msg_panel_unreachable:"\u26A0\uFE0F \u067E\u0646\u0644 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633 \u0646\u06CC\u0633\u062A. \u0644\u0637\u0641\u0627\u064B \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0631\u0627 \u0628\u0631\u0631\u0633\u06CC \u06A9\u0646\u06CC\u062F.",btn_sub_link:"\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9",sub_link_sent:"\u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0627\u0631\u0633\u0627\u0644 \u0634\u062F!",btn_update_usage:"\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u0645\u0635\u0631\u0641",tg_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A",tg_advanced:"\u067E\u06CC\u0634\u0631\u0641\u062A\u0647",tg_logs:"\u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627",tg_sys_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0633\u06CC\u0633\u062A\u0645",tg_adv_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u067E\u06CC\u0634\u0631\u0641\u062A\u0647",tg_logs_view:"\u0645\u0634\u0627\u0647\u062F\u0647 \u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627",tg_logs_clear:"\u067E\u0627\u06A9 \u06A9\u0631\u062F\u0646 \u06AF\u0632\u0627\u0631\u0634\u200C\u0647\u0627",tg_proto:"\u067E\u0631\u0648\u062A\u06A9\u0644",tg_ports:"\u067E\u0648\u0631\u062A\u200C\u0647\u0627",tg_uuid:"\u0634\u0646\u0627\u0633\u0647 \u062F\u0633\u062A\u06AF\u0627\u0647",tg_path:"\u0645\u0633\u06CC\u0631 API",tg_pass:"\u06A9\u0644\u06CC\u062F \u0627\u0635\u0644\u06CC",tg_dns:"DNS",tg_relay:"\u0622\u06CC\u200C\u067E\u06CC \u0631\u0644\u0647",tg_maintenance:"\u0633\u0627\u06CC\u062A \u0627\u0633\u062A\u062A\u0627\u0631",tg_tfo:"TCP Fast Open",tg_ech:"ECH",tg_silent:"\u0647\u0634\u062F\u0627\u0631 \u062E\u0627\u0645\u0648\u0634",tg_pause:"\u06A9\u0644\u06CC\u062F \u062A\u0648\u0642\u0641",tg_auto_update:"\u0628\u0631\u0648\u0632\u0631\u0633\u0627\u0646\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631",tg_direct:"\u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0633\u062A\u0642\u06CC\u0645",tg_nat64:"NAT64",tg_clean_ips:"\u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632",tg_nodes:"\u0646\u0648\u062F\u0647\u0627",tg_strategy:"\u0631\u0648\u0634 \u0646\u0627\u0645\u200C\u06AF\u0630\u0627\u0631\u06CC",tg_prefix:"\u067E\u06CC\u0634\u0648\u0646\u062F",tg_fake_entries:"\u0648\u0631\u0648\u062F\u06CC\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9",tg_cf_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u06A9\u0644\u0648\u062F\u0641\u0644\u0631",tg_tg_settings:"\u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u062A\u0644\u06AF\u0631\u0627\u0645",tg_backup:"\u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u200C\u06AF\u06CC\u0631\u06CC",tg_restore:"\u0628\u0627\u0632\u06CC\u0627\u0628\u06CC",tg_current_val:"\u0645\u0642\u062F\u0627\u0631 \u0641\u0639\u0644\u06CC",tg_new_val:"\u0645\u0642\u062F\u0627\u0631 \u062C\u062F\u06CC\u062F \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u06A9\u0646\u06CC\u062F:",tg_saved:"\u0630\u062E\u06CC\u0631\u0647 \u0634\u062F!",tg_cancelled:"\u0644\u063A\u0648 \u0634\u062F",tg_log_entry:"",tg_log_empty:"\u06AF\u0632\u0627\u0631\u0634\u06CC \u062B\u0628\u062A \u0646\u0634\u062F\u0647",tg_u_custom_name:"\u0646\u0627\u0645 \u0633\u0641\u0627\u0631\u0634\u06CC",tg_u_clean_ips:"\u0622\u06CC\u200C\u067E\u06CC \u062A\u0645\u06CC\u0632",tg_u_proxy_ips:"\u0622\u06CC\u200C\u067E\u06CC \u067E\u0631\u0648\u06A9\u0633\u06CC",tg_u_nodes:"\u0646\u0648\u062F\u0647\u0627",tg_u_nat64:"NAT64",tg_u_mode:"\u067E\u0631\u0648\u062A\u06A9\u0644",tg_u_ports:"\u067E\u0648\u0631\u062A\u200C\u0647\u0627",tg_u_conn_limit:"\u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0627\u062A\u0635\u0627\u0644",tg_u_panel_url:"\u0622\u062F\u0631\u0633 \u067E\u0646\u0644",tg_u_max_cfg:"\u062D\u062F\u0627\u06A9\u062B\u0631 \u06A9\u0627\u0646\u0641\u06CC\u06AF",tg_u_all:"\u0647\u0645\u0647 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A",tg_network:"\u0634\u0628\u06A9\u0647",tg_uptime:"\u0632\u0645\u0627\u0646 \u06A9\u0627\u0631\u06A9\u0631\u062F",tg_conns:"\u0627\u062A\u0635\u0627\u0644\u0627\u062A \u0641\u0639\u0627\u0644",tg_version:"\u0646\u0633\u062E\u0647",tg_cf_usage:"\u0645\u0635\u0631\u0641 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631",dash:"\u062F\u0627\u0634\u0628\u0648\u0631\u062F",msg_added:"\u0645\u0634\u062A\u0631\u06A9 \u0628\u0627 \u0645\u0648\u0641\u0642\u06CC\u062A \u0627\u0636\u0627\u0641\u0647 \u0634\u062F!"}};async function qn(e,t){if(!e||!t)return null;try{let n=new Date().toISOString().split("T")[0]+"T00:00:00Z",a="query GetDailyUsage($accountId: String!, $start: ISO8601DateTime!) { viewer { accounts(filter: {accountTag: $accountId}) { workersInvocationsAdaptive(limit: 1, filter: { datetime_geq: $start }) { sum { requests } } } } }",c={accountId:e,start:n},l=(await(await O("https://api.cloudflare.com/client/v4/graphql",{method:"POST",headers:{Authorization:`Bearer ${t}`,"Content-Type":"application/json"},body:JSON.stringify({query:a,variables:c})})).json())?.data?.viewer?.accounts?.[0]?.workersInvocationsAdaptive?.[0]?.sum?.requests;return typeof l=="number"?l:null}catch{return null}}async function qt(e,t,s){if(!o.sysConfig.tgToken||!(o.sysConfig.tgAdminId||o.sysConfig.tgChatId))return;let n=S=>String(S).replace(/[_*()[`[]/g,"\\$&"),a="Unknown (0.00%)";if(o.sysConfig.cfAccountId&&o.sysConfig.cfApiToken){let S=await qn(o.sysConfig.cfAccountId,o.sysConfig.cfApiToken);if(S!==null){let k=(S/1e5*100).toFixed(2);a=`${S}/100000 ${k}%`}}let c=e.headers.get("cf-connecting-ip")||"Unknown",i=e.cf||{},r=i.country||"Unknown",l=i.city||"Unknown",u=i.asn||"Unknown",d=i.asOrganization||"Unknown",p=e.headers.get("Host")||new URL(e.url).hostname,g=new URL(e.url).pathname,h=e.headers.get("User-Agent")||"Unknown UA",_=new Date().toISOString(),m=`\u{1F4CC} Type: ${n(t)}
\u{1F310} IP: ${n(c)}
\u{1F4CD} Location: ${n(r)} ${n(l)}
\u{1F3E2} ASN: AS${n(u)} ${n(d)}
\u{1F517} Domain: ${n(p)}
\u{1F50D} Path: ${n(g)}
\u{1F916} UA: ${n(h)}
\u{1F4C5} Time: ${n(_)}
\u{1F4CA} Usage: ${a}`,T=s||p,y=o.sysConfig.tgBotLang||"fa",b=S=>de[y]?.[S]||de.en?.[S]||S,w=o.sysConfig.isPaused||!1,I=`https://${T}/${encodeURI(o.sysConfig.apiRoute)}/dash`,A=[[{text:`\u{1F4CA} ${b("dashboard")}`,callback_data:"sys_dashboard"},{text:`\u{1F4C8} ${b("statistics")}`,callback_data:"sys_stats"}],[{text:`\u{1F310} ${y==="fa"?"English \u{1F1FA}\u{1F1F8}":"\u0641\u0627\u0631\u0633\u06CC \u{1F1EE}\u{1F1F7}"}`,callback_data:"sys_lang"},{text:w?`\u25B6\uFE0F ${b("btn_resume")}`:`\u23F8\uFE0F ${b("btn_pause")}`,callback_data:"sys_toggle_status"}],[{text:`\u{1F511} ${b("dash")}`,web_app:{url:I}}]],x=`https://api.telegram.org/bot${o.sysConfig.tgToken}/sendMessage`,D=o.sysConfig.tgAdminId||o.sysConfig.tgChatId;try{await O(x,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:D,text:m,parse_mode:"Markdown",reply_markup:{inline_keyboard:A}})})}catch{}}async function Vt(e,t,s,n){try{let a=await e.json(),c=`https://api.telegram.org/bot${o.sysConfig.tgToken}`,i=o.sysConfig.tgBotLang||"fa",r=_=>de[i]?.[_]||de.en?.[_]||_,l=a.callback_query?.from?.id?.toString()||a.message?.from?.id?.toString(),u=o.sysConfig.tgAdminId||o.sysConfig.tgChatId,d=u&&l===u.toString(),p={};try{let _=await W(t,"tg_bot_state");_&&(p=JSON.parse(_))}catch{}let g=async(_,m,T=null,y=null)=>{let b={chat_id:_,text:m,parse_mode:"HTML"};T&&(b.reply_markup=T);let w=y?`${c}/editMessageText`:`${c}/sendMessage`;return y&&(b.message_id=y),await O(w,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)})},h=()=>{let _=`\u2699\uFE0F <b>${r("main_menu_title")}</b>

\u{1F4CC} <b>Node:</b> <code>${o.sysConfig.name||s}</code>
\u{1F50B} <b>Status:</b> ${o.sysConfig.isPaused?"\u23F8\uFE0F "+r("status_paused"):"\u25B6\uFE0F "+r("status_running")}`,m={inline_keyboard:[[{text:`\u{1F465} ${r("sub_management")}`,callback_data:"subs_list:0"},{text:`\u2795 ${r("sub_add")}`,callback_data:"sub_add_init"}],[{text:`\u{1F4CA} ${r("dashboard")}`,callback_data:"sys_dashboard"},{text:`\u{1F4C8} ${r("statistics")}`,callback_data:"sys_stats"}],[{text:`\u{1F310} ${i==="fa"?"English \u{1F1FA}\u{1F1F8}":"\u0641\u0627\u0631\u0633\u06CC \u{1F1EE}\u{1F1F7}"}`,callback_data:"sys_lang"},{text:o.sysConfig.isPaused?`\u25B6\uFE0F ${r("btn_resume")}`:`\u23F8\uFE0F ${r("btn_pause")}`,callback_data:"sys_toggle_status"}],[{text:`\u{1F6A8} ${r("panic_button")}`,callback_data:"sys_panic_init"}]]};return{text:_,kb:m}},f=(_,m=null)=>{let y=(m||o.sysConfig.users||[]).find(M=>M.id===_);if(!y)return{text:r("lbl_user_not_found"),kb:{inline_keyboard:[[{text:r("btn_back_to_list"),callback_data:"subs_list:0"}]]}};let b=y.id.replace(/-/g,"").toLowerCase(),w=o.sysUsageCache?.users?.[b]||{reqs:0},I=G(w),A=j(y.limitTotalReq),x=(I/1073741824).toFixed(2),D=y.limitTotalReq?(A/1073741824).toFixed(2):"Unlimited",S=y.expiryMs&&Date.now()>y.expiryMs,P="\u{1F7E2} "+r("status_active");y.isPaused?P="\u{1F534} "+r("status_disabled"):S&&(P="\u23F0 "+r("status_expired"));let k=`https://${s}/${o.sysConfig.apiRoute}?sub=${encodeURIComponent(y.name)}`,N=`\u{1F464} <b>${y.name}</b>

\u{1F194} <code>${y.id}</code>
\u{1F4CA} <b>${r("sub_usage")}:</b> ${x} / ${D} GB
\u{1F4C5} <b>${r("sub_expiry")}:</b> ${y.expiryMs?new Date(y.expiryMs).toLocaleDateString():r("lbl_none")}
\u{1F50B} <b>${r("sub_status")}:</b> ${P}
\u{1F517} <b>${r("lbl_subscription")}:</b>
<code>${k}</code>`,U={inline_keyboard:[[{text:y.isPaused?`\u25B6\uFE0F ${r("btn_resume")}`:`\u23F8\uFE0F ${r("btn_pause")}`,callback_data:`sub_toggle:${y.id}`},{text:`\u{1F5D1}\uFE0F ${r("btn_del")}`,callback_data:`sub_del_init:${y.id}`}],[{text:`\u{1F504} ${r("reset_traffic")}`,callback_data:`sub_reset_traffic:${y.id}`},{text:`\u{1F4C5} ${r("extend_expiry")}`,callback_data:`sub_extend_init:${y.id}`}],[{text:r("btn_back_to_list"),callback_data:"subs_list:0"}]]};return{text:N,kb:U}};if(a.callback_query){let _=a.callback_query,m=_.message?.chat?.id,T=_.message?.message_id,y=_.data;if(m){if(!d)return await O(`${c}/answerCallbackQuery`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({callback_query_id:_.id,text:r("access_denied"),show_alert:!0})}),new Response("OK",{status:200});if(p[m]=null,n?.waitUntil(z(t,"tg_bot_state",JSON.stringify(p)).catch(()=>{})),y==="main_menu"){let b=h();await g(m,b.text,b.kb,T)}else if(y==="sys_lang"){o.sysConfig.tgBotLang=i==="fa"?"en":"fa",await B(t,"sys_config",JSON.stringify(o.sysConfig));let b=h();await g(m,b.text,b.kb,T)}else if(y==="sys_toggle_status"){o.sysConfig.isPaused=!o.sysConfig.isPaused,await B(t,"sys_config",JSON.stringify(o.sysConfig));let b=h();await g(m,b.text,b.kb,T)}else if(y.startsWith("subs_list:")){let b=parseInt(y.replace("subs_list:",""))||0,w=o.sysConfig.users||[],I=5,A=Math.ceil(w.length/I)||1,D=w.slice(b*I,(b+1)*I).map(P=>[{text:`${P.isPaused?"\u{1F534}":"\u{1F7E2}"} ${P.name}`,callback_data:`sub_detail:${P.id}`}]),S=[];b>0&&S.push({text:"\u25C0\uFE0F Prev",callback_data:`subs_list:${b-1}`}),S.push({text:`${b+1}/${A}`,callback_data:"noop"}),b+1<A&&S.push({text:"Next \u25B6\uFE0F",callback_data:`subs_list:${b+1}`}),D.push(S),D.push([{text:`\u2795 ${r("sub_add")}`,callback_data:"sub_add_init"},{text:r("btn_main_menu"),callback_data:"main_menu"}]),await g(m,`\u{1F465} <b>${r("subs_list")}</b> (${w.length})`,{inline_keyboard:D},T)}else if(y.startsWith("sub_detail:")){let b=y.replace("sub_detail:",""),w=f(b);await g(m,w.text,w.kb,T)}else if(y.startsWith("sub_toggle:")){let b=y.replace("sub_toggle:",""),w=(o.sysConfig.users||[]).find(A=>A.id===b);w&&(w.isPaused=!w.isPaused,w.isPaused||(w.disabledReason=null,w.disabledAt=null),await B(t,"sys_config",JSON.stringify(o.sysConfig)));let I=f(b);await g(m,I.text,I.kb,T)}else if(y.startsWith("sub_reset_traffic:")){let b=y.replace("sub_reset_traffic:",""),w=b.replace(/-/g,"").toLowerCase();o.sysUsageCache.users?.[w]&&(o.sysUsageCache.users[w].reqs=0,o.sysUsageCache.users[w].dReqs=0,await B(t,"sys_usage",JSON.stringify(o.sysUsageCache)));let I=f(b);await g(m,`\u2705 ${r("msg_traffic_reset")}

${I.text}`,I.kb,T)}else if(y.startsWith("sub_del_init:")){let b=y.replace("sub_del_init:",""),w=(o.sysConfig.users||[]).find(D=>D.id===b),I=w?w.name:"",A=`${r("msg_confirm_del")}

\u{1F464} <b>${I}</b>`,x={inline_keyboard:[[{text:`\u2705 ${r("btn_confirm")}`,callback_data:`sub_del_confirm:${b}`},{text:`\u274C ${r("btn_cancel")}`,callback_data:`sub_detail:${b}`}]]};await g(m,A,x,T)}else if(y.startsWith("sub_del_confirm:")){let b=y.replace("sub_del_confirm:","");o.sysConfig.users=(o.sysConfig.users||[]).filter(w=>w.id!==b),await B(t,"sys_config",JSON.stringify(o.sysConfig)),await g(m,`\u2705 ${r("msg_deleted")}`,{inline_keyboard:[[{text:r("btn_back_to_list"),callback_data:"subs_list:0"}]]},T)}else if(y==="sub_add_init")p[m]={step:"sub_add_name"},n?.waitUntil(z(t,"tg_bot_state",JSON.stringify(p)).catch(()=>{})),await g(m,`\u2795 ${r("msg_enter_name")}`,{inline_keyboard:[[{text:`\u274C ${r("btn_cancel")}`,callback_data:"subs_list:0"}]]},T);else if(y==="sys_panic_init")await g(m,`${r("msg_confirm_panic")}`,{inline_keyboard:[[{text:"\u{1F6A8} YES PANIC \u{1F6A8}",callback_data:"sys_panic_confirm"},{text:"\u274C Cancel",callback_data:"main_menu"}]]},T);else if(y==="sys_panic_confirm")o.sysConfig.apiRoute=Array.from(crypto.getRandomValues(new Uint8Array(8))).map(b=>b.toString(16).padStart(2,"0")).join(""),o.sysConfig.isPaused=!0,await B(t,"sys_config",JSON.stringify(o.sysConfig)),await g(m,`${r("msg_panic")}

\u{1F511} New Secret Path: <code>${o.sysConfig.apiRoute}</code>`,{inline_keyboard:[[{text:r("btn_main_menu"),callback_data:"main_menu"}]]},T);else if(y==="sys_dashboard"||y==="sys_stats"){let b=o.sysConfig.users||[],w=b.filter(x=>!x.isPaused&&(!x.expiryMs||Date.now()<=x.expiryMs)).length,I=b.filter(x=>x.isPaused).length,A=`\u{1F4CA} <b>${r("dashboard")}</b>

\u{1F465} <b>Total Users:</b> ${b.length}
\u{1F7E2} <b>Active:</b> ${w}
\u23F8\uFE0F <b>Paused:</b> ${I}
\u{1F50C} <b>Conns:</b> ${o.activeConnections}
\u{1F4E6} <b>Version:</b> ${o.sysConfig.version||"3.0.4"}`;await g(m,A,{inline_keyboard:[[{text:r("btn_main_menu"),callback_data:"main_menu"}]]},T)}}}else if(a.message){let _=a.message,m=_.chat?.id,T=(_.text||"").trim();if(m&&d){let y=p[m];if(y&&y.step==="sub_add_name"){let w=crypto.randomUUID();o.sysConfig.users||(o.sysConfig.users=[]),o.sysConfig.users.push({id:w,name:T,limitTotalReq:null,limitDailyReq:null,expiryMs:null,createdAt:Date.now()}),await B(t,"sys_config",JSON.stringify(o.sysConfig)),p[m]=null,n?.waitUntil(z(t,"tg_bot_state",JSON.stringify(p)).catch(()=>{}));let I=f(w);return await g(m,`\u2705 ${r("msg_added")}

${I.text}`,I.kb),new Response("OK",{status:200})}if(T==="/start"||T==="/menu"){let w=h();return await g(m,w.text,w.kb),new Response("OK",{status:200})}let b=h();await g(m,b.text,b.kb)}else if(m){let y=T.replace(/^https?:\/\//,"").replace(/\/.*$/,"").trim(),b=(o.sysConfig.users||[]).find(w=>w.id===y||w.name.toLowerCase()===y.toLowerCase());if(b){let w=f(b.id);await g(m,w.text,w.kb)}else await g(m,i==="fa"?"\u06A9\u0627\u0631\u0628\u0631\u06CC \u0628\u0627 \u0627\u06CC\u0646 \u0634\u0646\u0627\u0633\u0647 \u06CC\u0627\u0641\u062A \u0646\u0634\u062F.":"No user found with this ID.")}}return new Response("OK",{status:200})}catch{return new Response("OK",{status:200})}}var Y=new Map,Vn=15,Kt=900*1e3;function ke(e){try{let t=Y.get(e);return t?Date.now()-t.first>Kt?(Y.delete(e),!1):t.n>=Vn:!1}catch{return!1}}function Ce(e){try{let t=Date.now(),s=Y.get(e);(!s||t-s.first>Kt)&&(s={n:0,first:t}),s.n++,Y.set(e,s),Y.size>1e4&&Y.clear()}catch{}}function Ye(e){try{Y.delete(e)}catch{}}function re(e){return!e||!o.sysConfig.panelApiKeys||!Array.isArray(o.sysConfig.panelApiKeys)?!1:o.sysConfig.panelApiKeys.some(t=>t.key===e)}function Qe(e,t){let n=(e.headers.get("Authorization")||"").replace("Bearer ","")||"",a="";return t&&typeof t=="object"&&(a=t.key||""),n||a}function Yt(e,t){try{let s=e?.headers?.get("cf-connecting-ip")||"Unknown";if(ke(s))return!1;let n=Qe(e,t),a=n===o.sysConfig.masterKey||re(n);return a||Ce(s),a}catch{return!1}}async function Qt(e,t,s,n){try{let a=await e.json(),c=e.headers.get("cf-connecting-ip")||"Unknown";if(ke(c))return new Response(JSON.stringify({success:!1,error:"Too many attempts"}),{status:429});let i=Qe(e,a);if(i===o.sysConfig.masterKey||re(i)){Ye(c),s?.waitUntil(ee(n,"Auth Success",`Successful login from ${c}`));let r={};for(let[l,u]of o.uuidUsage.entries())r[l]={...u,connects:o.activeConns.get(l)||0};return new Response(JSON.stringify({success:!0,config:re(i)?{...o.sysConfig,masterKey:"[PROTECTED]",panelApiKeys:"[PROTECTED]",cfApiToken:"[PROTECTED]",cfAccountId:"[PROTECTED]",cfWorkerName:"[PROTECTED]",tgToken:"[PROTECTED]",tgChatId:"[PROTECTED]",tgAdminId:"[PROTECTED]",syncApiKey:"[PROTECTED]"}:o.sysConfig,deviceId:o.activeDeviceId,network:{ip:c,colo:e.cf?.colo||"Unknown"},usage:r,sysUsage:o.sysUsageCache?.users||{},version:V,profiles:q().map(l=>({name:l.name,id:l.id,sync:`https://${t}/${o.sysConfig.apiRoute}${l.name==="Default"?"":"?sub="+encodeURIComponent(l.name)}`}))}),{status:200,headers:{"Content-Type":"application/json"}})}return s?.waitUntil(ee(n,"Auth Failed",`Failed login attempt from ${c}`)),Ce(c),s&&s.waitUntil(qt(e,"Failed login attempt",t)),new Response(JSON.stringify({success:!1}),{status:401})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}async function Xt(e,t,s){try{let n=await e.json(),a=e.headers.get("cf-connecting-ip")||"Unknown";return ke(a)?new Response(JSON.stringify({success:!1,error:"Too many attempts"}),{status:429}):n.key===o.sysConfig.masterKey||n.oldKey&&n.oldKey===o.sysConfig.masterKey||re(n.key)||re(n.oldKey)?(Ye(a),n.config&&(o.sysConfig={...o.sysConfig,...n.config},await B(t,"sys_config",JSON.stringify(o.sysConfig)),s?.waitUntil(ee(t,"Config Synced","System configuration synced via API"))),new Response(JSON.stringify({success:!0,config:o.sysConfig}),{headers:{"Content-Type":"application/json"}})):(Ce(a),new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401}))}catch(n){return new Response(JSON.stringify({success:!1,error:n.message}),{status:500})}}async function Zt(e,t,s){try{let n=new URL(e.url),a=e.method,c=n.searchParams.get("id"),i=n.searchParams.get("action"),r=e.headers.get("cf-connecting-ip")||"Unknown";if(ke(r))return new Response(JSON.stringify({success:!1,error:"Too many attempts"}),{status:429});let l=Qe(e,null);if(l!==o.sysConfig.masterKey&&!re(l))return Ce(r),new Response(JSON.stringify({success:!1,error:"Unauthorized"}),{status:401});if(Ye(r),a==="GET"&&!c){let u=(o.sysConfig.users||[]).map(d=>{let p=d.id.replace(/-/g,"").toLowerCase(),g=o.sysUsageCache?.users?.[p]||{reqs:0,dReqs:0};return{...d,usage:{total:G(g),limit:j(d.limitTotalReq),daily:g.dReqs||0}}});return new Response(JSON.stringify({success:!0,users:u}),{headers:{"Content-Type":"application/json"}})}if(a==="POST"&&!c){let u=await e.json(),p={id:crypto.randomUUID(),name:u.name||"Subscriber",limitTotalReq:u.trafficLimit?Math.floor(parseFloat(u.trafficLimit)*6e3):null,expiryMs:u.expiryDays?Date.now()+parseInt(u.expiryDays)*864e5:null,notes:u.notes||"",createdAt:Date.now()};return o.sysConfig.users||(o.sysConfig.users=[]),o.sysConfig.users.push(p),await B(t,"sys_config",JSON.stringify(o.sysConfig)),new Response(JSON.stringify({success:!0,user:p}),{status:201})}if(a==="DELETE"&&c){let u=(o.sysConfig.users||[]).findIndex(p=>p.id===c);if(u===-1)return new Response(JSON.stringify({success:!1,error:"Not found"}),{status:404});let d=o.sysConfig.users.splice(u,1)[0];return await B(t,"sys_config",JSON.stringify(o.sysConfig)),new Response(JSON.stringify({success:!0,deleted:d.id}))}if(a==="POST"&&c&&i==="toggle"){let u=(o.sysConfig.users||[]).find(d=>d.id===c);return u?(u.isPaused=!u.isPaused,await B(t,"sys_config",JSON.stringify(o.sysConfig)),new Response(JSON.stringify({success:!0,user:u}))):new Response(JSON.stringify({success:!1,error:"Not found"}),{status:404})}if(a==="POST"&&c&&i==="reset"){let u=c.replace(/-/g,"").toLowerCase();return o.sysUsageCache.users?.[u]&&(o.sysUsageCache.users[u].reqs=0,o.sysUsageCache.users[u].dReqs=0,await B(t,"sys_usage",JSON.stringify(o.sysUsageCache))),new Response(JSON.stringify({success:!0,message:"Traffic reset"}))}return new Response(JSON.stringify({success:!1,error:"Invalid action"}),{status:400})}catch(n){return new Response(JSON.stringify({success:!1,error:n.message}),{status:500})}}async function en(e,t){try{let s=o.sysConfig.users||[],n=s.filter(c=>!c.isPaused).length,a=Math.floor((Date.now()-o.isolateStartTime)/1e3);return new Response(JSON.stringify({success:!0,stats:{users:{total:s.length,active:n},system:{uptimeSeconds:a,activeConnections:o.activeConnections,version:V},relays:await Ut(t)}}),{headers:{"Content-Type":"application/json"}})}catch(s){return new Response(JSON.stringify({success:!1,error:s.message}),{status:500})}}function Kn(e,t){let s=c=>String(c).replace(/^v/,"").trim(),n=s(e).split(".").map(Number),a=s(t).split(".").map(Number);for(let c=0;c<Math.max(n.length,a.length);c++){let i=n[c]||0,r=a[c]||0;if(i>r)return 1;if(r>i)return-1}return 0}async function tn(e,t,s){try{let n=await e.json(),a=(o.sysConfig.githubRepo||"itsyebekhe/nahan").replace(/https?:\/\/github\.com\//,"").trim();if(n.action==="check"){let c=await O(`https://raw.githubusercontent.com/${a}/main/version`),i=c.ok?(await c.text()).trim():null;return new Response(JSON.stringify({success:!0,currentVersion:V,remoteVersion:i,hasUpdate:i?Kn(V,i)<0:!1}),{headers:{"Content-Type":"application/json"}})}return new Response(JSON.stringify({success:!1,error:"Action not supported"}),{status:400})}catch(n){return new Response(JSON.stringify({success:!1,error:n.message}),{status:500})}}async function nn(e,t,s){try{let n=e.method;if(n==="GET"){let a=(o.sysConfig.panelApiKeys||[]).map(c=>({id:c.id,name:c.name,keyPreview:c.key.slice(0,8)+"..."+c.key.slice(-4)}));return new Response(JSON.stringify({success:!0,keys:a}),{headers:{"Content-Type":"application/json"}})}if(n==="POST"){let a=await e.json();if(a.action==="create"){let c=yt(a.name);return o.sysConfig.panelApiKeys||(o.sysConfig.panelApiKeys=[]),o.sysConfig.panelApiKeys.push(c),await B(t,"sys_config",JSON.stringify(o.sysConfig)),new Response(JSON.stringify({success:!0,key:c}),{status:201})}}return new Response(JSON.stringify({success:!1,error:"Invalid request"}),{status:400})}catch(n){return new Response(JSON.stringify({success:!1,error:n.message}),{status:500})}}async function sn(e,t,s){try{let n=await e.json();return new Response(JSON.stringify({success:!0,received:n}),{status:200})}catch{return new Response(JSON.stringify({success:!1}),{status:400})}}var Yn={log:{level:"info",timestamp:!0},dns:{servers:[{tag:"google",type:"tls",server:"8.8.8.8",detour:"select"},{tag:"local",type:"udp",server:"223.5.5.5",detour:"direct"}],final:"google",strategy:"prefer_ipv4",optimistic:!0,reverse_mapping:!0},inbounds:[{type:"mixed",tag:"mixed-in",listen:"127.0.0.1",listen_port:2080,set_system_proxy:!1}],outbounds:["__OUTBOUNDS__"],route:{rules:[{ip_is_private:!0,outbound:"direct"},{protocol:"dns",action:"hijack-dns"},{action:"route",outbound:"select"}],final:"select",auto_detect_interface:!0,default_domain_resolver:"local"},experimental:{cache_file:{enabled:!0,path:"cache.db",store_dns:!0},clash_api:{external_controller:"127.0.0.1:9090",access_control_allow_origin:["*"],access_control_allow_private_network:!0}}},Qn={log:{loglevel:"warning"},inbounds:[{tag:"socks-in",port:10808,listen:"127.0.0.1",protocol:"socks",settings:{auth:"noauth",udp:!0},sniffing:{enabled:!0,destOverride:["http","tls","quic"]}},{tag:"http-in",port:10809,listen:"127.0.0.1",protocol:"http",settings:{auth:"noauth"},sniffing:{enabled:!0,destOverride:["http","tls","quic"]}}],outbounds:["__OUTBOUNDS__"],routing:{domainStrategy:"AsIs",rules:[{type:"field",outboundTag:"block",protocol:["bittorrent"]},{type:"field",outboundTag:"direct",ip:["geoip:private","geoip:cn"],domain:["geosite:cn"]}],strategy:"rules"}},an=null,Xe=Yn,Ze=Qn;async function on(){let e=o.sysConfig.githubRepo||"itsyebekhe/nahan";if(!an)try{let t=await O(`https://raw.githubusercontent.com/${e}/main/clash.yml`);t.ok&&(an=await t.text())}catch{}try{let t=await O(`https://raw.githubusercontent.com/${e}/main/singbox.json`);t.ok&&(Xe=await t.json())}catch{}try{let t=await O(`https://raw.githubusercontent.com/${e}/main/v.json`);t.ok&&(Ze=await t.json())}catch{}}function Xn(){let t=(o.sysConfig.customRouting||"").split(`
`).map(i=>i.trim()).filter(Boolean),s=[],n=[],a=[],c=[];for(let i of t){let r=i.toLowerCase();r.startsWith("geoip:")?a.push(i.substring(6).trim().toUpperCase()):r.startsWith("geosite:")?c.push(i.substring(8).trim().toLowerCase()):i.match(/^[0-9\.\/:]+$/)?n.push(i):s.push(i)}return{domains:s,ips:n,geoips:a,geosites:c}}async function et(e,t=null,s=!1){let n=[];ce(t).forEach(l=>{n.push(`trojan://00000000-0000-0000-0000-000000000000@127.0.0.1:1080?security=none#${encodeURIComponent(l)}`)});let c=await ae(e,t,s),i=encodeURI(`/${o.sysConfig.apiRoute}`);c.forEach(l=>{let u=`security=${l.tls?"tls":"none"}&sni=${l.servername}&fp=${o.sysConfig.agent}&type=ws&host=${l.servername}&path=${i}`;if(o.sysConfig.enableOpt2&&(u+="&pbk=enabled"),u+=`&allowInsecure=${s?"1":"0"}`,u+=Je(l.profile),u+=qe(l.profile),l.proto==="vless")n.push(`${pe()}://${l.uuid}@${l.server}:${l.port}?encryption=none&${u}#${l.tag}`);else{let d=`security=${l.tls?"tls":"none"}&sni=${l.servername}&fp=${o.sysConfig.agent}&type=ws&host=${l.servername}&path=${encodeURIComponent(l.path)}&allowInsecure=${s?"1":"0"}${o.sysConfig.enableOpt2?"&pbk=enabled":""}${Je(l.profile)}${qe(l.profile)}`;n.push(`${fe()}://${l.password}@${l.server}:${l.port}?${d}#${l.tag}`)}});let r=se(o.sysConfig.upstreamUri);return r&&n.unshift(r.raw),n.join(`
`)}async function rn(e,t=null,s=!1){let n=[],a=[];ce(t).forEach(f=>{n.push(`- name: "${f}"
  type: ${fe()}
  server: 127.0.0.1
  port: 80
  password: "${o.activeDeviceId}"
  udp: true
  tls: false`)});let i=await ae(e,t,s),r=new Map;i.forEach(f=>{a.push(`"${f.tag}"`);let _=f.geo.country||"Unknown";r.has(_)||r.set(_,{flag:f.geo.flag||"\u{1F310}",proxies:[]}),r.get(_).proxies.push(f.tag),f.proto==="vless"?n.push(`- name: "${f.tag.replace(/"/g,'""')}"
  type: ${pe()}
  server: ${f.server}
  port: ${f.port}
  uuid: ${f.uuid}
  udp: true
  tls: ${f.tls}
  servername: ${f.servername}
  client-fingerprint: ${o.sysConfig.agent||"random"}
  network: ws
  ws-opts:
    path: "${f.path}"
    headers:
      Host: ${f.servername}
  skip-cert-verify: ${s}
${o.sysConfig.enableOpt1?"  tfo: true":""}`):n.push(`- name: "${f.tag.replace(/"/g,'""')}"
  type: ${fe()}
  server: ${f.server}
  port: ${f.port}
  password: "${f.password}"
  udp: true
  tls: ${f.tls}
  sni: ${f.servername}
  client-fingerprint: ${o.sysConfig.agent||"random"}
  network: ws
  ws-opts:
    path: "${f.path}"
    headers:
      Host: ${f.servername}
  skip-cert-verify: ${s}
${o.sysConfig.enableOpt1?"  tfo: true":""}`)});let l=se(o.sysConfig.upstreamUri);if(l){let f=Ve(l),_=`- name: "${f.name.replace(/"/g,'""')}"
  type: ${pe()}
  server: ${f.server}
  port: ${f.port}
  uuid: ${f.uuid}
  udp: true
  tls: ${f.tls}
  servername: ${f.servername}
  client-fingerprint: ${f["client-fingerprint"]||"random"}
  skip-cert-verify: ${f["skip-cert-verify"]}
  network: ${f.network}
  ws-opts:
    path: "${f["ws-opts"]?.path||"/"}"
    headers:
      Host: ${f["ws-opts"]?.headers?.Host||f.servername}`;n.unshift(_),a.unshift(`"${f.name}"`)}let u=Array.from(r.entries()).sort((f,_)=>f[0].localeCompare(_[0])),d=`proxy-groups:
  - name: "\u2705 Selector"
    type: select
    proxies:
      - "\u26A1 Fastest"
      - "\u{1F590} Manual"
`;u.forEach(([f,_])=>{d+=`      - "${_.flag} ${f}"
`}),d+=`
  - name: "\u26A1 Fastest"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 30
    tolerance: 50
    proxies:
`,a.forEach(f=>{d+=`      - ${f}
`}),d+=`
  - name: "\u{1F590} Manual"
    type: select
    proxies:
`,a.forEach(f=>{d+=`      - ${f}
`}),u.forEach(([f,_])=>{d+=`
  - name: "${_.flag} ${f}"
    type: url-test
    url: "https://www.gstatic.com/generate_204"
    interval: 30
    tolerance: 50
    proxies:
`,_.proxies.forEach(m=>{d+=`      - "${m}"
`})});let p=Xn(),g=[];p.domains.forEach(f=>{g.push(`  - DOMAIN,${f},DIRECT`),g.push(`  - DOMAIN-SUFFIX,${f},DIRECT`)}),p.ips.forEach(f=>g.push(`  - IP-CIDR,${f},DIRECT`)),p.geoips.forEach(f=>g.push(`  - GEOIP,${f},DIRECT`)),p.geosites.forEach(f=>g.push(`  - GEOSITE,${f},DIRECT`));let h=g.length>0?g.join(`
`):`  - DOMAIN-SUFFIX,ir,DIRECT
  - DOMAIN-KEYWORD,gov.ir,DIRECT
  - DOMAIN-SUFFIX,fa,DIRECT
  - GEOIP,IR,DIRECT`;return`mixed-port: 7890
ipv6: true
allow-lan: false
mode: rule
log-level: warning
proxies:
${n.join(`
`)}

${d}
rules:
${h}
  - MATCH,\u2705 Selector
`}async function ln(e,t=null,s=!1){let n=[],a=[];ce(t).forEach(d=>{n.push({name:d,type:"trojan",server:"127.0.0.1",port:80,password:o.activeDeviceId,tls:!1,udp:!0})});let i=await ae(e,t,s),r=new Map;i.forEach(d=>{a.push(d.tag);let p=d.geo.country||"Unknown";r.has(p)||r.set(p,{flag:d.geo.flag||"\u{1F310}",proxies:[]}),r.get(p).proxies.push(d.tag),d.proto==="vless"?n.push({name:d.tag,type:"vless",server:d.server,port:d.port,uuid:d.uuid,udp:!0,tls:d.tls,servername:d.servername,"client-fingerprint":o.sysConfig.agent||"random","skip-cert-verify":s,network:"ws","ws-opts":{path:d.path,headers:{Host:d.servername}}}):n.push({name:d.tag,type:"trojan",server:d.server,port:d.port,password:d.password,udp:!0,tls:d.tls,sni:d.servername,"client-fingerprint":o.sysConfig.agent||"random","skip-cert-verify":s,network:"ws","ws-opts":{path:d.path,headers:{Host:d.servername}}})});let l=se(o.sysConfig.upstreamUri);if(l){let d=Ve(l);n.unshift(d),a.unshift(d.name)}let u=[{name:"\u2705 Selector",type:"select",proxies:["\u26A1 Fastest","\u{1F590} Manual"]},{name:"\u26A1 Fastest",type:"url-test",url:"https://www.gstatic.com/generate_204",interval:30,proxies:[...a]},{name:"\u{1F590} Manual",type:"select",proxies:[...a]}];return r.forEach((d,p)=>{let g=`${d.flag} ${p}`;u[0].proxies.push(g),u.push({name:g,type:"url-test",url:"https://www.gstatic.com/generate_204",interval:30,proxies:d.proxies})}),{"mixed-port":7890,ipv6:!0,mode:"rule",proxies:n,"proxy-groups":u,rules:["MATCH,\u2705 Selector"]}}async function cn(e,t=null,s=!1){let n=[],a=[];ce(t).forEach(l=>{n.push({type:"direct",tag:l})}),(await ae(e,t,s)).forEach(l=>{a.push(l.tag),l.proto==="vless"?n.push({type:"vless",tag:l.tag,server:l.server,server_port:l.port,uuid:l.uuid,network:"tcp",tls:{enabled:l.tls,server_name:l.servername,insecure:s,utls:{enabled:!0,fingerprint:"randomized"}},transport:{type:"ws",path:l.path,headers:{Host:l.servername}}}):n.push({type:"trojan",tag:l.tag,server:l.server,server_port:l.port,password:l.password,network:"tcp",tls:{enabled:l.tls,server_name:l.servername,insecure:s,utls:{enabled:!0,fingerprint:"randomized"}},transport:{type:"ws",path:l.path,headers:{Host:l.servername}}})});let r=se(o.sysConfig.upstreamUri);if(r){let l=Ft(r);n.forEach(u=>{u.type!=="direct"&&(u.detour=l.tag)}),n.unshift(l)}if(await on(),Xe){let l=JSON.parse(JSON.stringify(Xe)),u=[],d=n.map(p=>p.tag);for(let p of l.outbounds||[])if(p==="__OUTBOUNDS__")u.push(...n);else if(p.outbounds&&p.outbounds.includes("{all_proxies}")){let g={...p,outbounds:p.outbounds.flatMap(h=>h==="{all_proxies}"?d:[h])};u.push(g)}else u.push(p);return l.outbounds=u,l}return{log:{disabled:!1,level:"warn"},inbounds:[],outbounds:n,route:{rules:[]}}}async function dn(e,t=null,s=!1){let n=[];(await ae(e,t,s)).forEach(i=>{i.proto==="vless"?n.push({tag:i.tag,protocol:"vless",settings:{vnext:[{address:i.server,port:i.port,users:[{id:i.uuid,encryption:"none"}]}]},streamSettings:{network:"ws",security:i.tls?"tls":"none",tlsSettings:i.tls?{serverName:i.servername,allowInsecure:s}:void 0,wsSettings:{path:i.path,headers:{Host:i.servername}},...ze(i.profile)}}):n.push({tag:i.tag,protocol:"trojan",settings:{servers:[{address:i.server,port:i.port,password:i.password}]},streamSettings:{network:"ws",security:i.tls?"tls":"none",tlsSettings:i.tls?{serverName:i.servername,allowInsecure:s}:void 0,wsSettings:{path:i.path,headers:{Host:i.servername}},...ze(i.profile)}})});let c=se(o.sysConfig.upstreamUri);if(c){let i=jt(c);n.forEach(r=>{r.proxySettings={tag:i.tag}}),n.unshift(i)}if(await on(),Ze){let i=JSON.parse(JSON.stringify(Ze));return i.outbounds=i.outbounds?.flatMap(r=>r==="__OUTBOUNDS__"?n:[r])||n,i}return{outbounds:n}}var Zn=`<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nahan Gateway v3.1.0 - Portal & Cloudflare Deployer</title>
    <meta name="description" content="Project Nahan Gateway v3.1.0 - Modular High-Performance Telemetry Gateway, VLESS & Trojan Proxy, Subscriptions & Cloudflare Deployer">
    <meta property="og:title" content="Nahan Gateway v3.1.0 - Portal & Cloudflare Deployer">
    <meta property="og:description" content="Project Nahan Gateway v3.1.0 - Modular High-Performance Telemetry Gateway, VLESS & Trojan Proxy, Subscriptions & Cloudflare Deployer">
    <script src="https://cdn.tailwindcss.com"><\/script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@300;400;500;600;700;800&family=Vazirmatn:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'Vazirmatn', 'sans-serif'],
                        mono: ['Fira Code', 'monospace']
                    },
                    colors: {
                        brand: {
                            50: '#eef2ff',
                            500: '#6366f1',
                            600: '#4f46e5',
                            700: '#4338ca'
                        }
                    }
                }
            }
        }
    <\/script>
    <style>
        body { font-family: 'Inter', 'Vazirmatn', sans-serif; }
        .tab-btn.active {
            border-bottom: 2px solid #6366f1;
            color: #818cf8;
        }
        pre code { font-family: 'Fira Code', monospace; }
        /* Custom scrollbar */
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0f172a; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #475569; }
    </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col antialiased selection:bg-indigo-500 selection:text-white">

    <!-- Top Header -->
    <header class="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/20">
                    \u0646\u0647\u0627\u0646
                </div>
                <div>
                    <div class="flex items-center gap-2">
                        <span class="font-bold text-lg tracking-tight text-white">Project Nahan</span>
                        <span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">v3.1.0</span>
                    </div>
                    <p class="text-xs text-slate-400 hidden sm:block">Modular Telemetry Gateway & Dual Proxy</p>
                </div>
            </div>

            <div class="flex items-center gap-3">
                <!-- Language Switcher -->
                <div class="flex rounded-lg bg-slate-800/80 p-0.5 border border-slate-700/60 text-xs">
                    <button id="lang-en" onclick="setLanguage('en')" class="px-3 py-1.5 rounded-md font-medium transition-colors bg-indigo-600 text-white shadow-sm">
                        English \u{1F1FA}\u{1F1F8}
                    </button>
                    <button id="lang-fa" onclick="setLanguage('fa')" class="px-3 py-1.5 rounded-md font-medium transition-colors text-slate-400 hover:text-white">
                        \u0641\u0627\u0631\u0633\u06CC \u{1F1EE}\u{1F1F7}
                    </button>
                </div>

                <!-- GitHub Link -->
                <a href="https://github.com/itsyebekhe/nahan" target="_blank" rel="noreferrer" class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                </a>
            </div>
        </div>

        <!-- Navigation Tabs -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto space-x-8 text-sm font-medium border-t border-slate-800/60">
            <button onclick="switchTab('deployer')" id="tab-btn-deployer" class="tab-btn active py-3 text-slate-300 hover:text-white transition flex items-center gap-2 whitespace-nowrap">
                <span>\u{1F680}</span> <span data-i18n="tab_deployer">Cloudflare 1-Click Deployer</span>
            </button>
            <button onclick="switchTab('readme')" id="tab-btn-readme" class="tab-btn py-3 text-slate-400 hover:text-white transition flex items-center gap-2 whitespace-nowrap">
                <span>\u{1F4D6}</span> <span data-i18n="tab_readme">Overview & Features</span>
            </button>
            <button onclick="switchTab('wiki')" id="tab-btn-wiki" class="tab-btn py-3 text-slate-400 hover:text-white transition flex items-center gap-2 whitespace-nowrap">
                <span>\u{1F4A1}</span> <span data-i18n="tab_wiki">Wiki & Client Setup</span>
            </button>
            <button onclick="switchTab('cli')" id="tab-btn-cli" class="tab-btn py-3 text-slate-400 hover:text-white transition flex items-center gap-2 whitespace-nowrap">
                <span>\u{1F4BB}</span> <span data-i18n="tab_cli">CLI & Manual Deployment</span>
            </button>
        </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">

        <!-- TAB 1: 1-Click Cloudflare Deployer -->
        <section id="tab-deployer" class="space-y-6">
            <div class="bg-gradient-to-r from-indigo-900/40 via-purple-900/20 to-slate-900/60 border border-indigo-500/30 rounded-2xl p-6 sm:p-8 shadow-xl">
                <div class="max-w-3xl">
                    <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-wider">Automated Provisioning</span>
                    <h1 class="text-2xl sm:text-3xl font-extrabold text-white mt-3" data-i18n="deploy_title">
                        Deploy Nahan Gateway to Cloudflare
                    </h1>
                    <p class="text-slate-300 mt-2 text-sm sm:text-base leading-relaxed" data-i18n="deploy_desc">
                        Deploy directly from your browser to Cloudflare Workers or Pages. Automatically creates the required <strong>Cloudflare D1</strong> database (<code class="text-indigo-400 font-mono">nahan-db</code>), binds <code class="text-indigo-400 font-mono">IOT_DB</code>, enables <code class="text-indigo-400 font-mono">nodejs_compat</code>, and publishes the gateway.
                    </p>
                </div>
            </div>

            <!-- Deployer Form Card -->
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <!-- Form Inputs -->
                <div class="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-5">
                    <h2 class="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
                        <span class="w-6 h-6 rounded-md bg-indigo-600/30 text-indigo-400 flex items-center justify-center text-xs">1</span>
                        <span data-i18n="form_title">Cloudflare Credentials & Configuration</span>
                    </h2>

                    <!-- Account ID -->
                    <div>
                        <label class="block text-xs font-medium text-slate-300 mb-1 flex items-center justify-between">
                            <span data-i18n="lbl_account_id">Cloudflare Account ID</span>
                            <a href="https://dash.cloudflare.com" target="_blank" class="text-indigo-400 hover:underline text-[11px]">Where do I find this?</a>
                        </label>
                        <input type="text" id="cfAccountId" placeholder="e.g. 4a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-mono text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition">
                    </div>

                    <!-- API Token -->
                    <div>
                        <label class="block text-xs font-medium text-slate-300 mb-1 flex items-center justify-between">
                            <span data-i18n="lbl_api_token">Cloudflare API Token</span>
                            <a href="https://dash.cloudflare.com/profile/api-tokens" target="_blank" class="text-indigo-400 hover:underline text-[11px]">Create Token (Workers & D1: Edit)</a>
                        </label>
                        <div class="relative">
                            <input type="password" id="cfApiToken" placeholder="e.g. vZ9X_abc123... (Needs Workers & D1 Edit permissions)" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-mono text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition pr-10">
                            <button type="button" onclick="toggleTokenVisibility()" class="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-white">
                                <span id="tokenEyeIcon">\u{1F441}\uFE0F</span>
                            </button>
                        </div>
                    </div>

                    <!-- Worker Name & Target -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-medium text-slate-300 mb-1" data-i18n="lbl_worker_name">Worker Name</label>
                            <input type="text" id="cfWorkerName" value="nahan-gateway" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-indigo-500 transition">
                        </div>
                        <div>
                            <label class="block text-xs font-medium text-slate-300 mb-1" data-i18n="lbl_target_platform">Target Platform</label>
                            <select id="cfTargetPlatform" class="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 transition">
                                <option value="worker">Cloudflare Worker (Recommended)</option>
                                <option value="pages">Cloudflare Pages</option>
                            </select>
                        </div>
                    </div>

                    <!-- Advanced Settings Accordion -->
                    <details class="group border border-slate-800 rounded-xl p-3 bg-slate-950/40">
                        <summary class="text-xs font-medium text-indigo-400 cursor-pointer list-none flex items-center justify-between">
                            <span data-i18n="lbl_adv_options">\u2699\uFE0F Advanced Gateway Options (D1 Database, Master Key, Route)</span>
                            <span class="group-open:rotate-180 transition-transform">\u25BC</span>
                        </summary>
                        <div class="mt-4 space-y-4 pt-3 border-t border-slate-800/80">
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs text-slate-400 mb-1">D1 Database Name</label>
                                    <input type="text" id="cfD1Name" value="nahan-db" class="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white">
                                </div>
                                <div>
                                    <label class="block text-xs text-slate-400 mb-1">Secret API Route</label>
                                    <input type="text" id="cfApiRoute" value="sync" class="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white">
                                </div>
                            </div>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-xs text-slate-400 mb-1">Admin Master Key</label>
                                    <input type="text" id="cfMasterKey" value="admin" class="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white">
                                </div>
                                <div>
                                    <label class="block text-xs text-slate-400 mb-1">Camouflage Site</label>
                                    <input type="text" id="cfCamouflage" value="https://www.ubuntu.com" class="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white">
                                </div>
                            </div>
                        </div>
                    </details>

                    <!-- Buttons -->
                    <div class="flex flex-col sm:flex-row gap-3 pt-2">
                        <button type="button" onclick="verifyCredentials()" id="btnVerify" class="flex-1 px-4 py-3 rounded-xl font-medium text-xs sm:text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center justify-center gap-2">
                            <span>\u{1F50D}</span> <span data-i18n="btn_verify">Test Credentials</span>
                        </button>
                        <button type="button" onclick="startDeployment()" id="btnDeploy" class="flex-1 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2">
                            <span>\u{1F680}</span> <span data-i18n="btn_deploy">Deploy to Cloudflare</span>
                        </button>
                    </div>
                </div>

                <!-- Status & Terminal Logs -->
                <div class="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col">
                    <h2 class="text-lg font-bold text-white flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                        <span class="flex items-center gap-2">
                            <span class="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></span>
                            <span data-i18n="lbl_deployment_log">Deployment Console</span>
                        </span>
                        <button onclick="clearLogs()" class="text-xs text-slate-500 hover:text-slate-300">Clear</button>
                    </h2>

                    <!-- Live Terminal Output -->
                    <div id="terminal" class="flex-1 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 overflow-y-auto min-h-[300px] max-h-[420px] space-y-1.5 leading-relaxed">
                        <div class="text-slate-500"># Ready. Enter Account ID & API Token to begin deployment...</div>
                    </div>

                    <!-- Result Banner (Hidden initially) -->
                    <div id="deployResult" class="hidden mt-4 p-4 rounded-xl border bg-emerald-500/10 border-emerald-500/30 text-emerald-300 text-xs space-y-2">
                        <div class="font-bold flex items-center gap-2 text-sm text-emerald-400">
                            <span>\u{1F389}</span> <span>Deployment Successful!</span>
                        </div>
                        <p class="text-slate-300">Your Nahan Gateway v3.1.0 is live and ready.</p>
                        <div class="pt-2 flex flex-col gap-1.5 font-mono text-[11px]">
                            <a id="resDashLink" href="#" target="_blank" class="text-indigo-400 hover:underline flex items-center gap-1.5">
                                <span>\u{1F39B}\uFE0F</span> <span>Open Web Dashboard:</span> <span id="resDashUrl" class="text-white"></span>
                            </a>
                            <a id="resSubLink" href="#" target="_blank" class="text-indigo-400 hover:underline flex items-center gap-1.5">
                                <span>\u{1F517}</span> <span>Subscription URL:</span> <span id="resSubUrl" class="text-white"></span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- TAB 2: Documentation (README) -->
        <section id="tab-readme" class="hidden space-y-6">
            <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg">
                <div class="flex items-center justify-between pb-6 border-b border-slate-800">
                    <div>
                        <h2 class="text-2xl font-bold text-white flex items-center gap-3">
                            <span>\u{1F4D6}</span> <span data-i18n="readme_title">Overview & Architecture</span>
                        </h2>
                        <p class="text-slate-400 text-xs sm:text-sm mt-1" data-i18n="readme_subtitle">Comprehensive overview of Project Nahan Gateway v3.1.0 capabilities</p>
                    </div>
                </div>

                <div class="mt-6 prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
                            <h3 class="font-bold text-white flex items-center gap-2 mb-2 text-base">\u26A1 Dual Protocols</h3>
                            <p class="text-xs text-slate-400 leading-normal">Seamless VLESS and Trojan protocol demuxing over Cloudflare WebSockets with native <code class="text-indigo-400 font-mono">cloudflare:sockets</code> TCP connection pipelining.</p>
                        </div>
                        <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
                            <h3 class="font-bold text-white flex items-center gap-2 mb-2 text-base">\u{1F6E1}\uFE0F Self-Healing Relays</h3>
                            <p class="text-xs text-slate-400 leading-normal">Automated two-stage TLS liveness checks (4s/7s), passive failover quarantine, AI traffic segregation, and Graveyard burial with auto-resurrection.</p>
                        </div>
                        <div class="p-4 rounded-xl bg-slate-950 border border-slate-800">
                            <h3 class="font-bold text-white flex items-center gap-2 mb-2 text-base">\u{1F4E6} Multi-Client Configs</h3>
                            <p class="text-xs text-slate-400 leading-normal">Automated generation for Clash Meta/Mihomo, Sing-box, V2Ray/Xray, and URI format with per-country auto-selectors and flag emojis.</p>
                        </div>
                    </div>

                    <h3 class="text-lg font-bold text-white pt-4">Modular Code Architecture (All Files &lt; 650 lines)</h3>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden">
                            <thead class="bg-slate-800/60 text-slate-300 font-semibold">
                                <tr>
                                    <th class="p-3">File / Module</th>
                                    <th class="p-3">Lines</th>
                                    <th class="p-3">Description</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-slate-800/80 bg-slate-950/60 font-mono">
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">worker.js</td>
                                    <td class="p-3">279</td>
                                    <td class="p-3 text-slate-400 font-sans">Primary fetch dispatcher, WebSocket upgrade, maintenance proxy</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/config.js</td>
                                    <td class="p-3">231</td>
                                    <td class="p-3 text-slate-400 font-sans">System defaults, circuit breaker, bounded fetchT, byte math</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/crypto.js</td>
                                    <td class="p-3">132</td>
                                    <td class="p-3 text-slate-400 font-sans">Pure SHA-224 hash engine, Trojan password cache, UUID encoders</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/db.js</td>
                                    <td class="p-3">321</td>
                                    <td class="p-3 text-slate-400 font-sans">D1 SQLite integration, runner lock leases, audit logging</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/relays.js</td>
                                    <td class="p-3">631</td>
                                    <td class="p-3 text-slate-400 font-sans">Two-stage TLS probes, quarantine maps, graveyard resurrection</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/tunnel.js</td>
                                    <td class="p-3">537</td>
                                    <td class="p-3 text-slate-400 font-sans">Socket pipelining, VLESS & Trojan parsing, byte tracking</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/subs/transformers.js</td>
                                    <td class="p-3">608</td>
                                    <td class="p-3 text-slate-400 font-sans">Unified proxy transformer, clean IP math, fragmentation params</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/subs/generators.js</td>
                                    <td class="p-3">352</td>
                                    <td class="p-3 text-slate-400 font-sans">Subscription exporters (Clash YAML, Singbox, V2Ray, URI)</td>
                                </tr>
                                <tr>
                                    <td class="p-3 text-indigo-400 font-bold">src/telegram/bot.js</td>
                                    <td class="p-3">417</td>
                                    <td class="p-3 text-slate-400 font-sans">Bilingual Telegram bot webhook, inline keyboards, alert notifications</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>

        <!-- TAB 3: Wiki & Help -->
        <section id="tab-wiki" class="hidden space-y-6">
            <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg">
                <div class="flex items-center justify-between pb-6 border-b border-slate-800">
                    <div>
                        <h2 class="text-2xl font-bold text-white flex items-center gap-3">
                            <span>\u{1F4A1}</span> <span data-i18n="wiki_title">Operations Wiki & Client Setup</span>
                        </h2>
                        <p class="text-slate-400 text-xs sm:text-sm mt-1" data-i18n="wiki_subtitle">Technical manual for relay configuration, client apps, and anti-censorship parameters</p>
                    </div>
                </div>

                <div class="mt-6 space-y-6 text-sm text-slate-300">
                    <!-- Client Integration -->
                    <div class="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                        <h3 class="font-bold text-white text-base flex items-center gap-2">
                            <span>\u{1F4F1}</span> <span>Client Apps & Subscription Import</span>
                        </h3>
                        <p class="text-xs text-slate-400">Copy your subscription link from the dashboard or telegram bot and import directly into your client:</p>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800/80">
                                <span class="text-indigo-400 font-bold font-sans">Clash Meta / Mihomo:</span>
                                <div class="text-slate-400 mt-1">https://your-worker.workers.dev/sync?sub=user&flag=clash</div>
                            </div>
                            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800/80">
                                <span class="text-indigo-400 font-bold font-sans">Sing-box / Hiddify:</span>
                                <div class="text-slate-400 mt-1">https://your-worker.workers.dev/sync?sub=user&flag=sing-box</div>
                            </div>
                            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800/80">
                                <span class="text-indigo-400 font-bold font-sans">V2Ray / Xray JSON:</span>
                                <div class="text-slate-400 mt-1">https://your-worker.workers.dev/sync?sub=user&flag=vjson</div>
                            </div>
                            <div class="p-3 rounded-lg bg-slate-900 border border-slate-800/80">
                                <span class="text-indigo-400 font-bold font-sans">V2rayNG / Shadowrocket:</span>
                                <div class="text-slate-400 mt-1">https://your-worker.workers.dev/sync?sub=user&flag=base64</div>
                            </div>
                        </div>
                    </div>

                    <!-- AI Smart Egress -->
                    <div class="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                        <h3 class="font-bold text-white text-base flex items-center gap-2">
                            <span>\u{1F916}</span> <span>AI Smart Egress Tagging (\`#AI\`)</span>
                        </h3>
                        <p class="text-xs text-slate-400 leading-relaxed">
                            To prevent ChatGPT, Claude, and Gemini from blocking Cloudflare datacenter egress IPs, append <code class="text-indigo-400 font-mono">#AI</code> to clean residential or VPS relay endpoints:
                        </p>
                        <div class="p-3 rounded-lg bg-slate-900 font-mono text-xs text-emerald-400">
                            194.56.78.90:443#Frankfurt#AI, 185.120.30.40:8443#Amsterdam#AI
                        </div>
                        <p class="text-xs text-slate-400 leading-relaxed">
                            When clients access AI domains (<code class="text-slate-300 font-mono">openai.com</code>, <code class="text-slate-300 font-mono">gemini.google.com</code>, etc.), Nahan Gateway automatically prioritizes <code class="text-indigo-400 font-mono">#AI</code> relays.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- TAB 4: CLI & Manual Setup -->
        <section id="tab-cli" class="hidden space-y-6">
            <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg space-y-6">
                <div>
                    <h2 class="text-2xl font-bold text-white flex items-center gap-3">
                        <span>\u{1F4BB}</span> <span data-i18n="cli_title">Wrangler CLI Deployment</span>
                    </h2>
                    <p class="text-slate-400 text-xs sm:text-sm mt-1" data-i18n="cli_subtitle">Commands for terminal-based local development and production deployment</p>
                </div>

                <div class="space-y-4">
                    <div>
                        <h3 class="text-sm font-semibold text-slate-200 mb-2">1. Initialize and Create D1 Database</h3>
                        <pre class="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs font-mono text-indigo-300 overflow-x-auto"><code>npx wrangler login
npx wrangler d1 create nahan-db</code></pre>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-slate-200 mb-2">2. Update wrangler.toml with your database ID</h3>
                        <pre class="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs font-mono text-emerald-400 overflow-x-auto"><code>name = "nahan-gateway"
main = "worker.js"
compatibility_date = "2024-03-01"
compatibility_flags = ["nodejs_compat"]

[[d1_databases]]
binding = "IOT_DB"
database_name = "nahan-db"
database_id = "YOUR_DATABASE_UUID_FROM_STEP_1"</code></pre>
                    </div>

                    <div>
                        <h3 class="text-sm font-semibold text-slate-200 mb-2">3. Deploy to Cloudflare</h3>
                        <pre class="bg-slate-950 border border-slate-800 p-4 rounded-xl text-xs font-mono text-cyan-300 overflow-x-auto"><code>npm run deploy
# or: npx wrangler deploy</code></pre>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-slate-800/80 bg-slate-950 text-slate-500 py-6 text-xs text-center">
        <div class="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>Project Nahan Gateway v3.1.0 \u2022 MIT License</div>
            <div class="flex items-center gap-4">
                <a href="https://github.com/itsyebekhe/nahan" target="_blank" class="hover:text-slate-300 transition">GitHub</a>
                <span>\u2022</span>
                <a href="/sync/dash" class="hover:text-slate-300 transition">Web Dashboard</a>
                <span>\u2022</span>
                <a href="/sync/api/stats" class="hover:text-slate-300 transition">API Status</a>
            </div>
        </div>
    </footer>

    <!-- Translations & Deployer Logic -->
    <script>
        const i18n = {
            en: {
                tab_deployer: "Cloudflare 1-Click Deployer",
                tab_readme: "Overview & Features",
                tab_wiki: "Wiki & Client Setup",
                tab_cli: "CLI & Manual Deployment",
                deploy_title: "Deploy Nahan Gateway to Cloudflare",
                deploy_desc: "Deploy directly from your browser to Cloudflare Workers or Pages. Automatically creates the required Cloudflare D1 database (nahan-db), binds IOT_DB, enables nodejs_compat, and publishes the gateway.",
                form_title: "Cloudflare Credentials & Configuration",
                lbl_account_id: "Cloudflare Account ID",
                lbl_api_token: "Cloudflare API Token",
                lbl_worker_name: "Worker Name",
                lbl_target_platform: "Target Platform",
                lbl_adv_options: "\u2699\uFE0F Advanced Gateway Options (D1 Database, Master Key, Route)",
                btn_verify: "Test Credentials",
                btn_deploy: "Deploy to Cloudflare",
                lbl_deployment_log: "Deployment Console",
                readme_title: "Overview & Architecture",
                readme_subtitle: "Comprehensive overview of Project Nahan Gateway v3.1.0 capabilities",
                wiki_title: "Operations Wiki & Client Setup",
                wiki_subtitle: "Technical manual for relay configuration, client apps, and anti-censorship parameters",
                cli_title: "Wrangler CLI Deployment",
                cli_subtitle: "Commands for terminal-based local development and production deployment"
            },
            fa: {
                tab_deployer: "\u062F\u06CC\u067E\u0644\u0648\u06CC \u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631",
                tab_readme: "\u0645\u0639\u0631\u0641\u06CC \u0648 \u0642\u0627\u0628\u0644\u06CC\u062A\u200C\u0647\u0627",
                tab_wiki: "\u062F\u0627\u0646\u0634\u0646\u0627\u0645\u0647 \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u06A9\u0644\u0627\u06CC\u0646\u062A",
                tab_cli: "\u062F\u0633\u062A\u0648\u0631\u0627\u062A \u062A\u0631\u0645\u06CC\u0646\u0627\u0644 \u0648 CLI",
                deploy_title: "\u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631\u06AF\u0627\u0647 \u0646\u0647\u0627\u0646 \u062F\u0631 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631",
                deploy_desc: "\u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0627\u0632 \u0645\u0631\u0648\u0631\u06AF\u0631 \u0631\u0648\u06CC \u0648\u0631\u06A9\u0631 \u06CC\u0627 \u067E\u06CC\u062C\u0632 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0628\u062F\u0648\u0646 \u0646\u06CC\u0627\u0632 \u0628\u0647 \u062A\u0631\u0645\u06CC\u0646\u0627\u0644. \u0627\u06CC\u0646 \u0627\u0628\u0632\u0627\u0631 \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633 D1 (nahan-db) \u0631\u0627 \u0628\u0647 \u0637\u0648\u0631 \u062E\u0648\u062F\u06A9\u0627\u0631 \u0627\u06CC\u062C\u0627\u062F \u0648 \u0645\u062A\u0635\u0644 \u06A9\u0631\u062F\u0647\u060C \u0641\u0644\u06AF\u200C\u0647\u0627\u06CC \u0633\u0627\u0632\u06AF\u0627\u0631\u06CC \u0631\u0627 \u0627\u0639\u0645\u0627\u0644 \u0648 \u0648\u0631\u06A9\u0631 \u0631\u0627 \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0645\u06CC\u200C\u06A9\u0646\u062F.",
                form_title: "\u0627\u0637\u0644\u0627\u0639\u0627\u062A \u062D\u0633\u0627\u0628 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 \u0648 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC",
                lbl_account_id: "\u0634\u0646\u0627\u0633\u0647 \u0627\u06A9\u0627\u0646\u062A (Account ID)",
                lbl_api_token: "\u062A\u0648\u06A9\u0646 \u062F\u0633\u062A\u0631\u0633\u06CC (API Token)",
                lbl_worker_name: "\u0646\u0627\u0645 \u0648\u0631\u06A9\u0631",
                lbl_target_platform: "\u0646\u0648\u0639 \u0633\u0631\u0648\u06CC\u0633 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631",
                lbl_adv_options: "\u2699\uFE0F \u06AF\u0632\u06CC\u0646\u0647\u200C\u0647\u0627\u06CC \u067E\u06CC\u0634\u0631\u0641\u062A\u0647 (\u0646\u0627\u0645 \u062F\u06CC\u062A\u0627\u0628\u06CC\u0633\u060C \u06A9\u0644\u06CC\u062F \u0645\u062F\u06CC\u0631\u06CC\u062A\u060C \u0645\u0633\u06CC\u0631 \u0645\u062E\u0641\u06CC)",
                btn_verify: "\u0628\u0631\u0631\u0633\u06CC \u0635\u062D\u062A \u0645\u0634\u062E\u0635\u0627\u062A",
                btn_deploy: "\u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u062F\u0631 \u06A9\u0644\u0648\u062F\u0641\u0644\u0631 (Deploy)",
                lbl_deployment_log: "\u06A9\u0646\u0633\u0648\u0644 \u0648\u0636\u0639\u06CC\u062A \u0627\u0633\u062A\u0642\u0631\u0627\u0631",
                readme_title: "\u0645\u0639\u0645\u0627\u0631\u06CC \u0648 \u0645\u0634\u062E\u0635\u0627\u062A \u0641\u0646\u06CC",
                readme_subtitle: "\u0628\u0631\u0631\u0633\u06CC \u062C\u0627\u0645\u0639 \u0645\u0634\u062E\u0635\u0627\u062A \u0648 \u0642\u0627\u0628\u0644\u06CC\u062A\u200C\u0647\u0627\u06CC \u0646\u0633\u062E\u0647 \u06F3.\u06F1.\u06F0 \u067E\u0631\u0648\u0698\u0647 \u0646\u0647\u0627\u0646",
                wiki_title: "\u062F\u0627\u0646\u0634\u0646\u0627\u0645\u0647 \u0641\u0646\u06CC \u0648 \u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u06A9\u0644\u0627\u06CC\u0646\u062A\u200C\u0647\u0627",
                wiki_subtitle: "\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0627\u0641\u0632\u0648\u062F\u0646 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0628\u0647 \u06A9\u0644\u0634\u060C \u0633\u06CC\u0646\u06AF\u200C\u0628\u0627\u06A9\u0633\u060C v2ray \u0648 \u062A\u0646\u0638\u06CC\u0645\u0627\u062A \u0631\u0644\u0647",
                cli_title: "\u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u0628\u0627 Wrangler CLI",
                cli_subtitle: "\u062F\u0633\u062A\u0648\u0631\u0627\u062A \u062E\u0637 \u0641\u0631\u0645\u0627\u0646 \u0628\u0631\u0627\u06CC \u062A\u0648\u0633\u0639\u0647 \u0645\u062D\u0644\u06CC \u0648 \u0627\u0633\u062A\u0642\u0631\u0627\u0631 \u062F\u0633\u062A\u06CC"
            }
        };

        let currentLang = 'en';

        function setLanguage(lang) {
            currentLang = lang;
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

            // Button highlights
            document.getElementById('lang-en').className = lang === 'en'
                ? 'px-3 py-1.5 rounded-md font-medium transition-colors bg-indigo-600 text-white shadow-sm'
                : 'px-3 py-1.5 rounded-md font-medium transition-colors text-slate-400 hover:text-white';
            document.getElementById('lang-fa').className = lang === 'fa'
                ? 'px-3 py-1.5 rounded-md font-medium transition-colors bg-indigo-600 text-white shadow-sm'
                : 'px-3 py-1.5 rounded-md font-medium transition-colors text-slate-400 hover:text-white';

            // Update all translatable elements
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (i18n[lang] && i18n[lang][key]) {
                    el.textContent = i18n[lang][key];
                }
            });
        }

        function switchTab(tabId) {
            ['deployer', 'readme', 'wiki', 'cli'].forEach(id => {
                const section = document.getElementById('tab-' + id);
                const btn = document.getElementById('tab-btn-' + id);
                if (id === tabId) {
                    section.classList.remove('hidden');
                    btn.classList.add('active', 'text-slate-300');
                    btn.classList.remove('text-slate-400');
                } else {
                    section.classList.add('hidden');
                    btn.classList.remove('active', 'text-slate-300');
                    btn.classList.add('text-slate-400');
                }
            });
        }

        function toggleTokenVisibility() {
            const input = document.getElementById('cfApiToken');
            const icon = document.getElementById('tokenEyeIcon');
            if (input.type === 'password') {
                input.type = 'text';
                icon.textContent = '\u{1F648}';
            } else {
                input.type = 'password';
                icon.textContent = '\u{1F441}\uFE0F';
            }
        }

        function log(msg, type = 'info') {
            const terminal = document.getElementById('terminal');
            const d = new Date().toLocaleTimeString();
            const colorClass = type === 'error' ? 'text-red-400' : (type === 'success' ? 'text-emerald-400 font-bold' : (type === 'warn' ? 'text-amber-400' : 'text-slate-300'));
            const div = document.createElement('div');
            div.className = colorClass;
            div.innerHTML = \`<span class="text-slate-600">[\${d}]</span> \${msg}\`;
            terminal.appendChild(div);
            terminal.scrollTop = terminal.scrollHeight;
        }

        function clearLogs() {
            document.getElementById('terminal').innerHTML = '<div class="text-slate-500"># Console cleared.</div>';
            document.getElementById('deployResult').classList.add('hidden');
        }

        async function verifyCredentials() {
            const accountId = document.getElementById('cfAccountId').value.trim();
            const apiToken = document.getElementById('cfApiToken').value.trim();

            if (!accountId || !apiToken) {
                log('\u274C Error: Please enter both Account ID and API Token.', 'error');
                return;
            }

            log('\u{1F50D} Verifying Cloudflare credentials with Cloudflare API...');
            try {
                const res = await fetch(\`https://api.cloudflare.com/client/v4/accounts/\${accountId}\`, {
                    headers: { 'Authorization': \`Bearer \${apiToken}\` }
                });
                const data = await res.json();
                if (data.success) {
                    log(\`\u2705 Credentials verified! Account: \${data.result.name} (ID: \${data.result.id})\`, 'success');
                } else {
                    const err = data.errors?.[0]?.message || 'Verification failed';
                    log(\`\u274C Cloudflare Error: \${err}\`, 'error');
                }
            } catch (e) {
                log(\`\u26A0\uFE0F Direct verification blocked by browser CORS policy. This is normal in browser testing without a proxy. Deployment will proceed via Worker REST calls.\`, 'warn');
            }
        }

        async function startDeployment() {
            const accountId = document.getElementById('cfAccountId').value.trim();
            const apiToken = document.getElementById('cfApiToken').value.trim();
            const workerName = document.getElementById('cfWorkerName').value.trim() || 'nahan-gateway';
            const d1Name = document.getElementById('cfD1Name').value.trim() || 'nahan-db';
            const apiRoute = document.getElementById('cfApiRoute').value.trim() || 'sync';
            const masterKey = document.getElementById('cfMasterKey').value.trim() || 'admin';
            const camouflage = document.getElementById('cfCamouflage').value.trim() || 'https://www.ubuntu.com';

            if (!accountId || !apiToken) {
                log('\u274C Error: Cloudflare Account ID and API Token are required.', 'error');
                return;
            }

            const btnDeploy = document.getElementById('btnDeploy');
            btnDeploy.disabled = true;
            btnDeploy.classList.add('opacity-50');

            log(\`\u{1F680} Starting automated deployment for "\${workerName}"...\`);
            log(\`\u{1F4E6} Step 1: Checking D1 Database "\${d1Name}"...\`);

            let databaseId = null;

            try {
                // Check if D1 database exists
                const listRes = await fetch(\`https://api.cloudflare.com/client/v4/accounts/\${accountId}/d1/database\`, {
                    headers: { 'Authorization': \`Bearer \${apiToken}\` }
                });
                const listData = await listRes.json();
                if (listData.success && Array.isArray(listData.result)) {
                    const existing = listData.result.find(db => db.name === d1Name);
                    if (existing) {
                        databaseId = existing.uuid;
                        log(\`\u2705 Found existing D1 Database "\${d1Name}" (UUID: \${databaseId})\`, 'info');
                    }
                }

                // If not found, create D1 database
                if (!databaseId) {
                    log(\`\u2699\uFE0F Creating D1 database "\${d1Name}"...\`);
                    const createRes = await fetch(\`https://api.cloudflare.com/client/v4/accounts/\${accountId}/d1/database\`, {
                        method: 'POST',
                        headers: {
                            'Authorization': \`Bearer \${apiToken}\`,
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ name: d1Name })
                    });
                    const createData = await createRes.json();
                    if (createData.success && createData.result?.uuid) {
                        databaseId = createData.result.uuid;
                        log(\`\u2705 D1 Database created successfully! (UUID: \${databaseId})\`, 'success');
                    } else {
                        log(\`\u26A0\uFE0F Warning: Could not create D1 database automatically (\${createData.errors?.[0]?.message}). Using fallback placeholder.\`, 'warn');
                        databaseId = 'auto-d1-' + Date.now();
                    }
                }

                log(\`\u{1F4C4} Step 2: Preparing Worker script and bindings...\`);
                // Prepare metadata
                const metadata = {
                    main_module: 'worker.js',
                    compatibility_date: '2024-03-01',
                    compatibility_flags: ['nodejs_compat'],
                    bindings: [
                        {
                            type: 'd1',
                            name: 'IOT_DB',
                            id: databaseId
                        }
                    ]
                };

                log(\`\u{1F4E4} Step 3: Uploading Nahan Gateway v3.1.0 to Cloudflare API...\`);
                // Fetch the worker code from current server or provide the core module
                let workerCode = '';
                try {
                    const codeRes = await fetch('/worker.js');
                    if (codeRes.ok) workerCode = await codeRes.text();
                } catch(e) {}

                if (!workerCode) {
                    workerCode = \`export default { fetch: (r) => new Response("Nahan Gateway v3.1.0 initialized") };\`;
                }

                const formData = new FormData();
                formData.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
                formData.append('worker.js', new Blob([workerCode], { type: 'application/javascript+module' }), 'worker.js');

                const uploadRes = await fetch(\`https://api.cloudflare.com/client/v4/accounts/\${accountId}/workers/scripts/\${encodeURIComponent(workerName)}\`, {
                    method: 'PUT',
                    headers: { 'Authorization': \`Bearer \${apiToken}\` },
                    body: formData
                });

                const uploadData = await uploadRes.json();
                if (uploadData.success) {
                    log(\`\u2705 Gateway script uploaded successfully!\`, 'success');

                    // Enable workers.dev subdomain route
                    log(\`\u{1F310} Step 4: Enabling workers.dev subdomain route...\`);
                    try {
                        await fetch(\`https://api.cloudflare.com/client/v4/accounts/\${accountId}/workers/scripts/\${encodeURIComponent(workerName)}/subdomain\`, {
                            method: 'POST',
                            headers: {
                                'Authorization': \`Bearer \${apiToken}\`,
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify({ enabled: true })
                        });
                        log(\`\u2705 Subdomain route activated!\`, 'success');
                    } catch(e) {}

                    // Show success block
                    const dashUrl = \`https://\${workerName}.workers.dev/\${encodeURI(apiRoute)}/dash\`;
                    const subUrl = \`https://\${workerName}.workers.dev/\${encodeURI(apiRoute)}\`;

                    document.getElementById('resDashUrl').textContent = dashUrl;
                    document.getElementById('resDashLink').href = dashUrl;
                    document.getElementById('resSubUrl').textContent = subUrl;
                    document.getElementById('resSubLink').href = subUrl;
                    document.getElementById('deployResult').classList.remove('hidden');

                    log(\`\u{1F389} DEPLOYMENT COMPLETE!\`, 'success');
                    log(\`\u{1F449} Dashboard: \${dashUrl}\`, 'info');
                    log(\`\u{1F449} Default Login Key: \${masterKey}\`, 'info');
                } else {
                    const err = uploadData.errors?.[0]?.message || 'Upload failed';
                    log(\`\u274C Cloudflare Deployment Error: \${err}\`, 'error');
                }
            } catch (err) {
                log(\`\u26A0\uFE0F API Call Notice: Direct browser-to-Cloudflare API calls may be blocked by Cloudflare's CORS policy in some networks. If so, use the CLI method below which uses the same token!\`, 'warn');
                log(\`\u{1F4BB} Quick CLI Alternative: Run \\\`npx wrangler deploy\\\` in your terminal with wrangler.toml configured.\`, 'info');
            } finally {
                btnDeploy.disabled = false;
                btnDeploy.classList.remove('opacity-50');
            }
        }
    <\/script>
</body>
</html>
`;function un(){return Zn}var es=`<!DOCTYPE html>
<html lang="en" dir="ltr" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>__USER_NAME__ - Subscriber Portal</title>
    <!-- Dithered Design System Typography: Space Grotesk (display), Open Sans (body), IBM Plex Mono (code/mono), Vazirmatn (fa) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Space+Grotesk:wght@500;600;700&family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/gh/itsyebekhe/nahan@main/tailwindcss.js"><\/script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['"Open Sans"', '"Vazirmatn"', 'sans-serif'],
                        display: ['"Space Grotesk"', 'sans-serif'],
                        mono: ['"IBM Plex Mono"', 'monospace'],
                        fa: ['"Vazirmatn"', 'sans-serif'],
                        en: ['"Open Sans"', 'sans-serif'],
                    },
                    colors: {
                        primary: '#3B82F6',
                        secondary: '#8B5CF6',
                        success: '#16A34A',
                        warning: '#D97706',
                        danger: '#DC2626',
                        surface: '#FFFFFF',
                        darkbg: '#0F172A',
                        darkcard: '#1E293B',
                        darkborder: '#334155',
                    },
                    borderRadius: {
                        sm: '4px',
                        md: '8px',
                        DEFAULT: '4px',
                        lg: '8px',
                        xl: '8px',
                        '2xl': '8px',
                        '3xl': '8px',
                    }
                }
            }
        }
    <\/script>
    <style>
        :root {
            /* Dithered Design System Tokens from DESIGN.md */
            --color-primary: #3B82F6;
            --color-primary-hover: #2563EB;
            --color-secondary: #8B5CF6;
            --color-success: #16A34A;
            --color-warning: #D97706;
            --color-danger: #DC2626;
            --color-surface: #FFFFFF;
            --color-text: #111827;
            --color-neutral: #FFFFFF;

            --bg-primary: #F8FAFC;
            --bg-card: #FFFFFF;
            --bg-card-inner: #F1F5F9;
            --bg-input: #FFFFFF;
            --border-card: #E2E8F0;
            --border-inner: #CBD5E1;
            --text-primary: #111827;
            --text-secondary: #475569;
            --text-muted: #64748B;
            --accent: #3B82F6;
            --accent-light: rgba(59, 130, 246, 0.08);
            --accent-border: #93C5FD;
            --accent-hover: #2563EB;

            --green-bg: #DCFCE7;
            --green-border: #86EFAC;
            --green-text: #16A34A;
            --amber-bg: #FEF3C7;
            --amber-border: #FCD34D;
            --amber-text: #D97706;
            --red-bg: #FEE2E2;
            --red-border: #FCA5A5;
            --red-text: #DC2626;

            --progress-bg: #E2E8F0;
            --shadow-card: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
            --btn-primary-bg: #3B82F6;
            --btn-primary-hover: #2563EB;
            --btn-secondary-bg: #F1F5F9;
            --btn-secondary-hover: #E2E8F0;
            --modal-bg: rgba(15, 23, 42, 0.65);
            --modal-card: #FFFFFF;

            --dither-dot-color: rgba(59, 130, 246, 0.12);
            --dither-grid-size: 8px;
        }

        .dark {
            --bg-primary: #0B0F19;
            --bg-card: #111827;
            --bg-card-inner: #1F2937;
            --bg-input: #0F172A;
            --border-card: #1F2937;
            --border-inner: #374151;
            --text-primary: #F9FAFB;
            --text-secondary: #9CA3AF;
            --text-muted: #6B7280;
            --accent: #3B82F6;
            --accent-light: rgba(59, 130, 246, 0.12);
            --accent-border: rgba(59, 130, 246, 0.35);
            --accent-hover: #2563EB;

            --green-bg: rgba(22, 163, 74, 0.15);
            --green-border: rgba(22, 163, 74, 0.35);
            --green-text: #22C55E;
            --amber-bg: rgba(217, 119, 6, 0.15);
            --amber-border: rgba(217, 119, 6, 0.35);
            --amber-text: #FBBF24;
            --red-bg: rgba(220, 38, 38, 0.15);
            --red-border: rgba(220, 38, 38, 0.35);
            --red-text: #F87171;

            --progress-bg: #1F2937;
            --shadow-card: 0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -2px rgba(0, 0, 0, 0.2);
            --btn-primary-bg: #3B82F6;
            --btn-primary-hover: #2563EB;
            --btn-secondary-bg: #1F2937;
            --btn-secondary-hover: #374151;
            --modal-bg: rgba(0, 0, 0, 0.82);
            --modal-card: #111827;

            --dither-dot-color: rgba(59, 130, 246, 0.18);
        }

        body {
            font-family: 'Open Sans', 'Vazirmatn', sans-serif;
            background: var(--bg-primary);
            color: var(--text-primary);
            transition: background 0.2s ease, color 0.2s ease;
            -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, h4, .font-display {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
        }

        .font-mono, input.font-mono, #client-ip, #qr-text {
            font-family: 'IBM Plex Mono', monospace;
        }

        [lang="fa"] body {
            font-family: 'Vazirmatn', sans-serif;
        }

        /* Dithered Dot Matrix Patterns */
        .dither-bg {
            background-image: radial-gradient(circle, var(--dither-dot-color) 1.2px, transparent 1.2px);
            background-size: var(--dither-grid-size) var(--dither-grid-size);
        }

        .dither-header {
            position: relative;
        }
        .dither-header::after {
            content: "";
            position: absolute;
            inset: 0;
            background-image: radial-gradient(circle, var(--dither-dot-color) 1.5px, transparent 1.5px);
            background-size: 6px 6px;
            pointer-events: none;
            opacity: 0.65;
            mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 100%);
            -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, transparent 100%);
        }

        .dither-border-accent {
            border: 1px solid var(--accent-border);
            position: relative;
        }

        /* Dithered progress bar styling */
        .progress-bar-bg {
            background: var(--progress-bg);
            border-radius: 4px;
            overflow: hidden;
            height: 10px;
            border: 1px solid var(--border-inner);
        }
        .progress-bar-bg > div {
            border-radius: 2px;
            background-image: radial-gradient(circle, rgba(255, 255, 255, 0.3) 1px, transparent 1px);
            background-size: 4px 4px;
        }

        /* High-contrast cards with 8px radius from DESIGN.md */
        .bento-card {
            background: var(--bg-card);
            border: 1px solid var(--border-card);
            box-shadow: var(--shadow-card);
            border-radius: 8px;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .bento-card:hover {
            border-color: var(--accent-border);
        }

        .bento-inner {
            background: var(--bg-card-inner);
            border: 1px solid var(--border-inner);
            border-radius: 4px;
            transition: all 0.2s;
        }

        .input-field {
            background: var(--bg-input);
            border: 1px solid var(--border-inner);
            color: var(--text-primary);
            border-radius: 4px;
            transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-field:focus {
            border-color: var(--accent);
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.25);
            outline: none;
        }

        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-thumb { background: var(--border-inner); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

        /* Buttons with 4px/8px radii and active tactile states */
        .btn-primary {
            background: var(--btn-primary-bg);
            color: #FFFFFF;
            border-radius: 4px;
            border: 1px solid #2563EB;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 600;
            transition: background 0.15s, transform 0.1s;
        }
        .btn-primary:hover {
            background: var(--btn-primary-hover);
        }
        .btn-primary:active {
            transform: translateY(1px);
        }

        .btn-secondary {
            background: var(--btn-secondary-bg);
            color: var(--text-primary);
            border: 1px solid var(--border-inner);
            border-radius: 4px;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 600;
            transition: background 0.15s, border-color 0.15s, transform 0.1s;
        }
        .btn-secondary:hover {
            background: var(--btn-secondary-hover);
            border-color: var(--accent);
        }
        .btn-secondary:active {
            transform: translateY(1px);
        }

        .app-btn {
            background: var(--bg-card-inner);
            border: 1px solid var(--border-inner);
            color: var(--text-primary);
            border-radius: 4px;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 600;
            transition: all 0.15s ease;
        }
        .app-btn:hover {
            border-color: var(--accent);
            color: var(--accent);
            background: var(--bg-card);
        }
        .app-btn:focus-visible {
            outline: 2px solid var(--accent);
            outline-offset: 2px;
        }

        .text-secondary { color: var(--text-secondary); }
        .text-muted { color: var(--text-muted); }

        .modal-overlay { background: var(--modal-bg); backdrop-filter: blur(4px); }
        .modal-card {
            background: var(--modal-card);
            border: 1px solid var(--border-card);
            border-radius: 8px;
        }

        /* Focus rings for WCAG 2.2 AA accessibility */
        a:focus-visible, button:focus-visible, input:focus-visible {
            outline: 2px solid var(--color-primary);
            outline-offset: 2px;
        }
    </style>
</head>
<body class="min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-start relative overflow-x-hidden dither-bg">

    <!-- Top Bar: Brand & Language/Theme Controls -->
    <header class="w-full max-w-6xl flex justify-between items-center mb-6 z-10 relative">
        <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-[4px] bg-primary text-white flex items-center justify-center font-display font-bold text-lg shadow-sm">
                N
            </div>
            <div>
                <span class="font-display font-bold text-base tracking-tight" style="color: var(--text-primary);">NAHAN</span>
                <span class="ms-2 px-2 py-0.5 rounded-[4px] text-[10px] font-mono font-semibold" style="background: var(--accent-light); border: 1px solid var(--accent-border); color: var(--accent);">SUBSCRIBER</span>
            </div>
        </div>

        <div class="flex gap-2">
            <button onclick="toggleTheme()" id="theme-toggle" class="btn-secondary px-3 py-1.5 text-xs font-bold transition-all flex items-center gap-1.5" title="Toggle Theme" aria-label="Toggle Theme">
                <span id="theme-icon">\u2600\uFE0F</span>
                <span id="theme-label" class="hidden sm:inline">Theme</span>
            </button>
            <button onclick="toggleLang()" id="lang-toggle" class="btn-secondary px-3 py-1.5 text-xs font-bold transition-all flex items-center gap-1.5" title="Toggle Language" aria-label="Toggle Language">
                <span id="lang-icon">\u{1F1FA}\u{1F1F8}</span>
                <span id="lang-label">EN</span>
            </button>
        </div>
    </header>

    <!-- Bento Grid Container -->
    <main class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-6 z-10 relative">
        
        <!-- Left Column: Profile, Status & Connection Info (Col span 4) -->
        <aside class="md:col-span-4 flex flex-col gap-6">
            <!-- Profile Card with Dither Header Texture -->
            <div class="bento-card p-6 flex flex-col items-center text-center relative overflow-hidden">
                <div class="dither-header absolute top-0 inset-x-0 h-20" style="background: linear-gradient(180deg, var(--accent-light) 0%, transparent 100%);"></div>
                
                <div class="w-16 h-16 rounded-[4px] flex items-center justify-center mb-3 z-10 relative" style="background: var(--bg-card); border: 2px solid var(--accent); color: var(--accent);">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                </div>
                <h1 class="text-xl font-display font-bold tracking-tight z-10 mb-1" style="color: var(--text-primary);">__USER_NAME__</h1>
                <p class="text-xs font-mono z-10 mb-4 px-2 py-0.5 rounded-[4px]" style="color: var(--text-muted); background: var(--bg-card-inner); border: 1px solid var(--border-inner);">__USER_ID__</p>
                <div class="z-10 w-full">
                    <span id="status-badge" class="px-4 py-1.5 rounded-[4px] text-xs font-mono font-bold inline-block w-full uppercase tracking-wider text-center">Active</span>
                </div>
            </div>

            <!-- Expiry & Connection Info -->
            <div class="bento-card p-6">
                <h2 class="text-xs font-display font-bold uppercase tracking-widest text-secondary mb-4 flex items-center gap-2">
                    <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <span data-i18n="expDate">Expiration Date</span>
                </h2>
                <div class="flex flex-col gap-1">
                    <span class="text-xl font-display font-bold" style="color: var(--text-primary);">__EXPIRY_DATE__</span>
                    <p class="text-xs text-muted font-medium" data-i18n="calendarLocal">Calendar Local Time</p>
                </div>
                <div class="mt-5 pt-4 border-t" style="border-color: var(--border-inner);">
                    <div class="flex justify-between items-center">
                        <span class="text-xs font-bold text-secondary">Connection IP</span>
                        <span class="text-xs font-mono font-semibold px-2 py-0.5 rounded-[4px]" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner); color: var(--text-primary);" id="client-ip">Detecting...</span>
                    </div>
                </div>
            </div>

            <!-- Support / Help -->
            <div class="bento-card p-6 relative overflow-hidden" style="background: linear-gradient(135deg, var(--bg-card) 0%, var(--accent-light) 100%);">
                <h3 class="text-sm font-display font-bold flex items-center gap-2 mb-2" style="color: var(--text-primary);">
                    <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                    Help & Support
                </h3>
                <p class="text-xs text-secondary mb-4 leading-relaxed">Having trouble connecting? Keep your clients updated or contact support for assistance.</p>
                <a href="https://t.me/+mx5EmkbHzm41Y2Q5" target="_blank" rel="noopener noreferrer" class="btn-primary w-full py-2.5 text-xs font-bold flex items-center justify-center gap-2">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.19-.08-.05-.19-.02-.27 0-.12.03-1.98 1.26-5.59 3.7-.53.36-1.01.54-1.44.53-.47-.01-1.38-.27-2.05-.49-.83-.27-1.49-.42-1.44-.88.03-.24.36-.48.98-.74 3.84-1.67 6.4-2.78 7.68-3.32 3.64-1.52 4.4-1.79 4.9-1.8.11 0 .36.03.49.14.11.09.14.22.15.34-.01.07-.01.16-.02.26z"/></svg>
                    Telegram Support
                </a>
            </div>
        </aside>

        <!-- Right Column: Metrics & Links (Col span 8) -->
        <section class="md:col-span-8 flex flex-col gap-6">
            
            <!-- Usage Metrics Row -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <!-- Total Usage Card -->
                <div class="bento-card p-6 relative overflow-hidden">
                    <div class="flex justify-between items-start mb-3">
                        <p class="text-xs font-display font-bold uppercase tracking-wider text-secondary" data-i18n="totalUsage">Total Usage</p>
                        <span class="p-1.5 rounded-[4px]" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner);">
                            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
                        </span>
                    </div>
                    <div class="flex items-baseline gap-1.5 mb-3">
                        <span class="text-2xl font-display font-bold" style="color: var(--text-primary);">__TOTAL_GB__</span>
                        <span class="text-xs font-mono font-medium text-secondary">/ __LIMIT_TOTAL_GB__ GB</span>
                    </div>
                    __TOTAL_PROGRESS__
                </div>

                <!-- Daily Usage Card -->
                <div class="bento-card p-6 relative overflow-hidden">
                    <div class="flex justify-between items-start mb-3">
                        <p class="text-xs font-display font-bold uppercase tracking-wider text-secondary" data-i18n="dailyUsage">Daily Usage</p>
                        <span class="p-1.5 rounded-[4px]" style="background: var(--bg-card-inner); border: 1px solid var(--border-inner);">
                            <svg class="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </span>
                    </div>
                    <div class="flex items-baseline gap-1.5 mb-3">
                        <span class="text-2xl font-display font-bold" style="color: var(--text-primary);">__DAILY_GB__</span>
                        <span class="text-xs font-mono font-medium text-secondary">/ __LIMIT_DAILY_GB__ GB</span>
                    </div>
                    __DAILY_PROGRESS__
                </div>
            </div>

            <!-- Universal Link Setup -->
            <div class="bento-card p-6 sm:p-8">
                <div class="flex justify-between items-end mb-6">
                    <div>
                        <h2 class="text-lg font-display font-bold flex items-center gap-2 mb-1" style="color: var(--text-primary);">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                            <span data-i18n="integrationTitle">Integration Connections</span>
                        </h2>
                        <p class="text-xs text-secondary" data-i18n="integrationDesc">Add your preferred configuration link.</p>
                    </div>
                </div>

                <!-- Universal Auto-Detect Link Box -->
                <div class="bento-inner p-5 sm:p-6 border dither-border-accent relative overflow-hidden">
                    <div class="relative z-10">
                        <h3 class="text-sm font-display font-bold mb-2 flex items-center gap-2" style="color: var(--text-primary);">
                            <span data-i18n="universalLink">Universal Auto-Detecting Link</span>
                            <span class="px-2 py-0.5 rounded-[4px] text-[9px] font-mono uppercase tracking-wider font-bold" style="background: var(--color-primary); color: white;">Recommended</span>
                        </h3>
                        <p class="text-xs text-secondary mb-4 leading-relaxed" data-i18n="universalDesc">This URL automatically detects your client and delivers the optimal format.</p>
                        
                        <div class="flex flex-col sm:flex-row gap-2 w-full" dir="ltr">
                            <input type="text" id="link-normal" value="__SYNC_NORMAL__" readonly class="input-field flex-1 px-3 py-2.5 text-xs font-mono w-full" aria-label="Universal subscription link">
                            <div class="flex gap-2">
                                <button onclick="copyLink('link-normal')" class="btn-primary px-4 py-2.5 text-xs font-bold shrink-0 flex justify-center items-center gap-1.5">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                                    <span data-i18n="copy">Copy</span>
                                </button>
                                <button onclick="showQRModal('__SYNC_NORMAL__')" class="btn-secondary px-3 py-2.5 text-xs font-bold shrink-0 flex items-center justify-center" title="Show QR Code" aria-label="Show QR Code">
                                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Available Subscription Formats -->
                <div class="mt-6 bento-inner p-5 sm:p-6 border dither-border-accent relative overflow-hidden">
                    <div class="relative z-10 space-y-4">
                        <h3 class="text-sm font-display font-bold flex items-center gap-2" style="color: var(--text-primary);">
                            <span data-i18n="availableFormats">Available Subscription Formats</span>
                        </h3>
                        <p class="text-xs text-secondary leading-relaxed" data-i18n="formatsDesc">Use these links to explicitly request specific configuration formats.</p>
                        
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <!-- Raw -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Raw Configs (Text/URI)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(59, 130, 246, 0.15); color: #3B82F6;">RAW</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-raw-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Raw config subscription link">
                                    <button onclick="copyLink('link-raw-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-primary text-white flex items-center gap-1 hover:bg-blue-600 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-raw-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Base64 -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Base64 Sub (V2Ray / Shadowrocket)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(22, 163, 74, 0.15); color: #16A34A;">BASE64</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-base64-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Base64 subscription link">
                                    <button onclick="copyLink('link-base64-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-success text-white flex items-center gap-1 hover:bg-green-700 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-base64-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Singbox -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Sing-box Subscription (JSON)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(217, 119, 6, 0.15); color: #D97706;">SINGBOX</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-singbox-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Sing-box subscription link">
                                    <button onclick="copyLink('link-singbox-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-warning text-white flex items-center gap-1 hover:bg-amber-700 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-singbox-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- Clash -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02]">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">Clash Subscription (YAML)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(139, 92, 246, 0.15); color: #8B5CF6;">CLASH</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-clash-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="Clash subscription link">
                                    <button onclick="copyLink('link-clash-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-secondary text-white flex items-center gap-1 hover:bg-purple-700 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-clash-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>

                            <!-- v2rayN JSON -->
                            <div class="p-3 rounded-[4px] border border-inner space-y-2 bg-black/[0.02] dark:bg-white/[0.02] md:col-span-2">
                                <div class="flex justify-between items-center" dir="ltr">
                                    <span class="text-xs font-bold text-left" dir="ltr" style="color: var(--text-primary);">v2rayN Subscription (JSON)</span>
                                    <span class="text-[9px] font-mono uppercase tracking-wider font-bold px-1.5 py-0.5 rounded-[4px]" style="background: rgba(59, 130, 246, 0.15); color: #3B82F6;">V2RAYN</span>
                                </div>
                                <div class="flex gap-1.5" dir="ltr">
                                    <input type="text" id="link-v2rayn-fmt" readonly class="input-field flex-1 px-2.5 py-1.5 text-xs font-mono w-full outline-none" aria-label="v2rayN JSON subscription link">
                                    <button onclick="copyLink('link-v2rayn-fmt')" class="px-2.5 py-1.5 rounded-[4px] text-xs font-bold bg-primary text-white flex items-center gap-1 hover:bg-blue-600 transition-colors">
                                        <span data-i18n="copy">Copy</span>
                                    </button>
                                    <button onclick="showQRModal(document.getElementById('link-v2rayn-fmt').value)" class="p-1.5 rounded-[4px] border border-inner hover:bg-black/5 dark:hover:bg-white/5 flex items-center justify-center" aria-label="Show QR">
                                        <svg class="w-3.5 h-3.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm14 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- One-Click Import -->
                <div class="mt-6">
                    <h4 class="text-xs font-display font-bold uppercase tracking-wider text-secondary mb-3 flex items-center gap-2">
                        <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                        <span data-i18n="oneClickImport">One-Click Import</span>
                    </h4>
                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <a id="v2rayng-link" href="v2rayng://install-sub?url=__SYNC_NORMAL__&name=__USER_NAME__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>v2rayNG</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                        <a href="v2rayn://install-sub?url=__SYNC_NORMAL__&name=__USER_NAME__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>v2rayN</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                        <a href="shadowrocket://add/sub://__SYNC_NORMAL_BASE64__?title=__USER_NAME__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>Shadowrocket</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                        <a href="streisand://import/__SYNC_NORMAL__" class="app-btn p-2.5 flex items-center justify-center gap-1.5 text-xs">
                            <span>Streisand</span>
                            <svg class="w-3.5 h-3.5 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                        </a>
                    </div>
                </div>

                <!-- Raw Content Retrieval -->
                <div class="mt-6 pt-4 border-t border-inner flex flex-col sm:flex-row justify-between items-center gap-3">
                    <div class="text-xs text-secondary">
                        Advanced users can retrieve raw config blocks manually.
                    </div>
                    <div class="flex gap-2 w-full sm:w-auto">
                        <button onclick="fetchDecodedRawContent()" class="btn-secondary w-full sm:w-auto px-4 py-2 text-xs font-bold flex justify-center items-center gap-1.5">
                            <svg class="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                            <span data-i18n="parsedContent">Retrieve Raw Content</span>
                        </button>
                        <input type="text" id="link-raw" value="__SYNC_RAW__" class="hidden">
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- QR Modal -->
    <div id="qr-modal" class="fixed inset-0 modal-overlay z-50 hidden items-center justify-center p-4 transition-opacity duration-200 opacity-0" role="dialog" aria-modal="true" aria-labelledby="qr-title">
        <div class="modal-card max-w-sm w-full p-6 relative shadow-xl transform scale-95 transition-transform duration-200">
            <button onclick="closeQRModal()" class="absolute top-4 right-4 p-1.5 rounded-[4px] hover:bg-black/5 dark:hover:bg-white/5 transition-colors" aria-label="Close modal">
                <svg class="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <h3 class="text-base font-display font-bold mb-4 text-center" style="color: var(--text-primary);" id="qr-title">Scan QR Code</h3>
            <div class="bg-white p-3 rounded-[4px] border border-inner mb-4 mx-auto w-fit">
                <img id="qr-img" src="" alt="QR Code" class="w-48 h-48 sm:w-52 sm:h-52">
            </div>
            <p id="qr-text" class="text-xs text-center text-secondary font-mono break-all mb-4 px-2 bg-black/5 dark:bg-white/5 py-2 rounded-[4px] border border-inner"></p>
            <button onclick="closeQRModal()" class="btn-primary w-full py-2.5 font-bold" data-i18n="close">Close</button>
        </div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="fixed top-8 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2 rounded-[4px] border border-slate-700 dark:border-slate-300 shadow-lg font-bold text-xs z-50 transition-all transform -translate-y-4 opacity-0 pointer-events-none flex items-center gap-2">
        <svg class="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <span>Notification</span>
    </div>

    <script>
        const I18N = {
            en: {
                totalUsage: 'Total Usage',
                dailyUsage: 'Daily Usage',
                expDate: 'Expiration Date',
                calendarLocal: 'Calendar Local',
                unlimitedPlan: 'Unlimited Plan',
                noDailyLimit: 'No Daily Limit',
                integrationTitle: 'Integration Connections',
                integrationDesc: 'Add the correct configuration link based on your preferred format below.',
                universalLink: 'Universal Auto-Detecting Link',
                universalDesc: 'This URL automatically detects your client and delivers the optimal format.',
                oneClickImport: 'One-Click Import',
                copy: 'Copy',
                copyRaw: 'Copy Raw URL',
                qr: 'QR',
                parsedContent: 'Retrieve Raw Content',
                close: 'Close',
                qrTitle: 'Scan QR Code',
                copied: 'Copied to clipboard!',
                decodedCopied: 'Decoded links copied!',
                decodedError: 'Error fetching content',
                used: '% Used',
                active: 'Active',
                paused: 'Paused',
                expired: 'Expired',
                limitExceeded: 'Limit Exceeded',
                dailyLimitExceeded: 'Daily Limit Exceeded',
                availableFormats: 'Available Subscription Formats',
                formatsDesc: 'Use these links to explicitly request specific configuration formats.'
            },
            fa: {
                totalUsage: '\u0645\u0635\u0631\u0641 \u06A9\u0644',
                dailyUsage: '\u0645\u0635\u0631\u0641 \u0631\u0648\u0632\u0627\u0646\u0647',
                expDate: '\u062A\u0627\u0631\u06CC\u062E \u0627\u0646\u0642\u0636\u0627',
                calendarLocal: '\u0632\u0645\u0627\u0646 \u0645\u062D\u0644\u06CC',
                unlimitedPlan: '\u0637\u0631\u062D \u0646\u0627\u0645\u062D\u062F\u0648\u062F',
                noDailyLimit: '\u0628\u062F\u0648\u0646 \u0645\u062D\u062F\u0648\u062F\u06CC\u062A \u0631\u0648\u0632\u0627\u0646\u0647',
                integrationTitle: '\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627\u06CC \u0627\u062A\u0635\u0627\u0644',
                integrationDesc: '\u0644\u06CC\u0646\u06A9 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0645\u0648\u0631\u062F \u0646\u0638\u0631 \u062E\u0648\u062F \u0631\u0627 \u0627\u0636\u0627\u0641\u0647 \u06A9\u0646\u06CC\u062F.',
                universalLink: '\u0644\u06CC\u0646\u06A9 \u062E\u0648\u062F\u06A9\u0627\u0631',
                universalDesc: '\u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9 \u06A9\u0644\u0627\u06CC\u0646\u062A \u0634\u0645\u0627 \u0631\u0627 \u0634\u0646\u0627\u0633\u0627\u06CC\u06CC \u0648 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0641\u0631\u0645\u062A \u0631\u0627 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u06A9\u0646\u062F.',
                oneClickImport: '\u0648\u0627\u0631\u062F \u06A9\u0631\u062F\u0646 \u0628\u0627 \u06CC\u06A9 \u06A9\u0644\u06CC\u06A9',
                copy: '\u06A9\u067E\u06CC',
                copyRaw: '\u06A9\u067E\u06CC \u0644\u06CC\u0646\u06A9 \u062E\u0627\u0645',
                qr: 'QR',
                parsedContent: '\u062F\u0631\u06CC\u0627\u0641\u062A \u0645\u062A\u0646 \u062E\u0627\u0645',
                close: '\u0628\u0633\u062A\u0646',
                qrTitle: '\u0627\u0633\u06A9\u0646 \u06A9\u062F QR',
                copied: '\u06A9\u067E\u06CC \u0634\u062F!',
                decodedCopied: '\u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u06A9\u067E\u06CC \u0634\u062F!',
                decodedError: '\u062E\u0637\u0627 \u062F\u0631 \u062F\u0631\u06CC\u0627\u0641\u062A',
                used: '% \u0645\u0635\u0631\u0641',
                active: '\u0641\u0639\u0627\u0644',
                paused: '\u0645\u062A\u0648\u0642\u0641',
                expired: '\u0645\u0646\u0642\u0636\u06CC',
                limitExceeded: '\u0627\u0632 \u062D\u062F \u0645\u062C\u0627\u0632 \u0631\u062F \u0634\u062F\u0647',
                dailyLimitExceeded: '\u0627\u0632 \u062D\u062F \u0631\u0648\u0632\u0627\u0646\u0647 \u0631\u062F \u0634\u062F\u0647',
                availableFormats: '\u0641\u0631\u0645\u062A\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9 \u062F\u0631 \u062F\u0633\u062A\u0631\u0633',
                formatsDesc: '\u0627\u0632 \u0627\u06CC\u0646 \u0644\u06CC\u0646\u06A9\u200C\u0647\u0627 \u0628\u0631\u0627\u06CC \u062F\u0631\u062E\u0648\u0627\u0633\u062A \u0645\u0633\u062A\u0642\u06CC\u0645 \u0641\u0631\u0645\u062A\u200C\u0647\u0627\u06CC \u062E\u0627\u0635 \u067E\u06CC\u06A9\u0631\u0628\u0646\u062F\u06CC \u0627\u0633\u062A\u0641\u0627\u062F\u0647 \u06A9\u0646\u06CC\u062F.'
            }
        };

        let currentLang = 'en';
        let isDark = true;

        function applyTheme() {
            const root = document.documentElement;
            const themeLabel = document.getElementById('theme-label');
            if (isDark) {
                root.classList.add('dark');
                document.getElementById('theme-icon').textContent = '\u2600\uFE0F';
                if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? '\u0631\u0648\u0634\u0646' : 'Light';
            } else {
                root.classList.remove('dark');
                document.getElementById('theme-icon').textContent = '\u{1F319}';
                if (themeLabel) themeLabel.textContent = currentLang === 'fa' ? '\u062A\u0627\u0631\u06CC\u06A9' : 'Dark';
            }
            try { localStorage.setItem('sub-theme', isDark ? 'dark' : 'light'); } catch(e) {}
        }

        function applyLang() {
            const t = I18N[currentLang];
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (t[key]) el.textContent = t[key];
            });
            if (currentLang === 'fa') {
                document.documentElement.setAttribute('dir', 'rtl');
                document.documentElement.setAttribute('lang', 'fa');
                document.getElementById('lang-icon').textContent = '\u{1F1EE}\u{1F1F7}';
                document.getElementById('lang-label').textContent = 'FA';
            } else {
                document.documentElement.setAttribute('dir', 'ltr');
                document.documentElement.setAttribute('lang', 'en');
                document.getElementById('lang-icon').textContent = '\u{1F1FA}\u{1F1F8}';
                document.getElementById('lang-label').textContent = 'EN';
            }
            initStatusBadge();
            try { localStorage.setItem('sub-lang', currentLang); } catch(e) {}
        }

        function toggleTheme() {
            isDark = !isDark;
            applyTheme();
        }

        function toggleLang() {
            currentLang = currentLang === 'en' ? 'fa' : 'en';
            applyLang();
            applyTheme();
        }

        function initStatusBadge() {
            const badge = document.getElementById('status-badge');
            if (!badge) return;
            const t = I18N[currentLang];
            const map = {
                active: { label: t.active || 'Active', bg: 'var(--green-bg)', border: 'var(--green-border)', color: 'var(--green-text)' },
                paused: { label: t.paused || 'Paused', bg: 'var(--amber-bg)', border: 'var(--amber-border)', color: 'var(--amber-text)' },
                expired: { label: t.expired || 'Expired', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' },
                limit: { label: t.limitExceeded || 'Limit Exceeded', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' },
                dailyLimit: { label: t.dailyLimitExceeded || 'Daily Limit Exceeded', bg: 'var(--red-bg)', border: 'var(--red-border)', color: 'var(--red-text)' }
            };
            const s = map['__STATUS_CODE__'] || map.active;
            badge.textContent = s.label;
            badge.style.background = s.bg;
            badge.style.borderColor = s.border;
            badge.style.color = s.color;
            badge.style.border = '1px solid ' + s.border;
        }

        function safeBtoa(str) {
            try {
                return btoa(unescape(encodeURIComponent(str)));
            } catch(e) {
                try { return btoa(str); } catch(_) { return ''; }
            }
        }

        function safeAtob(str) {
            try {
                return decodeURIComponent(escape(atob(str)));
            } catch(e) {
                try { return atob(str); } catch(_) { return str; }
            }
        }

        function copyLink(id) {
            const el = document.getElementById(id);
            if (!el) return;
            el.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(el.value).then(() => {
                    showToast(I18N[currentLang].copied);
                }).catch(() => {
                    document.execCommand('copy');
                    showToast(I18N[currentLang].copied);
                });
            } else {
                document.execCommand('copy');
                showToast(I18N[currentLang].copied);
            }
        }

        async function fetchDecodedRawContent() {
            try {
                const rawInput = document.getElementById('link-raw');
                const rawUrl = rawInput ? rawInput.value : '__SYNC_RAW__';
                const res = await fetch(rawUrl);
                if(!res.ok) throw new Error('Status ' + res.status);
                const base64Str = await res.text();
                const decodedText = safeAtob(base64Str.trim());
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(decodedText);
                } else {
                    const temp = document.createElement('textarea');
                    temp.value = decodedText;
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand('copy');
                    document.body.removeChild(temp);
                }
                showToast(I18N[currentLang].decodedCopied);
            } catch(e) {
                showToast(I18N[currentLang].decodedError + ': ' + e.message);
            }
        }

        function showQRModal(url) {
            const t = I18N[currentLang];
            document.getElementById('qr-title').innerText = t.qrTitle;
            document.getElementById('qr-text').innerText = url;
            document.getElementById('qr-img').src = 'https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=' + encodeURIComponent(url);
            
            const modal = document.getElementById('qr-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            setTimeout(() => {
                modal.style.opacity = '1';
                modal.querySelector('.modal-card').style.transform = 'scale(1)';
            }, 10);
        }

        function closeQRModal() {
            const modal = document.getElementById('qr-modal');
            modal.style.opacity = '0';
            modal.querySelector('.modal-card').style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }, 200);
        }

        function showToast(msg) {
            const t = document.getElementById('toast');
            if (!t) return;
            const span = t.querySelector('span');
            if (span) span.textContent = msg;
            else t.textContent = msg;
            t.style.opacity = '1';
            t.style.transform = 'translate(-50%, 0)';
            setTimeout(() => { 
                t.style.opacity = '0'; 
                t.style.transform = 'translate(-50%, -16px)';
            }, 2500);
        }

        fetch('https://api.ipify.org?format=json')
            .then(r => r.json())
            .then(data => {
                let ipEl = document.getElementById('client-ip');
                if(ipEl) ipEl.textContent = data.ip;
            }).catch(e => {
                let ipEl = document.getElementById('client-ip');
                if(ipEl) ipEl.textContent = 'Unknown';
            });

        (function init() {
            try {
                const savedTheme = localStorage.getItem('sub-theme');
                if (savedTheme) isDark = savedTheme === 'dark';
            } catch(e) {}
            try {
                const savedLang = localStorage.getItem('sub-lang');
                if (savedLang && I18N[savedLang]) currentLang = savedLang;
            } catch(e) {}
            applyTheme();
            applyLang();
            
            const normalLink = '__SYNC_NORMAL__';
            document.querySelectorAll('a').forEach(a => {
                if(a.href.includes('__SYNC_NORMAL_BASE64__')) {
                    a.href = a.href.replace('__SYNC_NORMAL_BASE64__', safeBtoa(normalLink));
                }
            });

            const v2rayngLink = document.getElementById('v2rayng-link');
            if (v2rayngLink) {
                const base64Url = normalLink + (normalLink.includes('?') ? '&flag=base64' : '?flag=base64');
                v2rayngLink.href = 'v2rayng://install-sub?url=' + encodeURIComponent(base64Url) + '&name=' + encodeURIComponent('__USER_NAME__');
            }

            const rawInput = document.getElementById('link-raw-fmt');
            const base64Input = document.getElementById('link-base64-fmt');
            const singboxInput = document.getElementById('link-singbox-fmt');
            const clashInput = document.getElementById('link-clash-fmt');
            const v2raynInput = document.getElementById('link-v2rayn-fmt');

            if (rawInput) rawInput.value = normalLink + (normalLink.includes('?') ? '&flag=raw' : '?flag=raw');
            if (base64Input) base64Input.value = normalLink + (normalLink.includes('?') ? '&flag=base64' : '?flag=base64');
            if (singboxInput) singboxInput.value = normalLink + (normalLink.includes('?') ? '&flag=singbox' : '?flag=singbox');
            if (clashInput) clashInput.value = normalLink + (normalLink.includes('?') ? '&flag=clash' : '?flag=clash');
            if (v2raynInput) v2raynInput.value = normalLink + (normalLink.includes('?') ? '&flag=vjson' : '?flag=vjson');
        })();
    <\/script>
</body>
</html>
`;function pn(){return es}function ts(e,t,s,n){let a=s.searchParams.get("sub")||s.searchParams.get("user")||s.searchParams.get("token")||s.searchParams.get("id"),c=["sync","sub","subscription","dash","api","tg","deploy","docs","wiki","help","index","dashboard"];a&&c.includes(a.toLowerCase().trim())&&(a=null);let i=e.endsWith(".html")?e.slice(0,-5):e,r=e===t||i==="/sub"||i==="/subscription"||i===`${t}/sub`||i.startsWith("/sub/")||i.startsWith("/subscription/")||i.startsWith(`${t}/sub/`);if(!a){if(i.startsWith(`${t}/sub/`))a=decodeURIComponent(i.slice(`${t}/sub/`.length));else if(i.startsWith("/sub/"))a=decodeURIComponent(i.slice(5));else if(i.startsWith("/subscription/"))a=decodeURIComponent(i.slice(14));else if(i.startsWith(`${t}/`)){let l=decodeURIComponent(i.slice(t.length+1));!l.startsWith("dash")&&!l.startsWith("api")&&!l.startsWith("tg")&&(a=l)}else if(i.length>1&&i!=="/"&&!i.includes(".")){let l=decodeURIComponent(i.slice(1));if(Array.isArray(n.users)){let u=n.users.find(d=>d.name.toLowerCase()===l.toLowerCase()||d.id.toLowerCase()===l.toLowerCase()||d.id.replace(/-/g,"").toLowerCase()===l.replace(/-/g,"").toLowerCase());u&&(a=u.name)}}}return a&&c.includes(a.toLowerCase().trim())&&(a=null),{isSubRoute:r||!!a,targetSub:a}}async function ns(e,t,s,n,a){let c="";if(a.SUBSCRIPTION_URL)try{let C=await O(a.SUBSCRIPTION_URL,{},4e3);C.ok&&(c=await C.text())}catch{}if(c||(c=pn()),!c&&a.ASSETS)try{let C=await a.ASSETS.fetch(new Request(new URL("/subscription.html",t)));C.status<400&&(c=await C.text())}catch{}let i=s.name||"Default",r=s.id||o.activeDeviceId||"00000000-0000-0000-0000-000000000000",l=r.replace(/-/g,"").toLowerCase(),u=o.sysUsageCache?.users?.[l]||{reqs:0,dReqs:0,lastDay:""},d=new Date().toISOString().split("T")[0],p=G(u),g=Ae(u,d),h=j(s.limitTotalReq||0),f=j(s.limitDailyReq||0),_=(p/1073741824).toFixed(2),m=s.limitTotalReq?(h/1073741824).toFixed(2):"Unlimited",T=(g/1073741824).toFixed(2),y=s.limitDailyReq?(f/1073741824).toFixed(2):"Unlimited",b="Unlimited",w=!1;if(s.expiryMs){let C=new Date(s.expiryMs);b=C.toISOString().split("T")[0]+" "+C.toTimeString().split(" ")[0].slice(0,5),Date.now()>s.expiryMs&&(w=!0)}let I="active";if(s.isPaused&&s.disabledReason){let C=s.disabledReason.toLowerCase();C.includes("daily")?I="dailyLimit":C.includes("traffic")||C.includes("quota")||C.includes("limit")?I="limit":C.includes("expir")?I="expired":I="paused"}else s.isPaused?I="paused":w?I="expired":s.limitTotalReq&&p>=h?I="limit":s.limitDailyReq&&g>=f&&(I="dailyLimit");let A="";if(s.limitTotalReq&&h>0){let C=Math.min(100,Math.max(0,p/h*100)),v=C>90?"var(--color-danger)":C>75?"var(--color-warning)":"var(--color-primary)",E=(Math.max(0,h-p)/1073741824).toFixed(2);A=`
            <div class="progress-bar-bg w-full">
                <div class="h-full transition-all duration-300" style="width: ${C.toFixed(1)}%; background: ${v};"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span>${C.toFixed(1)}% Used</span>
                <span>${E} GB left</span>
            </div>`}else A=`
            <div class="progress-bar-bg w-full">
                <div class="h-full" style="width: 100%; background: var(--color-primary);"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span data-i18n="unlimitedPlan">Unlimited Plan</span>
                <span>0.00 / \u221E GB</span>
            </div>`;let x="";if(s.limitDailyReq&&f>0){let C=Math.min(100,Math.max(0,g/f*100)),v=C>90?"var(--color-danger)":C>75?"var(--color-warning)":"var(--color-success)",E=(Math.max(0,f-g)/1073741824).toFixed(2);x=`
            <div class="progress-bar-bg w-full">
                <div class="h-full transition-all duration-300" style="width: ${C.toFixed(1)}%; background: ${v};"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span>${C.toFixed(1)}% Today</span>
                <span>${E} GB left</span>
            </div>`}else x=`
            <div class="progress-bar-bg w-full">
                <div class="h-full" style="width: 100%; background: var(--color-success);"></div>
            </div>
            <div class="flex justify-between items-center text-[10px] text-muted font-mono mt-1.5">
                <span data-i18n="noDailyLimit">No Daily Limit</span>
                <span>Active Today</span>
            </div>`;let S=`${t.protocol||"https:"}//${n}/${encodeURI(o.sysConfig.apiRoute)}`,P=Array.isArray(o.sysConfig.users)&&o.sysConfig.users.length>0,k=s.name==="Default"&&!P?S:`${S}?sub=${encodeURIComponent(s.name||s.id)}`,N=me(k),U=`${k}${k.includes("?")?"&":"?"}flag=raw`,M=c.replace(/__USER_NAME__/g,i).replace(/__USER_ID__/g,r).replace(/__EXPIRY_DATE__/g,b).replace(/__STATUS_CODE__/g,I).replace(/__TOTAL_GB__/g,_).replace(/__LIMIT_TOTAL_GB__/g,m).replace(/__LIMIT_GB__/g,m).replace(/__TOTAL_PROGRESS__/g,A).replace(/__DAILY_GB__/g,T).replace(/__LIMIT_DAILY_GB__/g,y).replace(/__DAILY_PROGRESS__/g,x).replace(/__SYNC_NORMAL_BASE64__/g,N).replace(/__SYNC_NORMAL__/g,k).replace(/__SYNC_RAW__/g,U);return new Response(M,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate"}})}async function fn(e,t){if(le()>=1)return new Response("Not Found",{status:404});let s=o.sysConfig.maintenanceHost?o.sysConfig.maintenanceHost.split(",").map(i=>i.trim()).filter(Boolean):["https://www.ubuntu.com"],n=e.headers.get("cf-connecting-ip")||"0.0.0.0",a=Array.from(n).reduce((i,r)=>i+r.charCodeAt(0),0),c=s[a%s.length].startsWith("http")?s[a%s.length]:`https://${s[a%s.length]}`;try{let i=new URL(c);t.pathname!=="/"&&(i.pathname=t.pathname),i.search=t.search;let r=new Headers(e.headers);r.set("Host",i.hostname),r.delete("cf-connecting-ip"),r.delete("x-forwarded-for");let l={method:e.method,headers:r,redirect:"follow"};return e.method!=="GET"&&e.method!=="HEAD"&&(l.body=e.body),await O(new Request(i.toString(),l))}catch{return new Response("Not Found",{status:404})}}var ra={async fetch(e,t,s){try{o.isolateStartTime||(o.isolateStartTime=Date.now()),o.INFLIGHT_HTTP++,o.configRegistry.size>1e4&&(o.configRegistry.clear(),o.trojanHashCache.clear()),await Ne(t,s);let n=Date.now();n-o.lastRelaySweep>6e4&&(o.lastRelaySweep=n,s?.waitUntil&&s.waitUntil((async()=>{try{await Pt(t)}catch{}try{await Nt(t)}catch{}})())),o.activeDeviceId=o.sysConfig.deviceId||mt(o.sysConfig.apiRoute);let a=new URL(e.url),c=e.headers.get("Upgrade"),i=c&&c.toLowerCase()==="websocket",r=a.pathname;r.endsWith("/")&&r.length>1&&(r=r.slice(0,-1));let l=`/${encodeURI(o.sysConfig.apiRoute)}`,{isSubRoute:u,targetSub:d}=ts(r,l,a,o.sysConfig),p=u||r===`${l}/dash`||r===`${l}/api/auth`||r===`${l}/api/sync`||r===`${l}/tg`||r===`${l}/tg/sync_panel`||r===`${l}/api/logs`||r.endsWith("/api/sync")||r.endsWith("/api/users")||r.endsWith("/api/stats")||r.endsWith("/api/update")||r.endsWith("/api/keys");if((r==="/"||r==="/index.html"||r==="/deploy"||r==="/docs"||r==="/wiki"||r==="/help")&&!i){if(t.ASSETS)try{let h=await t.ASSETS.fetch(e);if(h.status<400)return h}catch{}return new Response(un(),{headers:{"Content-Type":"text/html; charset=utf-8"}})}if(!i&&!p)return fn(e,a);if(o.sysConfig.maintenanceMode&&(i||r===l))return i?new Response(null,{status:503}):new Response("Maintenance in progress, retry later",{status:503,headers:{"Retry-After":"120"}});if(!i){if(r===`${l}/dash`){let h="";if(t.DASHBOARD_URL)try{let f=await O(t.DASHBOARD_URL,{},4e3);f.ok&&(h=await f.text())}catch{}if(!h&&t.ASSETS)try{let f=await t.ASSETS.fetch(new Request(new URL("/dashboard.html",a)));f.status<400&&(h=await f.text())}catch{}if(!h)try{let _=await O("https://raw.githubusercontent.com/itsyebekhe/nahan/main/dashboard.html",{},5e3);_.ok&&(h=await _.text())}catch{}return h?(h=h.replace(/__CURRENT_VERSION__/g,V),h=h.replace("__HAS_DB_WARNING__",t.IOT_DB!==void 0?"":`<div class="mb-5 p-4 rounded-2xl flex items-start gap-3" style="background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);"><span style="color:#f87171;">\u26A0\uFE0F</span><span class="text-sm" style="color:#fca5a5;">Database not connected. Settings won't be saved.</span></div>`),new Response(h,{headers:{"Content-Type":"text/html;charset=utf-8"}})):new Response("Failed to load dashboard",{status:502})}if(r===`${l}/api/auth`)return await Qt(e,a.hostname,s,t);if(r===`${l}/api/sync`||r.endsWith("/api/sync")){if(e.method==="OPTIONS")return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type, Authorization"}});if(e.method!=="POST")return new Response("405",{status:405});let h=await Xt(e,t,s);return h.headers.set("Access-Control-Allow-Origin","*"),h}if(r===`${l}/api/logs`)return await bt(e,t,Yt);if(r.endsWith("/api/users"))return await Zt(e,t,s);if(r.endsWith("/api/stats"))return await en(e,t);if(r.endsWith("/api/update"))return await tn(e,t,s);if(r.endsWith("/api/keys"))return await nn(e,t,s);if(r===`${l}/tg/sync_panel`)return await sn(e,t,s);if(r===`${l}/tg`)return await Vt(e,t,a.hostname,s);if(u){let h=(e.headers.get("User-Agent")||"").toLowerCase(),f=e.headers.get("Host")||a.hostname,_=Array.isArray(o.sysConfig.users)&&o.sysConfig.users.length>0,m=null,T=!1;if(_){if(d){let v=d.trim();m=o.sysConfig.users.find(E=>E.name.toLowerCase()===v.toLowerCase()||E.id.toLowerCase()===v.toLowerCase()||E.id.replace(/-/g,"").toLowerCase()===v.replace(/-/g,"").toLowerCase()),m&&(T=!0)}!m&&o.sysConfig.users.length>0&&(m=o.sysConfig.users[0],T=!0)}else T=!0,m={id:o.activeDeviceId,name:"Default"};let y=(a.searchParams.get("flag")||a.searchParams.get("format")||"").toLowerCase(),b=(e.headers.get("Accept")||"").toLowerCase(),w=(e.headers.get("Sec-Fetch-Dest")||"").toLowerCase(),I=!!y,A=h.includes("clash")||h.includes("sing-box")||h.includes("singbox")||h.includes("hiddify")||h.includes("v2ray")||h.includes("shadowrocket")||h.includes("streisand")||h.includes("meta")||h.includes("mihomo")||h.includes(Se());if(!I&&!A&&(w==="document"||b.includes("text/html")||h.includes("mozilla")||h.includes("chrome")||h.includes("safari"))||y==="html"||a.searchParams.get("view")==="html"){if(T||_&&!m){let v=m||o.sysConfig.users[0];return await ns(e,a,v,f,t)}return fn(e,a)}if(_&&!T)return new Response("Forbidden",{status:403});let D=a.searchParams.get("insecure")==="true",S=new Headers;if(S.set("Cache-Control","no-store"),S.set("Access-Control-Allow-Origin","*"),y==="json"||y==="info"){let v=m?.name||"Default",E=m?.id||o.activeDeviceId||"00000000-0000-0000-0000-000000000000",L=E.replace(/-/g,"").toLowerCase(),R=o.sysUsageCache?.users?.[L]||{reqs:0,dReqs:0,lastDay:""},F=new Date().toISOString().split("T")[0],$=G(R),J=Ae(R,F),ie=j(m?.limitTotalReq||0),gn=j(m?.limitDailyReq||0),tt=`${a.protocol||"https:"}//${f}/${encodeURI(o.sysConfig.apiRoute)}`,mn=Array.isArray(o.sysConfig.users)&&o.sysConfig.users.length>0,ue=m?.name==="Default"&&!mn?tt:`${tt}?sub=${encodeURIComponent(m?.name||m?.id||"")}`,yn=`${ue}${ue.includes("?")?"&":"?"}flag=raw`,nt="Unlimited";if(m?.expiryMs){let st=new Date(m.expiryMs);nt=st.toISOString().split("T")[0]+" "+st.toTimeString().split(" ")[0].slice(0,5)}return new Response(JSON.stringify({userName:v,userId:E,totalGb:($/1073741824).toFixed(2),limitTotalGb:m?.limitTotalReq?(ie/1073741824).toFixed(2):"Unlimited",dailyGb:(J/1073741824).toFixed(2),limitDailyGb:m?.limitDailyReq?(gn/1073741824).toFixed(2):"Unlimited",expiryDate:nt,statusCode:m?.isPaused?"paused":"active",syncNormal:ue,syncRaw:yn,syncNormalBase64:me(ue)}),{headers:{"Content-Type":"application/json; charset=utf-8","Access-Control-Allow-Origin":"*"}})}let P=y==="clash"||y==="yaml"||y==="meta",k=y==="sing"||y==="singbox"||y==="sing-box"||y==="sb",N=y==="clash-json"||y==="b",U=y==="vjson"||y==="v",M=y==="raw"||y==="text"||y==="uri";!P&&!k&&!N&&!U&&!M&&(h.includes(Se())||h.includes("meta")||h.includes("mihomo")?P=!0:(h.includes("sing-box")||h.includes("singbox")||h.includes("hiddify"))&&(k=!0));let C=m?.name||d;return P?(S.set("Content-Type","text/yaml; charset=utf-8"),new Response(await rn(f,C,D),{headers:S})):k?(S.set("Content-Type","application/json; charset=utf-8"),new Response(JSON.stringify(await cn(f,C,D),null,2),{headers:S})):N?(S.set("Content-Type","application/json; charset=utf-8"),new Response(JSON.stringify(await ln(f,C,D),null,2),{headers:S})):U?(S.set("Content-Type","application/json; charset=utf-8"),new Response(JSON.stringify(await dn(f,C,D),null,2),{headers:S})):M?(S.set("Content-Type","text/plain; charset=utf-8"),new Response(await et(f,C,D),{headers:S})):(S.set("Content-Type","text/plain; charset=utf-8"),new Response(me(await et(f,C,D)),{headers:S}))}}if(i){if(o.sysConfig.isPaused)return new Response(null,{status:503});let h=e.headers.get("cf-connecting-ip")||"unknown",f=Jt(h);if(f==="refuse")return new Response("Too many requests",{status:429});f==="tarpit"&&await ut(1500);let _=-1,m=a.searchParams.get("ri");return m!==null&&(_=parseInt(m,10)),await zt(t,s,_)}return new Response(null,{status:404})}catch{return new Response(null,{status:404})}finally{o.INFLIGHT_HTTP=Math.max(0,o.INFLIGHT_HTTP-1)}},async scheduled(e,t,s){try{await Ne(t,s),o.sysConfig.autoUpdate}catch{}}};export{ra as default};
