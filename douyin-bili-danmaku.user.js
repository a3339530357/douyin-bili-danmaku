// ==UserScript==
// @name         抖音弹幕 B 站化（快进不清空 + 秒停秒播 + 显示点赞数）
// @name:en      Douyin Bilibili-Style Danmaku
// @namespace    https://github.com/a3339530357/douyin-bili-danmaku
// @version      0.5.3
// @description  用 B 站同款 CSS animation 时间轴引擎接管抖音网页版弹幕：100% 复用抖音原版弹幕样式/表情/点赞图标、悬停单条暂停点赞与精确速度，快进/快退与暂停拖进度条瞬间定格在画面中间、暂停/播放零重排、内置空格秒停秒播
// @description:en Replace Douyin Web's danmaku renderer with a Bilibili-style CSS animation timeline engine: instant mid-screen placement on seek, zero-reflow pause/play, native Douyin styling & like counts, and instant Spacebar play/pause
// @author       BioBio
// @license      MIT
// @icon         data:image/png;base64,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
// @homepageURL  https://github.com/a3339530357/douyin-bili-danmaku
// @supportURL   https://github.com/a3339530357/douyin-bili-danmaku/issues
// @downloadURL  https://raw.githubusercontent.com/a3339530357/douyin-bili-danmaku/main/douyin-bili-danmaku.user.js
// @updateURL    https://raw.githubusercontent.com/a3339530357/douyin-bili-danmaku/main/douyin-bili-danmaku.user.js
// @match        https://www.douyin.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  // ==================== 1. 注入样式（B 站同款 CSS animation + 隐藏原弹幕层） ====================
  function injectStyle() {
    if (document.getElementById('dy-bili-dm-style')) return;
    const style = document.createElement('style');
    style.id = 'dy-bili-dm-style';
    style.textContent = `
      /* 视觉隐藏抖音原生弹幕层，同时保留其 DOM 让抖音自带的分段拉取逻辑照常工作 */
      .xgplayer .danmu,
      .xgplayer ~ .danmu,
      .xgplayer xg-danmu,
      .douyin-player .danmu,
      .douyin-player ~ .danmu,
      .basePlayerContainer > .danmu,
      .slider-video > .danmu {
        visibility: hidden !important;
        opacity: 0 !important;
        pointer-events: none !important;
        contain: strict !important;
      }

      @keyframes dy-bili-roll {
        0% {
          transform: translate3d(0, 0, 0);
        }
        100% {
          transform: translate3d(var(--tx), 0, 0);
        }
      }

      .dy-bili-dm-stage {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 52px;
        overflow: hidden;
        pointer-events: none;
        user-select: none;
        contain: layout style paint;
        z-index: 5;
      }

      .dy-bili-dm-stage.is-hidden {
        display: none !important;
      }

      .dy-bili-dm-stage.is-paused .dy-bili-dm-item {
        animation-play-state: paused !important;
      }

      .dy-bili-dm-item {
        position: absolute;
        top: 0;
        left: var(--x, 100%);
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        pointer-events: auto;
        cursor: pointer;
        font-family: "PingFang SC", "PingFangSC-Regular", "Microsoft YaHei", sans-serif;
        font-weight: 400;
        color: #ffffff;
        text-shadow: var(--primary-text-shadow, 1px 0 1px #000000, 0 1px 1px #000000, 0 -1px 1px #000000, -1px 0 1px #000000);
        will-change: transform;
        animation: dy-bili-roll var(--dur, 8s) linear forwards;
      }

      /* 鼠标划到单条弹幕上：仅该条瞬间暂停（0重排）并浮出原版半透明底 */
      .dy-bili-dm-item:hover {
        animation-play-state: paused !important;
        z-index: 20;
      }

      .dy-bili-dm-item:hover [data-danmu-id] {
        background: var(--primary-hover-color, rgba(0, 0, 0, 0.7));
        border-radius: 999px;
      }

      /* 暂不开放举报按钮，仅保留原版最右侧点赞按钮 */
      .dy-bili-dm-stage .reportIcon {
        display: none !important;
      }

      .dy-bili-dm-fallback {
        display: inline-flex;
        align-items: center;
      }

      .dy-bili-dm-like {
        display: inline-flex;
        align-items: center;
        margin-left: 12px;
        gap: 2px;
        color: #ffffff;
        font-weight: 400;
      }

      .dy-bili-dm-like svg {
        width: 1em;
        height: 1em;
        flex-shrink: 0;
      }

      .dy-bili-dm-item.is-self {
        border: 1px solid rgba(255, 255, 255, 0.85);
        border-radius: 999px;
        padding: 1px 10px;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  if (document.head) {
    injectStyle();
  } else {
    document.addEventListener('DOMContentLoaded', injectStyle, { once: true });
  }

  // ==================== 2. 弹幕缓存池（按 itemId 持久化，拖进度条不清空） ====================
  // Map<itemId, { byId: Map<string, BulletData>, list: BulletData[], dirty: boolean }>
  const danmakuStore = new Map();
  const MAX_CACHED_VIDEOS = 40;
  let lastFetchedItemId = null;

  function getBucket(itemId) {
    if (!itemId) return null;
    const key = String(itemId);
    let bucket = danmakuStore.get(key);
    if (!bucket) {
      if (danmakuStore.size >= MAX_CACHED_VIDEOS) {
        const oldestKey = danmakuStore.keys().next().value;
        if (oldestKey) danmakuStore.delete(oldestKey);
      }
      bucket = { byId: new Map(), list: [], dirty: false };
      danmakuStore.set(key, bucket);
    }
    return bucket;
  }

  function ingestDanmakuList(itemId, rawList) {
    if (!itemId || !Array.isArray(rawList) || rawList.length === 0) return;
    const bucket = getBucket(itemId);
    let added = 0;

    for (const raw of rawList) {
      if (!raw || !raw.text) continue;
      const id = String(raw.danmaku_id || raw.danmakuId || `${raw.offset_time}_${raw.text}`);
      const offsetMs = Number(raw.offset_time ?? raw.offsetTime ?? 0);
      if (!Number.isFinite(offsetMs) || offsetMs < 0) continue;

      const diggCount = Number(raw.digg_count ?? raw.diggCount ?? 0) || 0;
      const score = Number(raw.score ?? 0) || 0;
      const showDigg = Boolean(raw.show_digg ?? raw.showDigg ?? false);

      const prev = bucket.byId.get(id);
      if (!prev) {
        bucket.byId.set(id, {
          id,
          text: String(raw.text),
          time: offsetMs / 1000,
          offsetMs,
          userId: raw.user_id ?? raw.userId ?? '',
          diggCount,
          showDigg: Boolean(showDigg),
          isAnchor: Boolean(raw.isAnchor),
          isLike: Boolean(raw.isLike || raw.digg_type === 1 || raw.diggType === 1),
          score,
          isSelf: Boolean(raw._isSelf),
        });
        added++;
      } else if (diggCount > prev.diggCount) {
        prev.diggCount = diggCount;
        prev.showDigg = Boolean(showDigg);
      }
    }

    if (added > 0) {
      bucket.dirty = true;
      lastFetchedItemId = String(itemId);
      engine.onNewData(String(itemId));
    }
  }

  function getSortedBullets(itemId) {
    const bucket = danmakuStore.get(String(itemId));
    if (!bucket) return [];
    if (bucket.dirty) {
      bucket.list = Array.from(bucket.byId.values()).sort((a, b) => a.time - b.time);
      bucket.dirty = false;
    }
    return bucket.list;
  }

  function extractItemIdFromUrl(url) {
    try {
      const u = new URL(url, location.origin);
      return u.searchParams.get('item_id') || u.searchParams.get('group_id') || null;
    } catch {
      return null;
    }
  }

  function handleDanmakuResponseText(url, text) {
    if (!text || text[0] !== '{') return;
    try {
      const json = JSON.parse(text);
      const list = json && (json.danmaku_list || json.data?.danmaku_list);
      if (!Array.isArray(list) || list.length === 0) return;
      const itemId = extractItemIdFromUrl(url) || (list[0] && (list[0].item_id || list[0].itemId));
      if (itemId) {
        ingestDanmakuList(itemId, list);
      }
    } catch {}
  }

  function isDanmakuGetUrl(url) {
    return typeof url === 'string' && /\/aweme\/v\d+\/web\/danmaku\/(get_v2|list)\b/.test(url);
  }

  function isDanmakuPostUrl(url) {
    return typeof url === 'string' && /\/aweme\/v\d+\/web\/danmaku\/(create|post|send)\b/.test(url);
  }

  // 拦截 XMLHttpRequest（抖音 axios 走 XHR）
  const origXhrOpen = XMLHttpRequest.prototype.open;
  const origXhrSend = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    this.__dyDmUrl = typeof url === 'string' ? url : String(url || '');
    return origXhrOpen.call(this, method, url, ...rest);
  };

  XMLHttpRequest.prototype.send = function (body) {
    const url = this.__dyDmUrl;
    if (url && isDanmakuGetUrl(url)) {
      this.addEventListener('load', function () {
        if (this.status === 200 && typeof this.responseText === 'string') {
          handleDanmakuResponseText(url, this.responseText);
        }
      });
    } else if (url && isDanmakuPostUrl(url)) {
      this.addEventListener('load', function () {
        try {
          if (this.status !== 200) return;
          const params = new URLSearchParams(typeof body === 'string' ? body : '');
          const text = params.get('text');
          const itemId = params.get('item_id') || extractItemIdFromUrl(url);
          const offsetTime = Number(params.get('offset_time') || 0);
          if (text && itemId) {
            ingestDanmakuList(itemId, [{
              danmaku_id: `self_${Date.now()}`,
              item_id: itemId,
              text,
              offset_time: offsetTime,
              digg_count: 0,
              show_digg: false,
              score: 999999,
              _isSelf: true,
            }]);
          }
        } catch {}
      });
    }
    return origXhrSend.call(this, body);
  };

  // 拦截 fetch（兜底）
  const origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      const promise = origFetch.apply(this, arguments);
      if (url && isDanmakuGetUrl(url)) {
        promise.then((res) => {
          if (res && res.ok) {
            res.clone().text().then((txt) => handleDanmakuResponseText(url, txt)).catch(() => {});
          }
        }).catch(() => {});
      }
      return promise;
    };
  }

  // ==================== 3. 读取抖音自带弹幕配置（透明度 / 字号 / 速度 / 区域 / 开关） ====================
  function readDanmakuConfig() {
    let cfg = { opacity: 80, area: 3, fontSize: 1, speed: 1 };
    try {
      const raw = localStorage.getItem('danmakuConfig');
      if (raw) cfg = Object.assign(cfg, JSON.parse(raw));
    } catch {}

    const opacity = Math.max(0.15, Math.min(1, Number(cfg.opacity ?? 80) / 100));
    // 抖音 danmakuConfig.area 实测枚举：0=全屏(1.0), 1=3/4屏(0.75), 2=半屏(0.5), 3=1/4屏(0.25)
    const areaMap = { 0: 1.0, 1: 0.75, 2: 0.5, 3: 0.25 };
    const areaRatio = areaMap[cfg.area] ?? 0.25;
    const fontMap = { 0: 20, 1: 25, 2: 30 };
    const fontSize = fontMap[cfg.fontSize] ?? 25;
    // 兜底速度（px/s）：按实测 2560px / 14.4s ≈ 178 px/s 校准
    const pxPerSecMap = { 0: 135, 1: 178, 2: 235 };
    const fallbackPxPerSec = pxPerSecMap[cfg.speed] ?? 178;

    return { opacity, areaRatio, fontSize, fallbackPxPerSec };
  }

  // 直接读取抖音原版弹幕引擎当前的真实区域、行高、轨道数与字号
  function getNativeDanmakuLayout(xgEl, stageH, cfg, fallbackFontSize) {
    const dm = findPlayerDanmaku(xgEl);
    const areaCfg = dm && dm.config && dm.config.area;
    const ch = dm && dm.main && dm.main.channel;

    const areaStart = Number.isFinite(areaCfg?.start) ? Math.max(0, Math.min(0.9, areaCfg.start)) : 0;
    const areaEnd = Number.isFinite(areaCfg?.end) ? Math.max(areaStart + 0.1, Math.min(1, areaCfg.end)) : cfg.areaRatio;

    const nativeFs = dm && parseFloat(dm.fontSizeItem || dm.fontSize);
    const fontSize = Number.isFinite(nativeFs) && nativeFs > 10 ? nativeFs : fallbackFontSize;

    const nativeChannelSize = Number(ch?.channelHeight || dm?.config?.channelSize);
    const laneHeight = Number.isFinite(nativeChannelSize) && nativeChannelSize >= 20
      ? nativeChannelSize
      : Math.round(fontSize * 1.35);

    const topOffset = Math.round(stageH * areaStart) + 8;
    const usableH = Math.max(laneHeight, Math.floor(stageH * (areaEnd - areaStart)));
    const nativeCount = Number(ch?.channelCount);
    const maxLanes = Number.isFinite(nativeCount) && nativeCount >= 1
      ? nativeCount
      : Math.max(1, Math.floor(usableH / laneHeight));

    return { fontSize, laneHeight, topOffset, maxLanes, areaStart, areaEnd };
  }

  // 直接读取抖音原版弹幕引擎当前的真实 duration（毫秒）与 playRate
  function getNativeDanmakuTiming(xgEl, stageW, fallbackPxPerSec) {
    const dm = findPlayerDanmaku(xgEl);
    const main = dm && dm.main;
    let durMs = main && Number(main.forceDuration);
    if (!Number.isFinite(durMs) || durMs <= 0) {
      const sample = (main && main.queue && main.queue[0]) || (main && main.data && main.data[0]);
      durMs = sample && Number(sample.duration);
    }
    const baseDuration =
      Number.isFinite(durMs) && durMs >= 3000 && durMs <= 40000
        ? durMs / 1000
        : Math.max(6, stageW / fallbackPxPerSec);
    const dmPlayRate = main && Number(main.playRate) > 0 ? Number(main.playRate) : 1;
    return { baseDuration, dmPlayRate };
  }

  function isDanmakuEnabled(xgEl, video) {
    // 1. 优先看抖音控制栏的弹幕输入框：用户关闭弹幕开关时输入框会被隐藏/卸载
    if (xgEl) {
      const inputBox = xgEl.querySelector('.danmakuInputContainer');
      if (inputBox) {
        const cs = getComputedStyle(inputBox);
        if (cs.display === 'none' || cs.visibility === 'hidden') return false;
        // 输入框可见说明弹幕开关处于打开状态（即使暂停拖进度条导致原生 dm._status==='closed' 也不能隐藏）
        return true;
      }
      const player = findPlayerInstance(xgEl);
      // 暂停拖进度条时抖音会设 player.needStart = true 并 stop()，此时弹幕开关仍是开的
      if (player && player.needStart) return true;
      const dm = player && (player.danmaku || player.danmu);
      if (dm && dm.main && dm.main._status === 'closed' && !(video && video.paused)) {
        return false;
      }
    }
    return true;
  }

  function getPlayerEl(video) {
    return (video && video.closest('.xgplayer, .douyin-player')) || null;
  }

  function findMountParent(video, playerEl) {
    if (!video) return null;
    // 1. 搜索页卡片的 .douyin-player 自身就是相对定位容器（原生 .danmu 也在其内部）
    if (playerEl && playerEl.classList.contains('douyin-player')) {
      return playerEl;
    }
    // 2. 仅当 playerEl.parentElement 本身就已经是定位容器（position !== 'static'）且有实际高度时才挂在其上；
    //    绝不能给 /video/<id> 详情页里原本 position: static 的空包装 <div> 强加 position: relative，
    //    否则会导致内部 position: absolute; height: 100% 的 .xgplayer 高度瞬间塌陷为 0（黑屏）！
    if (playerEl && playerEl.parentElement) {
      const parent = playerEl.parentElement;
      if (getComputedStyle(parent).position !== 'static' && parent.getBoundingClientRect().height >= 100) {
        return parent;
      }
    }
    // 3. 其余场景（如 /video/<id> 详情页）：直接挂在已定位的 .xgplayer 自身（原生 .danmu 也在其内部）
    if (playerEl && getComputedStyle(playerEl).position !== 'static') {
      return playerEl;
    }
    // 4. 兜底向上找最近的已定位且有实际高度的祖先，绝不强行篡改抖音节点 position
    let cur = (playerEl && playerEl.parentElement) || video.parentElement;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (getComputedStyle(cur).position !== 'static' && cur.getBoundingClientRect().height >= 100) {
        return cur;
      }
      cur = cur.parentElement;
    }
    return playerEl || video.parentElement;
  }

  function findPlayerInstance(playerEl) {
    if (!playerEl) return null;
    // .douyin-player 的播放器实例挂在自身 fiber 上；.xgplayer 的挂在 parentElement 的 fiber 上
    const hosts = [playerEl, playerEl.parentElement].filter(Boolean);
    for (const host of hosts) {
      const fk = Object.keys(host).find((k) => k.startsWith('__reactFiber'));
      if (!fk) continue;
      let f = host[fk];
      for (let i = 0; f && i < 16; i++, f = f.return) {
        let st = f.memoizedState;
        for (let h = 0; st && h < 30; h++, st = st.next) {
          const val = st.memoizedState;
          const cand = val && typeof val === 'object' && 'current' in val ? val.current : val;
          if (cand && typeof cand === 'object' && 'plugins' in cand && 'config' in cand) {
            return cand;
          }
        }
      }
    }
    return null;
  }

  function findPlayerDanmaku(xgEl) {
    const player = findPlayerInstance(xgEl);
    return (player && (player.danmaku || player.danmu)) || null;
  }

  // 精准静音抖音原生弹幕渲染循环（拔掉建隐形 DOM 的画笔与 250ms 定时器，使原生层保持 0 节点/0 冗余开销），
  // 同时完整保留原生分段拉取（main.data）、bulletCreateEl 样式钩子、配置同步与点赞 onClick 通道
  function muteNativeDanmakuRenderer(playerEl) {
    const dm = findPlayerDanmaku(playerEl);
    const main = dm && dm.main;
    if (!main) return;

    if (!main.__dyBiliMuted) {
      main.__dyBiliMuted = true;
      try {
        if (typeof main._cancelTick === 'function') main._cancelTick();
      } catch {}
      const noop = () => {};
      main._startTick = noop;
      main._startTickV0 = noop;
      main._startTickV1 = noop;
      main.readData = noop;
      main.readDataV1 = noop;
      main.dataHandle = noop;
    }

    // 清理挂载前原生引擎可能已插入的隐形弹幕节点，使隐藏 .danmu 层彻底归零
    if (Array.isArray(main.queue) && main.queue.length > 0) {
      const oldQueue = main.queue.slice();
      main.queue.length = 0;
      for (const b of oldQueue) {
        try {
          if (b && typeof b.remove === 'function') b.remove(false);
          else if (b && b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el);
        } catch {}
      }
    }
    const channels = main.channel && main.channel.channels;
    if (Array.isArray(channels)) {
      for (const ch of channels) {
        if (ch && ch.queue) {
          if (Array.isArray(ch.queue.scroll)) ch.queue.scroll.length = 0;
          if (Array.isArray(ch.queue.top)) ch.queue.top.length = 0;
          if (Array.isArray(ch.queue.bottom)) ch.queue.bottom.length = 0;
        }
      }
    }
  }

  // 直接从抖音播放器内存里的 danmaku.main.data / queue 同步弹幕，作为 XHR 拦截的 100% 兜底
  function slurpFromPlayerDanmaku(xgEl, itemId) {
    if (!xgEl || !itemId) return;
    const dm = findPlayerDanmaku(xgEl);
    if (!dm || !dm.main) return;
    const rawItems = [];
    if (Array.isArray(dm.main.data)) {
      for (const d of dm.main.data) {
        if (!d || !d.text) continue;
        const extra = d._ || {};
        rawItems.push({
          danmaku_id: d.id,
          item_id: itemId,
          user_id: d.user_id ?? '',
          text: d.text,
          offset_time: d.start ?? extra.offsetTime ?? 0,
          digg_count: extra.diggCount ?? d.diggCount ?? 0,
          show_digg: extra.showDigg ?? d.showDigg ?? false,
          isAnchor: Boolean(extra.isAnchor),
          isLike: Boolean(extra.isLike),
          score: d.score ?? 0,
        });
      }
    }
    if (Array.isArray(dm.main.queue)) {
      for (const b of dm.main.queue) {
        const opt = b && b.options;
        if (!opt || !opt.text) continue;
        const extra = opt._ || {};
        rawItems.push({
          danmaku_id: opt.id || b.id,
          item_id: itemId,
          user_id: opt.user_id ?? '',
          text: opt.text,
          offset_time: opt.start ?? b.start ?? extra.offsetTime ?? 0,
          digg_count: extra.diggCount ?? 0,
          show_digg: extra.showDigg ?? false,
          isAnchor: Boolean(extra.isAnchor),
          isLike: Boolean(extra.isLike),
          score: opt.score ?? 0,
        });
      }
    }
    if (rawItems.length > 0) {
      ingestDanmakuList(itemId, rawItems);
    }
  }

  function getAwemeIdForVideo(video) {
    if (!video) return null;
    // 1. DOM ancestor class video_<id>
    let cur = video;
    for (let i = 0; cur && i < 12; i++, cur = cur.parentElement) {
      const cls = typeof cur.className === 'string' ? cur.className : '';
      const m = cls.match(/\bvideo_(\d{15,22})\b/);
      if (m) return m[1];
    }
    // 2. React player config
    const xg = getPlayerEl(video);
    const player = findPlayerInstance(xg);
    const cfgId = player?.config?.awemeInfo?.awemeId || player?.config?.awemeInfo?.aweme_id || player?.config?.vid;
    if (cfgId && /^\d{15,22}$/.test(String(cfgId))) return String(cfgId);
    // 3. URL modal_id or /video/<id>
    try {
      const u = new URL(location.href);
      const modalId = u.searchParams.get('modal_id');
      if (modalId && /^\d{15,22}$/.test(modalId)) return modalId;
      const pm = u.pathname.match(/\/video\/(\d{15,22})/);
      if (pm) return pm[1];
    } catch {}
    return lastFetchedItemId;
  }

  function formatDiggCount(n) {
    if (n >= 10000) return `${(n / 10000).toFixed(1).replace(/\.0$/, '')}万`;
    return String(n);
  }

  // ==================== 4. B 站同款 CSS animation 时间轴弹幕引擎 ====================
  class BiliDanmakuEngine {
    constructor() {
      this.video = null;
      this.xgEl = null;
      this.stage = null;
      this.itemId = null;
      this.lanes = []; // Array<Array<{ startSec, totalDur, width, stageW, el }>>
      this.renderedIds = new Set();
      this.handledIds = new Set(); // 已判定过的弹幕（含满轨跳过的），防止之后在屏幕中间凭空蹦出来
      this.lastEmitTime = null;
      this.lastSeekAt = 0;
      this.lastRebuildTime = null;
      this.lastRebuildAt = 0;
      this.resizeObserver = null;
      this.tickTimer = null;
      this.boundHandlers = null;
    }

    attach(video) {
      if (!video) return;
      const xgEl = getPlayerEl(video);
      const mountParent = findMountParent(video, xgEl);
      if (!mountParent) return;

      // xgplayer 开启 reuse:true 时会复用同一个 <video> 搬进新容器，必须检查 stage 是否仍挂载在当前容器里！
      if (
        this.video === video &&
        this.stage &&
        document.contains(this.stage) &&
        this.stage.parentElement === mountParent
      ) {
        this.xgEl = xgEl;
        const nextId = getAwemeIdForVideo(video);
        if (nextId && nextId !== this.itemId) {
          this.itemId = nextId;
          slurpFromPlayerDanmaku(xgEl, this.itemId);
          muteNativeDanmakuRenderer(xgEl);
          this.rebuildAt(video.currentTime);
        } else if (this.itemId) {
          slurpFromPlayerDanmaku(xgEl, this.itemId);
          muteNativeDanmakuRenderer(xgEl);
        }
        this.syncVisibility();
        return;
      }

      this.detach();

      this.video = video;
      this.xgEl = xgEl;
      this.itemId = getAwemeIdForVideo(video);
      slurpFromPlayerDanmaku(xgEl, this.itemId);
      muteNativeDanmakuRenderer(xgEl);

      const stage = document.createElement('div');
      stage.className = 'dy-bili-dm-stage';
      if (video.paused) stage.classList.add('is-paused');
      // 事件委托：点击弹幕文字或右侧点赞按钮时，直接调用抖音原版点赞逻辑并同步本地缓存
      stage.addEventListener('click', (e) => this.handleStageClick(e));
      stage.addEventListener('dblclick', (e) => {
        if (e.target && e.target.closest && e.target.closest('[data-danmu-id]')) {
          e.stopPropagation();
        }
      });
      mountParent.appendChild(stage);
      this.stage = stage;

      // 绑定原生 video 事件
      const onPlay = () => {
        if (!this.stage) return;
        this.stage.classList.remove('is-paused');
        this.syncVisibility();
        this.startTick();
        // 如果暂停期间刚到达了新数据，立刻补齐
        this.emitWindow(this.video.currentTime);
      };

      const onPause = () => {
        this.pauseStage();
      };

      const onSeek = () => {
        if (!this.video) return;
        const ct = this.video.currentTime;
        this.lastSeekAt = Date.now();
        if (this.itemId) slurpFromPlayerDanmaku(this.xgEl, this.itemId);
        this.syncVisibility();
        // seeking 与 seeked 往往在同一时间点连续触发两次，若已排好则跳过第二次重复清屏重画
        if (
          this.stage &&
          this.stage.children.length > 0 &&
          Number.isFinite(this.lastRebuildTime) &&
          Math.abs(ct - this.lastRebuildTime) < 0.08 &&
          Date.now() - this.lastRebuildAt < 450
        ) {
          this.stage.classList.toggle('is-paused', this.video.paused);
          return;
        }
        this.rebuildAt(ct);
      };

      let lastPlaybackRate = video.playbackRate || 1;
      const onRateChange = () => {
        if (!this.video) return;
        const nextRate = this.video.playbackRate || 1;
        if (Math.abs(nextRate - lastPlaybackRate) < 0.001) return;
        lastPlaybackRate = nextRate;
        this.rebuildAt(this.video.currentTime);
      };

      const onTimeUpdate = () => {
        if (!this.video || this.video.paused) return;
        this.emitWindow(this.video.currentTime);
      };

      this.boundHandlers = { onPlay, onPause, onSeek, onRateChange, onTimeUpdate };
      video.addEventListener('play', onPlay);
      video.addEventListener('playing', onPlay);
      video.addEventListener('pause', onPause);
      video.addEventListener('waiting', onPause);
      video.addEventListener('seeking', onSeek);
      video.addEventListener('seeked', onSeek);
      video.addEventListener('ratechange', onRateChange);
      video.addEventListener('timeupdate', onTimeUpdate);

      // 监听尺寸变化（仅在宽高真实变动 >4px 时才重排，避免切标签/挂载初触发导致暂停后弹幕跳动）
      if (typeof ResizeObserver !== 'undefined') {
        let resizeDebounce = null;
        let lastStageW = stage.clientWidth;
        let lastStageH = stage.clientHeight;
        this.resizeObserver = new ResizeObserver(() => {
          clearTimeout(resizeDebounce);
          resizeDebounce = setTimeout(() => {
            if (!this.video || !this.stage) return;
            const curW = this.stage.clientWidth;
            const curH = this.stage.clientHeight;
            if (curW < 100 || curH < 60) return;
            if (Math.abs(curW - lastStageW) <= 4 && Math.abs(curH - lastStageH) <= 4) return;
            lastStageW = curW;
            lastStageH = curH;
            this.rebuildAt(this.video.currentTime);
          }, 120);
        });
        this.resizeObserver.observe(stage);
      }

      this.syncVisibility();
      this.rebuildAt(video.currentTime);
      if (!video.paused) this.startTick();
    }

    detach() {
      this.stopTick();
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
        this.resizeObserver = null;
      }
      if (this.video && this.boundHandlers) {
        const h = this.boundHandlers;
        this.video.removeEventListener('play', h.onPlay);
        this.video.removeEventListener('playing', h.onPlay);
        this.video.removeEventListener('pause', h.onPause);
        this.video.removeEventListener('waiting', h.onPause);
        this.video.removeEventListener('seeking', h.onSeek);
        this.video.removeEventListener('seeked', h.onSeek);
        this.video.removeEventListener('ratechange', h.onRateChange);
        this.video.removeEventListener('timeupdate', h.onTimeUpdate);
      }
      if (this.stage && this.stage.parentNode) {
        this.stage.parentNode.removeChild(this.stage);
      }
      this.video = null;
      this.xgEl = null;
      this.stage = null;
      this.itemId = null;
      this.lanes = [];
      this.renderedIds.clear();
      this.handledIds.clear();
      this.lastEmitTime = null;
      this.lastRebuildTime = null;
      this.lastRebuildAt = 0;
      this.boundHandlers = null;
    }

    startTick() {
      if (this.tickTimer) return;
      this.tickTimer = setInterval(() => {
        if (!this.video || this.video.paused) {
          this.stopTick();
          return;
        }
        this.syncVisibility();
        this.emitWindow(this.video.currentTime);
      }, 150);
    }

    stopTick() {
      if (this.tickTimer) {
        clearInterval(this.tickTimer);
        this.tickTimer = null;
      }
    }

    /**
     * 零回弹定格弹幕：
     * Chrome 暂停 CSS 动画时会把进度锁在旧的 BeginMainFrame 时间戳，若抖音暂停回调占住主线程 50~150ms，
     * 期间 GPU 合成线程已继续往前推了十几到几十像素，提交 paused 后就会出现肉眼“往回退一小点”的回弹。
     * 这里在加 is-paused 前记录每条运行中动画的 startTime，并在提交前同步对齐到真实时钟 performance.now()，彻底消除回弹。
     */
    pauseStage() {
      if (!this.stage) return;
      this.stopTick();
      if (this.stage.classList.contains('is-paused')) return;

      const running = [];
      if (typeof this.stage.getAnimations === 'function') {
        const anims = this.stage.getAnimations({ subtree: true });
        for (const anim of anims) {
          if (anim.playState !== 'running' || typeof anim.startTime !== 'number') continue;
          const dur =
            anim.effect && typeof anim.effect.getComputedTiming === 'function'
              ? Number(anim.effect.getComputedTiming().duration)
              : Infinity;
          running.push({
            anim,
            startTime: anim.startTime,
            rate: anim.playbackRate || 1,
            dur: Number.isFinite(dur) && dur > 1 ? dur : Infinity,
          });
        }
      }

      this.stage.classList.add('is-paused');

      const syncToWallClock = () => {
        if (!this.stage || !this.stage.classList.contains('is-paused')) return;
        const now = performance.now();
        for (const entry of running) {
          const { anim, startTime, rate, dur } = entry;
          if (anim.playState !== 'paused' || typeof anim.currentTime !== 'number') continue;
          const realCT = (now - startTime) * rate;
          const advance = realCT - anim.currentTime;
          if (advance > 4 && advance < 350) {
            try {
              anim.currentTime = Math.min(dur - 1, realCT);
            } catch {}
          }
        }
      };

      syncToWallClock();
      requestAnimationFrame(syncToWallClock);
    }

    syncVisibility() {
      if (!this.stage) return;
      const enabled = isDanmakuEnabled(this.xgEl, this.video);
      this.stage.classList.toggle('is-hidden', !enabled);
      this.syncNativeStyle();
    }

    findNativeDanmuEl() {
      const baseContainer =
        (this.xgEl && this.xgEl.closest('.basePlayerContainer, .slider-video')) ||
        (this.stage && this.stage.closest && this.stage.closest('.basePlayerContainer, .slider-video'));
      const roots = [this.stage && this.stage.parentElement, this.xgEl, baseContainer].filter(Boolean);
      let fallback = null;
      for (const root of roots) {
        const list = root.querySelectorAll('.danmu');
        for (const el of list) {
          if (!fallback) fallback = el;
          const styleAttr = el.getAttribute('style') || '';
          const reactPropsKey = Object.keys(el).find((k) => k.startsWith('__reactProps'));
          const hasOnClick = Boolean(
            reactPropsKey && el[reactPropsKey] && typeof el[reactPropsKey].onClick === 'function'
          );
          if (hasOnClick || styleAttr.includes('--primary-')) {
            return el;
          }
        }
      }
      return fallback;
    }

    handleStageClick(e) {
      const target = e.target;
      if (!target || !target.closest) return;
      const bulletBox = target.closest('[data-danmu-id]');
      if (!bulletBox) return;

      // 阻止冒泡到视频画面（防止点弹幕赞时误触发视频暂停/播放）
      e.stopPropagation();
      e.preventDefault();

      // 仅响应点赞按钮或弹幕正文点击（与抖音原版一致；举报按钮已隐藏）
      const hitLike = Boolean(target.closest('.likeIcon') || target.closest('.danMuText'));
      if (!hitLike) return;

      const danmuId = bulletBox.getAttribute('data-danmu-id');
      const prevIsLike = bulletBox.getAttribute('data-is-like') === 'true';

      // 调用抖音原生 .danmu 容器的 React onClick，走原版带签名的 /aweme/v1/web/danmaku/digg/ 接口
      const nativeDm = this.findNativeDanmuEl();
      const reactPropsKey = nativeDm && Object.keys(nativeDm).find((k) => k.startsWith('__reactProps'));
      const nativeOnClick = reactPropsKey && nativeDm[reactPropsKey] && nativeDm[reactPropsKey].onClick;
      if (typeof nativeOnClick !== 'function') return;

      try {
        nativeOnClick({ currentTarget: this.stage, target });
      } catch {
        return;
      }

      // 原版 onClick 会同步更新 data-is-like 和 data-digg-count（有 500ms 节流，若未变化则说明节流中或未登录弹窗）
      const nextIsLike = bulletBox.getAttribute('data-is-like') === 'true';
      if (nextIsLike === prevIsLike) return;

      const nextDigg = Math.max(0, parseInt(bulletBox.getAttribute('data-digg-count') || '0', 10) || 0);
      const formatted = nextDigg > 0 ? formatDiggCount(nextDigg) : '';

      // 同步刷新弹幕内点赞数字文本（悬停栏 + 常驻高赞角标）
      const likeCountSpan = bulletBox.querySelector('.likeIcon span');
      if (likeCountSpan) likeCountSpan.textContent = formatted || '点赞';
      const badgeCountSpan = bulletBox.querySelector('.p6MyT64a span');
      if (badgeCountSpan) badgeCountSpan.textContent = formatted;

      // 同步回写本地缓存池，快进快退后仍保留已赞状态与最新赞数
      if (this.itemId && danmuId) {
        const bucket = danmakuStore.get(String(this.itemId));
        const cached = bucket && bucket.byId.get(String(danmuId));
        if (cached) {
          cached.isLike = nextIsLike;
          cached.diggCount = nextDigg;
          if (nextIsLike) cached.showDigg = true;
        }
      }
    }

    // 把抖音原生 .danmu 上的所有 CSS 变量、字体和透明度同步到我们的舞台，实现 100% 原版视觉
    syncNativeStyle() {
      if (!this.stage) return;
      const nativeDm = this.findNativeDanmuEl();
      if (!nativeDm) return;

      const styleAttr = nativeDm.getAttribute('style') || '';
      // 复制所有 --primary-* 自定义属性
      const varMatches = styleAttr.matchAll(/(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+)/g);
      for (const m of varMatches) {
        this.stage.style.setProperty(m[1], m[2].trim());
      }
      // 同步字体与透明度（不复制 visibility / opacity:0 的隐藏样式）
      const inlineOpacity = nativeDm.style.opacity;
      if (inlineOpacity && Number(inlineOpacity) > 0) {
        this.stage.style.opacity = inlineOpacity;
      } else {
        this.stage.style.opacity = String(readDanmakuConfig().opacity);
      }
      const ff = getComputedStyle(nativeDm).fontFamily;
      if (ff) this.stage.style.fontFamily = ff;
    }

    buildBulletInner(item, baseDur, nativeFontSizePx) {
      // 优先直接调用抖音原版 bulletCreateEl 钩子，100% 还原原版字体、表情、高赞图标与样式！
      const dm = findPlayerDanmaku(this.xgEl);
      const hook = dm && dm.globalHooks && dm.globalHooks.bulletCreateEl;
      if (typeof hook === 'function') {
        try {
          const res = hook({
            id: item.id,
            danmakuId: item.id,
            text: item.text,
            start: item.offsetMs ?? Math.round(item.time * 1000),
            duration: Math.round(baseDur * 1000),
            user_id: item.userId || '',
            score: item.score || 0,
            _: {
              offsetTime: item.offsetMs ?? Math.round(item.time * 1000),
              diggCount: item.diggCount || 0,
              showDigg: Boolean(item.showDigg),
              isAnchor: Boolean(item.isAnchor),
              isLike: Boolean(item.isLike),
            },
          });
          const inner = res instanceof HTMLElement ? res : res && res.el;
          if (inner) {
            // 同步抖音原生弹幕外层字号/行高
            inner.style.fontSize = `${nativeFontSizePx}px`;
            inner.style.height = `${nativeFontSizePx}px`;
            inner.style.lineHeight = `${nativeFontSizePx}px`;
            inner.style.color = '#ffffff';
            return inner;
          }
        } catch {}
      }

      // 兜底：与抖音原版一致的字体 + 阴影 + 抖音内置点赞 SVG
      const wrap = document.createElement('div');
      wrap.className = 'dy-bili-dm-fallback';
      wrap.style.fontSize = `${nativeFontSizePx}px`;
      wrap.style.lineHeight = `${nativeFontSizePx}px`;

      const textSpan = document.createElement('span');
      textSpan.textContent = item.text;
      wrap.appendChild(textSpan);

      if (item.showDigg && item.diggCount > 0) {
        const likeSpan = document.createElement('span');
        likeSpan.className = 'dy-bili-dm-like';
        likeSpan.innerHTML = `<svg viewBox="0 0 24 24"><use href="#svg-high-digg-like"></use></svg><span>${formatDiggCount(item.diggCount)}</span>`;
        wrap.appendChild(likeSpan);
      }
      return wrap;
    }

    onNewData(itemId) {
      if (!this.video || !this.stage) return;
      if (!this.itemId) this.itemId = getAwemeIdForVideo(this.video);
      if (String(this.itemId) !== String(itemId)) return;
      // 仅在暂停状态，或刚跳转到一个未缓存空白分段（舞台为空且 1.5s 内刚 seek）时才铺满当前画面；
      // 正常播放期间拉到新分段时只允许从屏幕最右侧滑入，绝不在画面中间凭空蹦出旧弹幕
      const allowBackfill =
        this.video.paused ||
        (this.stage.children.length === 0 && Date.now() - this.lastSeekAt < 1500);
      this.emitWindow(this.video.currentTime, { backfill: allowBackfill });
    }

    clearStage() {
      if (this.stage) this.stage.textContent = '';
      this.lanes = [];
      this.renderedIds.clear();
      this.handledIds.clear();
      this.lastEmitTime = null;
    }

    rebuildAt(ct) {
      if (!this.stage || !this.video) return;
      this.clearStage();
      this.lastRebuildTime = ct;
      this.lastRebuildAt = Date.now();
      this.lastEmitTime = ct;
      this.stage.classList.toggle('is-paused', this.video.paused);
      this.emitWindow(ct, { backfill: true });
    }

    /**
     * 检查新弹幕放在某条轨道上是否会与该轨道里已有弹幕重叠或追尾
     * 对齐抖音原生 danmu.js addBulletV2：结合在屏弹幕真实 DOM 位置 + 悬停冻轨 + 速度追尾校验
     */
    willCollide(existing, cand, ct, stageW) {
      const GAP = 40;
      const exSpeed = (stageW + existing.width) / existing.totalDur;
      const mathExLeft = stageW - (ct - existing.startSec) * exSpeed;
      // 结合真实 DOM 位置（防止单条悬停暂停或缓冲造成的时钟漂移），取更靠右的保守值
      const exLeft = Number.isFinite(existing.actualLeft)
        ? Math.max(mathExLeft, existing.actualLeft)
        : mathExLeft;
      const exRight = exLeft + existing.width;

      const cSpeed = (stageW + cand.width) / cand.totalDur;
      const cLeft = stageW - (ct - cand.startSec) * cSpeed;
      const cRight = cLeft + cand.width;

      // 1. 当前时刻水平方向是否重叠（含安全间距 GAP）
      if (exLeft < cRight + GAP && cLeft < exRight + GAP) {
        return true;
      }

      // 2. 检查后面那条速度更快、会不会在前面那条完全离开屏幕前追尾
      const front = exLeft <= cLeft
        ? { left: exLeft, right: exRight, speed: exSpeed }
        : { left: cLeft, right: cRight, speed: cSpeed };
      const back = exLeft <= cLeft
        ? { left: cLeft, right: cRight, speed: cSpeed }
        : { left: exLeft, right: exRight, speed: exSpeed };

      if (back.speed > front.speed) {
        const frontRemainTime = Math.max(0, front.right) / front.speed;
        const backArriveLeftTime = (back.left - GAP) / back.speed;
        if (frontRemainTime > backArriveLeftTime) {
          return true;
        }
      }
      return false;
    }

    allocateLane(cand, ct, stageW, maxLanes) {
      // 清理已飞出屏幕或已卸载的旧记录
      for (let i = 0; i < maxLanes; i++) {
        if (!this.lanes[i]) this.lanes[i] = [];
        this.lanes[i] = this.lanes[i].filter((item) => {
          if (item.el && !item.el.isConnected) return false;
          if (Number.isFinite(item.actualRight)) return item.actualRight > 0;
          return ct - item.startSec < item.totalDur;
        });
      }

      for (let i = 0; i < maxLanes; i++) {
        const lane = this.lanes[i];
        // 对齐抖音原生 c.freeze：若该轨道有弹幕正被鼠标悬停定格，冻结该轨道防止后续弹幕撞上去
        if (lane.some((item) => item.isHovered && (!Number.isFinite(item.actualRight) || item.actualRight > 0))) {
          continue;
        }
        let collided = false;
        for (let j = 0; j < lane.length; j++) {
          if (this.willCollide(lane[j], cand, ct, stageW)) {
            collided = true;
            break;
          }
        }
        if (!collided) {
          lane.push(cand);
          return i;
        }
      }
      return -1; // 所有轨道均满，跳过以免重叠糊成一团
    }

    emitWindow(ct, options = {}) {
      if (!this.stage || !this.video || !this.itemId) return;
      if (this.stage.classList.contains('is-hidden')) return;

      const backfill = Boolean(options && options.backfill);

      // 兼容短视频自动循环从结尾跳回 0s（部分浏览器循环不触发 seeking）
      if (!backfill && Number.isFinite(this.lastEmitTime) && ct < this.lastEmitTime - 1.0) {
        this.rebuildAt(ct);
        return;
      }

      const stageW = this.stage.clientWidth;
      const stageH = this.stage.clientHeight;
      if (stageW < 100 || stageH < 60) return;

      const all = getSortedBullets(this.itemId);
      if (!all.length) {
        this.lastEmitTime = ct;
        return;
      }

      this.syncNativeStyle();
      const cfg = readDanmakuConfig();
      const nativePrimaryFs = parseFloat(this.stage.style.getPropertyValue('--primary-font-size'));
      const fallbackFontSize = Number.isFinite(nativePrimaryFs) && nativePrimaryFs > 10 ? nativePrimaryFs : cfg.fontSize;
      const layout = getNativeDanmakuLayout(this.xgEl, stageH, cfg, fallbackFontSize);
      const activeFontSize = layout.fontSize;
      const { baseDuration, dmPlayRate } = getNativeDanmakuTiming(this.xgEl, stageW, cfg.fallbackPxPerSec);
      const baseDur = baseDuration / dmPlayRate;
      const pbr = Math.max(0.25, this.video.playbackRate || 1);
      const laneHeight = layout.laneHeight;
      const topOffset = layout.topOffset;
      const maxLanes = layout.maxLanes;

      // 区分两种模式：
      // - backfill=true（仅 seek/切换视频/缩放时）：向前倒推 [ct - baseDur, ct] 一次性铺好当前画面快照
      // - backfill=false（正常播放期间）：只取刚刚到点的新弹幕，从屏幕最右边缘平滑滑入，绝不在画面中间凭空蹦出
      const prevT = Number.isFinite(this.lastEmitTime) ? this.lastEmitTime : ct;
      const streamStart = Math.max(ct - 0.8, Math.min(prevT, ct) - 0.05);
      const windowStart = backfill ? ct - baseDur : streamStart;
      this.lastEmitTime = ct;

      const pending = [];
      for (let i = 0; i < all.length; i++) {
        const item = all[i];
        if (item.time > ct) break;
        if (item.time < windowStart) continue;
        if (this.handledIds.has(item.id)) continue;
        pending.push(item);
      }
      if (!pending.length) return;

      // 所有进入本轮判定的弹幕立刻标记为已处理（哪怕轨道满被跳过，也不会几秒后在画面中间突然复活）
      for (const item of pending) {
        this.handledIds.add(item.id);
      }

      // 始终按「自己发的 > 点赞数高 > 抖音热度分 score 高 > 时间顺序」排位抢跑道
      // （不改动任何弹幕的真实时间戳与水平位置，仅决定满轨时谁优先占坑），单批上限 45 条
      const batch = pending
        .slice()
        .sort(
          (a, b) =>
            (Number(b.isSelf) - Number(a.isSelf)) ||
            (b.diggCount - a.diggCount) ||
            (b.score - a.score) ||
            (a.time - b.time)
        )
        .slice(0, 45);

      // 第 1 步（批量创建并一次性挂入 DOM，避免循环内反复重排）
      const frag = document.createDocumentFragment();
      const nodes = [];
      for (const item of batch) {
        const el = document.createElement('div');
        el.className = item.isSelf ? 'dy-bili-dm-item is-self' : 'dy-bili-dm-item';
        el.style.fontSize = `${activeFontSize}px`;
        el.style.height = `${activeFontSize}px`;
        el.style.lineHeight = `${activeFontSize}px`;
        // 测量阶段先隐藏并停动画
        el.style.visibility = 'hidden';
        el.style.animation = 'none';

        el.appendChild(this.buildBulletInner(item, baseDur, activeFontSize));

        frag.appendChild(el);
        nodes.push({ item, el });
      }
      this.stage.appendChild(frag);

      // 第 2 步（一次性批量读取宽度 + 各轨道在屏弹幕真实位置：只触发 1 次布局计算！）
      for (const entry of nodes) {
        entry.width = entry.el.offsetWidth || 120;
      }
      const stageRect = this.stage.getBoundingClientRect();
      for (let i = 0; i < this.lanes.length; i++) {
        const lane = this.lanes[i];
        if (!lane || !lane.length) continue;
        for (let j = 0; j < lane.length; j++) {
          const ex = lane[j];
          if (ex.el && ex.el.isConnected) {
            const r = ex.el.getBoundingClientRect();
            ex.actualLeft = r.left - stageRect.left;
            ex.actualRight = r.right - stageRect.left;
            ex.isHovered = ex.el.matches(':hover');
          } else {
            ex.actualLeft = null;
            ex.actualRight = null;
            ex.isHovered = false;
          }
        }
      }

      // 第 3 步（一次性批量算坐标 + 分配轨道 + 写入 CSS 变量启动动画）
      for (const entry of nodes) {
        const { item, el, width } = entry;
        // 正常播放模式统一从屏幕最右边缘外侧（elapsed=0, startX=stageW）平滑滑入，彻底杜绝闪现割裂感；
        // 仅在 seek/切视频的 backfill 铺屏模式按真实已走时间定格在画面中间
        const elapsed = backfill ? Math.max(0, ct - item.time) : 0;
        const effectiveStartSec = backfill ? item.time : ct;
        // 精确对齐抖音原版公式：速度 = (stageW + width) / baseDur，总穿越时间固定为 baseDur
        const totalDur = baseDur;
        if (elapsed >= totalDur) {
          el.remove();
          continue;
        }

        const cand = { startSec: effectiveStartSec, totalDur, width, stageW, el };
        const laneIdx = this.allocateLane(cand, ct, stageW, maxLanes);
        if (laneIdx === -1) {
          el.remove();
          continue;
        }

        const progress = Math.max(0, elapsed / totalDur);
        const startX = stageW - progress * (stageW + width);
        const remainDist = startX + width;
        const remainDur = Math.max(0.05, (totalDur - elapsed) / pbr);

        el.style.top = `${topOffset + laneIdx * laneHeight}px`;
        el.style.setProperty('--x', `${startX.toFixed(1)}px`);
        el.style.setProperty('--tx', `${(-remainDist).toFixed(1)}px`);
        el.style.setProperty('--dur', `${remainDur.toFixed(3)}s`);
        el.style.animation = '';
        el.style.visibility = 'visible';

        this.renderedIds.add(item.id);

        el.addEventListener('animationend', () => {
          el.remove();
          this.renderedIds.delete(item.id);
        }, { once: true });
      }
    }
  }

  const engine = new BiliDanmakuEngine();
  window.__DY_BILI_DM__ = { engine, store: danmakuStore };

  // ==================== 5. 自动追踪当前可见视频（兼容刷推荐流 / 搜索页 / 弹窗详情页） ====================
  function isOpaqueColor(bg) {
    if (!bg || bg === 'transparent' || bg === 'rgba(0, 0, 0, 0)') return false;
    const m = bg.match(/rgba?\(\s*\d+\s*,\s*\d+\s*,\s*\d+(?:\s*,\s*([\d.]+))?\s*\)/);
    if (!m) return false;
    const alpha = m[1] === undefined ? 1 : parseFloat(m[1]);
    return alpha >= 0.3;
  }

  function getVideoVisibleBox(v) {
    // 优先测量播放器容器（而非 <video> 本身），防止搜索页卡片 video 被 CSS transform 放大超出 overflow:hidden 产生虚高面积
    const playerBox = v.closest('.xgplayer, .douyin-player, .basePlayerContainer') || v.parentElement || v;
    const vr = v.getBoundingClientRect();
    if (vr.width < 100 || vr.height < 100) return null;
    const pr = playerBox.getBoundingClientRect();
    const rect = pr.width >= 100 && pr.height >= 100 ? pr : vr;
    return { playerBox, rect };
  }

  function isVideoOccluded(v, playerBox, rect) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const x1 = Math.max(rect.left, 0);
    const x2 = Math.min(rect.right, vw);
    const y1 = Math.max(rect.top, 0);
    const y2 = Math.min(rect.bottom, vh);
    if (x2 <= x1 || y2 <= y1) return true;

    const cx = Math.min(Math.max(Math.round((x1 + x2) / 2), 0), vw - 1);
    const cy = Math.min(Math.max(Math.round((y1 + y2) / 2), 0), vh - 1);
    const stack = document.elementsFromPoint(cx, cy);
    const hitIdx = stack.findIndex((el) => el === v || el === playerBox);
    if (hitIdx === -1) return true;

    // 同一视频卡片/播放器自身内部的控制栏、播放图标、标题层不算遮挡
    const cardRoot =
      v.closest('#sliderVideo, .sliderVideo, .playerContainer, .basePlayerContainer, .xgplayer, .douyin-player') ||
      playerBox;

    for (let i = 0; i < hitIdx; i++) {
      const el = stack[i];
      if (cardRoot.contains(el) || el.contains(cardRoot)) continue;
      // 被另一条视频、其它播放器、全屏弹窗容器或不透明遮罩层盖住 → 判定为被遮挡的后台视频
      if (
        el.tagName === 'VIDEO' ||
        (el.matches &&
          el.matches(
            '.xgplayer, .douyin-player, .basePlayerContainer, .modal-video-container, [data-e2e*="modal"], #slidelist'
          )) ||
        isOpaqueColor(getComputedStyle(el).backgroundColor)
      ) {
        return true;
      }
    }
    return false;
  }

  function getActiveVideo() {
    const videos = Array.from(document.querySelectorAll('video'));
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let best = null;
    let bestScore = -1;

    for (const v of videos) {
      if (v.readyState === 0 && !v.currentSrc && !v.src) continue;
      const box = getVideoVisibleBox(v);
      if (!box) continue;
      const { playerBox, rect } = box;

      const xOverlap = Math.max(0, Math.min(rect.right, vw) - Math.max(rect.left, 0));
      const yOverlap = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const area = xOverlap * yOverlap;
      if (area <= 0) continue;

      if (isVideoOccluded(v, playerBox, rect)) continue;

      const inModal = Boolean(v.closest('.modal-video-container, [data-e2e="modal-video-container"]'));
      const isFeedActive = Boolean(v.closest('[data-e2e="feed-active-video"]'));
      const score = (inModal ? 1e9 : 0) + (isFeedActive ? 1e8 : 0) + area + (v.paused ? 0 : 1);
      if (score >= bestScore) {
        bestScore = score;
        best = v;
      }
    }
    return best;
  }

  function pauseOccludedBackgroundVideos(activeVideo) {
    if (!activeVideo) return;
    const activeModal = activeVideo.closest('.modal-video-container, [data-e2e="modal-video-container"]');
    if (!activeModal) return;

    const videos = document.querySelectorAll('video');
    for (const other of videos) {
      if (other === activeVideo || other.paused) continue;
      // 仅暂停弹窗外部（如底层搜索列表/精选瀑布流）被盖住的后台视频；
      // 绝不暂停同一个弹窗滑动列表内的上/下一个视频，避免下滑切视频过渡期误杀新视频！
      if (activeModal.contains(other)) continue;
      const box = getVideoVisibleBox(other);
      if (!box) continue;
      if (isVideoOccluded(other, box.playerBox, box.rect)) {
        try {
          other.pause();
        } catch {}
      }
    }
  }

  let lastDanmakuCfgRaw = null;
  try {
    lastDanmakuCfgRaw = localStorage.getItem('danmakuConfig');
  } catch {}

  function syncActiveVideo() {
    const v = getActiveVideo();
    if (v) {
      pauseOccludedBackgroundVideos(v);
      engine.attach(v);
      try {
        const curRaw = localStorage.getItem('danmakuConfig');
        if (curRaw !== lastDanmakuCfgRaw) {
          lastDanmakuCfgRaw = curRaw;
          engine.rebuildAt(v.currentTime);
        }
      } catch {}
    } else if (engine.video && !document.contains(engine.video)) {
      engine.detach();
    }
  }

  // 轻量轮询同步当前播放视频 & 实时感知弹幕开关/设置变化
  setInterval(syncActiveVideo, 350);

  // ==================== 6. 内置空格秒停秒播（若已装旧脚本则不重复绑定） ====================
  function isTypingTarget(target) {
    if (!target || target.nodeType !== 1) return false;
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (target.isContentEditable) return true;
    if (target.closest && target.closest('[contenteditable="true"], [role="textbox"]')) return true;
    return false;
  }

  if (!window.__DY_SPACE_FAST_INSTALLED__) {
    window.__DY_SPACE_FAST_INSTALLED__ = true;
    let handledSpaceDown = false;

    window.addEventListener(
      'keydown',
      (e) => {
        if (e.code !== 'Space' && e.key !== ' ') return;
        if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey || e.isComposing) return;
        if (isTypingTarget(e.target) || isTypingTarget(document.activeElement)) return;

        const v = getActiveVideo();
        if (!v) return;

        e.preventDefault();
        e.stopImmediatePropagation();

        if (e.repeat) return;
        handledSpaceDown = true;
        pauseOccludedBackgroundVideos(v);

        if (v.paused) {
          v.play().catch(() => {});
        } else {
          // 抢在抖音自身 pause 回调阻塞主线程前立刻定格弹幕舞台
          if (engine.video === v) engine.pauseStage();
          v.pause();
        }
      },
      true
    );

    window.addEventListener(
      'keyup',
      (e) => {
        if (!handledSpaceDown) return;
        if (e.code !== 'Space' && e.key !== ' ') return;
        handledSpaceDown = false;
        e.preventDefault();
        e.stopImmediatePropagation();
      },
      true
    );
  }
})();
