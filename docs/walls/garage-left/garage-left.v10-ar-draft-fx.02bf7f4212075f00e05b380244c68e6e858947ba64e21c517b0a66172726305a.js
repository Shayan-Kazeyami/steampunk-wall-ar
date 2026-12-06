/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 6
(module, __webpack_exports__, __webpack_require__) {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(671);
/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(856);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));
// Module
___CSS_LOADER_EXPORT___.push([module.id, `html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#141714;color:#f5ead5;font:15px system-ui,sans-serif}a-scene{position:fixed!important;inset:0;width:100%;height:100%}#garage-cover{position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#141714;z-index:2}#garage-brand{position:fixed;z-index:10;top:max(24px,env(safe-area-inset-top));left:24px;pointer-events:none;text-shadow:0 2px 12px #000}#garage-brand span{font-size:10px;letter-spacing:.22em;color:#d2bb91}h1{font:400 30px Georgia,serif;margin:7px 0}#garage-ui{position:fixed;left:16px;right:16px;bottom:max(16px,env(safe-area-inset-bottom));z-index:20;background:#171b17e8;border:1px solid #b99b5c44;border-radius:16px;padding:16px;max-height:45vh;overflow:auto;box-shadow:0 10px 40px #0006;backdrop-filter:blur(12px)}.garage-actions{display:flex;gap:8px;flex-wrap:wrap}button{font:inherit;font-size:13px;padding:11px 15px;min-height:44px;border:1px solid #ad906255;border-radius:8px;background:#282c26;color:#f5ead5}button.primary{background:#d0b579;color:#191b17;border-color:#d0b579;font-weight:650}button:disabled{opacity:.5}button[hidden],details[hidden],img[hidden]{display:none!important}p{margin:0 0 13px;color:#e7dfce;line-height:1.45;font-size:14px}details{margin-top:12px}summary{font-size:12px;color:#b9ad94;cursor:pointer;padding:5px 0}#garage-performance{display:block;font:11px monospace;margin:9px 0}#garage-calibration{padding-top:8px}#garage-calibration input{max-width:80px}#garage-calibration label{display:inline-block;margin:4px}@media(min-width:650px){#garage-ui{left:auto;width:360px;right:24px;bottom:24px}#garage-brand{left:32px;top:32px}}
.garage-client #garage-brand {
  left: max(22px, env(safe-area-inset-left));
  top: max(18px, env(safe-area-inset-top));
}
.garage-client h1 {
  font-size: clamp(25px, 5vw, 40px);
  margin: 0;
}
.garage-client #garage-ui {
  box-sizing: border-box;
  width: min(440px, calc(100% - 32px));
  left: 50%;
  right: auto;
  bottom: max(16px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  padding: 14px;
  text-align: center;
}
.garage-client .garage-actions {
  justify-content: center;
}
.garage-client #garage-status {
  margin-bottom: 10px;
}
.garage-client button:focus-visible {
  outline: 2px solid #f5d895;
  outline-offset: 2px;
}
.garage-client [hidden], #garage-to-3d[hidden] { display: none !important; }
#garage-to-3d {
  position: fixed;
  z-index: 20;
  top: max(18px, env(safe-area-inset-top));
  right: max(18px, env(safe-area-inset-right));
  border-radius: 8px;
  padding: 11px 14px;
  background: #252923;
  color: #f5ead5;
  border: 1px solid #ad906255;
  text-decoration: none;
}
`, ""]);
// Exports
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);


/***/ },

/***/ 856
(module) {



/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
module.exports = function (cssWithMappingToString) {
  var list = [];

  // return the list of modules as css string
  list.toString = function toString() {
    return this.map(function (item) {
      var content = "";
      var needLayer = typeof item[5] !== "undefined";
      if (item[4]) {
        content += "@supports (".concat(item[4], ") {");
      }
      if (item[2]) {
        content += "@media ".concat(item[2], " {");
      }
      if (needLayer) {
        content += "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {");
      }
      content += cssWithMappingToString(item);
      if (needLayer) {
        content += "}";
      }
      if (item[2]) {
        content += "}";
      }
      if (item[4]) {
        content += "}";
      }
      return content;
    }).join("");
  };

  // import a list of modules into the list
  list.i = function i(modules, media, dedupe, supports, layer) {
    if (typeof modules === "string") {
      modules = [[null, modules, undefined]];
    }
    var alreadyImportedModules = {};
    if (dedupe) {
      for (var k = 0; k < this.length; k++) {
        var id = this[k][0];
        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }
    for (var _k = 0; _k < modules.length; _k++) {
      var item = [].concat(modules[_k]);
      if (dedupe && alreadyImportedModules[item[0]]) {
        continue;
      }
      if (typeof layer !== "undefined") {
        if (typeof item[5] === "undefined") {
          item[5] = layer;
        } else {
          item[1] = "@layer".concat(item[5].length > 0 ? " ".concat(item[5]) : "", " {").concat(item[1], "}");
          item[5] = layer;
        }
      }
      if (media) {
        if (!item[2]) {
          item[2] = media;
        } else {
          item[1] = "@media ".concat(item[2], " {").concat(item[1], "}");
          item[2] = media;
        }
      }
      if (supports) {
        if (!item[4]) {
          item[4] = "".concat(supports);
        } else {
          item[1] = "@supports (".concat(item[4], ") {").concat(item[1], "}");
          item[4] = supports;
        }
      }
      list.push(item);
    }
  };
  return list;
};

/***/ },

/***/ 671
(module) {



module.exports = function (i) {
  return i[1];
};

/***/ },

/***/ 622
(module) {



var stylesInDOM = [];
function getIndexByIdentifier(identifier) {
  var result = -1;
  for (var i = 0; i < stylesInDOM.length; i++) {
    if (stylesInDOM[i].identifier === identifier) {
      result = i;
      break;
    }
  }
  return result;
}
function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];
  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var indexByIdentifier = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3],
      supports: item[4],
      layer: item[5]
    };
    if (indexByIdentifier !== -1) {
      stylesInDOM[indexByIdentifier].references++;
      stylesInDOM[indexByIdentifier].updater(obj);
    } else {
      var updater = addElementStyle(obj, options);
      options.byIndex = i;
      stylesInDOM.splice(i, 0, {
        identifier: identifier,
        updater: updater,
        references: 1
      });
    }
    identifiers.push(identifier);
  }
  return identifiers;
}
function addElementStyle(obj, options) {
  var api = options.domAPI(options);
  api.update(obj);
  var updater = function updater(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {
        return;
      }
      api.update(obj = newObj);
    } else {
      api.remove();
    }
  };
  return updater;
}
module.exports = function (list, options) {
  options = options || {};
  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];
    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDOM[index].references--;
    }
    var newLastIdentifiers = modulesToDom(newList, options);
    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];
      var _index = getIndexByIdentifier(_identifier);
      if (stylesInDOM[_index].references === 0) {
        stylesInDOM[_index].updater();
        stylesInDOM.splice(_index, 1);
      }
    }
    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ },

/***/ 93
(module) {



var memo = {};

/* istanbul ignore next  */
function getTarget(target) {
  if (typeof memo[target] === "undefined") {
    var styleTarget = document.querySelector(target);

    // Special case to return head of iframe instead of iframe itself
    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
      try {
        // This will throw an exception if access to iframe is blocked
        // due to cross-origin restrictions
        styleTarget = styleTarget.contentDocument.head;
      } catch (e) {
        // istanbul ignore next
        styleTarget = null;
      }
    }
    memo[target] = styleTarget;
  }
  return memo[target];
}

/* istanbul ignore next  */
function insertBySelector(insert, style) {
  var target = getTarget(insert);
  if (!target) {
    throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
  }
  target.appendChild(style);
}
module.exports = insertBySelector;

/***/ },

/***/ 202
(module) {



/* istanbul ignore next  */
function insertStyleElement(options) {
  var element = document.createElement("style");
  options.setAttributes(element, options.attributes);
  options.insert(element, options.options);
  return element;
}
module.exports = insertStyleElement;

/***/ },

/***/ 198
(module, __unused_webpack_exports, __webpack_require__) {



/* istanbul ignore next  */
function setAttributesWithoutAttributes(styleElement) {
  var nonce =  true ? __webpack_require__.nc : 0;
  if (nonce) {
    styleElement.setAttribute("nonce", nonce);
  }
}
module.exports = setAttributesWithoutAttributes;

/***/ },

/***/ 719
(module) {



/* istanbul ignore next  */
function apply(styleElement, options, obj) {
  var css = "";
  if (obj.supports) {
    css += "@supports (".concat(obj.supports, ") {");
  }
  if (obj.media) {
    css += "@media ".concat(obj.media, " {");
  }
  var needLayer = typeof obj.layer !== "undefined";
  if (needLayer) {
    css += "@layer".concat(obj.layer.length > 0 ? " ".concat(obj.layer) : "", " {");
  }
  css += obj.css;
  if (needLayer) {
    css += "}";
  }
  if (obj.media) {
    css += "}";
  }
  if (obj.supports) {
    css += "}";
  }
  var sourceMap = obj.sourceMap;
  if (sourceMap && typeof btoa !== "undefined") {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  }

  // For old IE
  /* istanbul ignore if  */
  options.styleTagTransform(css, styleElement, options.options);
}
function removeStyleElement(styleElement) {
  // istanbul ignore if
  if (styleElement.parentNode === null) {
    return false;
  }
  styleElement.parentNode.removeChild(styleElement);
}

/* istanbul ignore next  */
function domAPI(options) {
  if (typeof document === "undefined") {
    return {
      update: function update() {},
      remove: function remove() {}
    };
  }
  var styleElement = options.insertStyleElement(options);
  return {
    update: function update(obj) {
      apply(styleElement, options, obj);
    },
    remove: function remove() {
      removeStyleElement(styleElement);
    }
  };
}
module.exports = domAPI;

/***/ },

/***/ 607
(module) {



/* istanbul ignore next  */
function styleTagTransform(css, styleElement) {
  if (styleElement.styleSheet) {
    styleElement.styleSheet.cssText = css;
  } else {
    while (styleElement.firstChild) {
      styleElement.removeChild(styleElement.firstChild);
    }
    styleElement.appendChild(document.createTextNode(css));
  }
}
module.exports = styleTagTransform;

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/getFullHash */
/******/ 	(() => {
/******/ 		__webpack_require__.h = () => ("17ea604f689b3f79a4f9")
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};

// EXTERNAL MODULE: ../../../../../../../App/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js
var injectStylesIntoStyleTag = __webpack_require__(622);
var injectStylesIntoStyleTag_default = /*#__PURE__*/__webpack_require__.n(injectStylesIntoStyleTag);
// EXTERNAL MODULE: ../../../../../../../App/node_modules/style-loader/dist/runtime/styleDomAPI.js
var styleDomAPI = __webpack_require__(719);
var styleDomAPI_default = /*#__PURE__*/__webpack_require__.n(styleDomAPI);
// EXTERNAL MODULE: ../../../../../../../App/node_modules/style-loader/dist/runtime/insertBySelector.js
var insertBySelector = __webpack_require__(93);
var insertBySelector_default = /*#__PURE__*/__webpack_require__.n(insertBySelector);
// EXTERNAL MODULE: ../../../../../../../App/node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js
var setAttributesWithoutAttributes = __webpack_require__(198);
var setAttributesWithoutAttributes_default = /*#__PURE__*/__webpack_require__.n(setAttributesWithoutAttributes);
// EXTERNAL MODULE: ../../../../../../../App/node_modules/style-loader/dist/runtime/insertStyleElement.js
var insertStyleElement = __webpack_require__(202);
var insertStyleElement_default = /*#__PURE__*/__webpack_require__.n(insertStyleElement);
// EXTERNAL MODULE: ../../../../../../../App/node_modules/style-loader/dist/runtime/styleTagTransform.js
var styleTagTransform = __webpack_require__(607);
var styleTagTransform_default = /*#__PURE__*/__webpack_require__.n(styleTagTransform);
// EXTERNAL MODULE: ../../../../../../../App/node_modules/css-loader/dist/cjs.js!../../../../../../../App/src/garage-ar/style.css
var style = __webpack_require__(6);
;// ../../../../../../../App/src/garage-ar/style.css

      
      
      
      
      
      
      
      
      

var options = {};

options.styleTagTransform = (styleTagTransform_default());
options.setAttributes = (setAttributesWithoutAttributes_default());
options.insert = insertBySelector_default().bind(null, "head");
options.domAPI = (styleDomAPI_default());
options.insertStyleElement = (insertStyleElement_default());

var update = injectStylesIntoStyleTag_default()(style/* default */.A, options);




       /* harmony default export */ const garage_ar_style = (style/* default */.A && style/* default */.A.locals ? style/* default */.A.locals : undefined);

;// ../../../../../../../App/src/shared/field-session.js
// Local, bounded observations of the coordinator frame loop. This never uploads data
// and does not turn a browser session into physical-device or print acceptance.
function createFieldSession(options={}) {
  const now=options.now || (()=>globalThis.performance.now())
  const wallClock=options.wallClock || (()=>new Date().toISOString())
  const navigator=options.navigator || globalThis.navigator || {}
  const capacity=Math.max(1,Math.min(600,Math.floor(Number(options.maxSamples)||180)))
  const sampleMs=Math.max(100,Number(options.sampleMs)||1000)
  const maxGapMs=Math.max(sampleMs,Number(options.maxFrameGapMs)||2000)
  let metadata,startedAt,startedMs,stoppedMs,active,lastFrame,intervals,elapsedMs
  let excludedGapMs,excludedGapCount,longestExcludedGapMs,invalidTimestamps,minFrameMs,maxFrameMs
  let bucketMs,bucketFrames,slowestSample,samples,sampleCursor,marks,memory,histogram
  function start(extra={}) {
    metadata={build:options.build || 'UNKNOWN',wall:options.wall || 'UNKNOWN',
      context:options.context || 'UNCLASSIFIED_BROWSER_SESSION',
      device:options.device || 'NOT RECORDED',
      browser:{userAgent:String(navigator.userAgent || 'NOT RECORDED'),
        platform:String(navigator.platform || 'NOT RECORDED')},...extra}
    startedAt=wallClock();startedMs=now();stoppedMs=null;active=true;lastFrame=null
    intervals=0;elapsedMs=0;excludedGapMs=0;excludedGapCount=0;longestExcludedGapMs=0;invalidTimestamps=0
    minFrameMs=Infinity;maxFrameMs=0;bucketMs=0;bucketFrames=0;slowestSample=null
    samples=[];sampleCursor=0;marks=new Map();memory=null
    histogram=new Uint32Array(1001)
    return api
  }
  function frame(timestamp=now()) {
    if(stoppedMs!==null || !active)return
    if(!Number.isFinite(timestamp) || timestamp<startedMs){invalidTimestamps++;return}
    if(lastFrame===null){lastFrame=timestamp;return}
    const delta=timestamp-lastFrame
    if(delta<=0){invalidTimestamps++;return}
    lastFrame=timestamp
    if(delta>maxGapMs){
      excludedGapMs+=delta;excludedGapCount++;longestExcludedGapMs=Math.max(longestExcludedGapMs,delta)
      bucketMs=0;bucketFrames=0
      return
    }
    intervals++;elapsedMs+=delta;bucketFrames++;bucketMs+=delta
    minFrameMs=Math.min(minFrameMs,delta);maxFrameMs=Math.max(maxFrameMs,delta)
    histogram[Math.min(1000,Math.floor(delta))]++
    if(bucketMs>=sampleMs){
      const sample={elapsedMs:timestamp-startedMs,durationMs:bucketMs,
        intervals:bucketFrames,fps:bucketFrames*1000/bucketMs}
      if(!slowestSample || sample.fps<slowestSample.fps)slowestSample=sample
      if(samples.length<capacity)samples.push(sample)
      else {samples[sampleCursor]=sample;sampleCursor=(sampleCursor+1)%capacity}
      bucketMs=0;bucketFrames=0
    }
  }
  function setActive(value) {
    active=Boolean(value);lastFrame=null;bucketMs=0;bucketFrames=0
    return api
  }
  function mark(name,timestamp=now()) {
    if(stoppedMs!==null || typeof name!=='string' || !name || name.length>80 ||
      !Number.isFinite(timestamp) || timestamp<startedMs)return false
    if(!marks.has(name) && marks.size>=64)return false
    marks.set(name,timestamp-startedMs);return true
  }
  function sampleMemory(observed=options.performance?.memory) {
    if(!observed)return false
    const fields=['usedJSHeapSize','totalJSHeapSize','jsHeapSizeLimit']
    const values={}
    for(const field of fields){
      const value=observed[field]
      if(typeof value!=='number' || !Number.isFinite(value) || value<0)return false
      values[field]=value
    }
    memory={status:'OBSERVED',source:'nonstandard performance.memory; JavaScript heap only',
      elapsedMs:now()-startedMs,...values}
    return true
  }
  function percentileFrameMs(percentile) {
    if(!intervals)return null
    const threshold=Math.ceil(intervals*percentile)
    let count=0
    for(let i=0;i<histogram.length;i++){count+=histogram[i];if(count>=threshold)return i}
    return null
  }
  function snapshot() {
    const ordered=samples.length===capacity && sampleCursor
      ? samples.slice(sampleCursor).concat(samples.slice(0,sampleCursor)) : samples.slice()
    return {
      schemaVersion:1,scope:'Local coordinator frame-loop observations; not presented-frame/GPU FPS or acceptance proof',
      metadata:JSON.parse(JSON.stringify(metadata)),startedAt,
      elapsedMs:Math.max(0,(stoppedMs===null?now():stoppedMs)-startedMs),
      stopped:stoppedMs!==null,active:stoppedMs===null && active,
      frameLoop:{status:intervals?'OBSERVED':'NOT MEASURED',intervals,sampledDurationMs:elapsedMs,
        meanFps:elapsedMs?intervals*1000/elapsedMs:null,
        meanFrameMs:intervals?elapsedMs/intervals:null,
        minFrameMs:intervals?minFrameMs:null,maxFrameMs:intervals?maxFrameMs:null,
        p50FrameMsLowerBound:percentileFrameMs(.50),p95FrameMsLowerBound:percentileFrameMs(.95),
        p99FrameMsLowerBound:percentileFrameMs(.99),histogramBinMs:1,histogramOverflowMs:1000,
        excludedGapMs,excludedGapCount,longestExcludedGapMs:excludedGapCount?longestExcludedGapMs:null,
        invalidTimestamps,maxAcceptedGapMs:maxGapMs,
        sampleWindowTargetMs:sampleMs,slowestCompleteSample:slowestSample?{...slowestSample}:null,
        samples:ordered.map(sample=>({...sample})),retainedSampleLimit:capacity},
      timings:{status:marks.size?'OBSERVED':'NOT MEASURED',clock:'milliseconds since session start',
        marks:Object.fromEntries(marks)},
      memory:memory?{...memory}:{status:'UNAVAILABLE',reason:'No browser JavaScript heap measurement supplied'},
      physicalChecks:{phoneTest:'NOT VERIFIED',temperature:'NOT MEASURED',audio:'NOT MEASURED',
        printAlignment:'NOT MEASURED',trackingAcquisition:'NOT MEASURED',
        trackingReacquisition:'NOT MEASURED'},
      transport:'Local JSON only; no storage or upload performed',
    }
  }
  function stop(timestamp=now()) {
    if(stoppedMs===null){stoppedMs=Number.isFinite(timestamp)?Math.max(startedMs,timestamp):now();lastFrame=null;active=false}
    return snapshot()
  }
  const api={start,frame,setActive,mark,sampleMemory,snapshot,stop,
    exportJSON:()=>JSON.stringify(snapshot(),null,2)}
  return start()
}

;// ../../../../../../../App/src/garage-ar/render-state.js
const toneMappingNames = [
  'NoToneMapping', 'LinearToneMapping', 'ReinhardToneMapping', 'CineonToneMapping',
  'ACESFilmicToneMapping', 'CustomToneMapping', 'AgXToneMapping', 'NeutralToneMapping',
]

const numberOrNull = value => Number.isFinite(value) ? value : null

function dimensions(width, height) {
  return Number.isFinite(width) && Number.isFinite(height) ? {width, height} : null
}

function rectangle(values) {
  if (!values || values.length !== 4 || !Array.from(values).every(Number.isFinite)) return null
  const [x, y, width, height] = values
  return {x, y, width, height}
}

function matrixValues(matrix) {
  const values = matrix?.elements && Array.from(matrix.elements)
  return values?.length === 16 && values.every(Number.isFinite) ? values : null
}

function panelState(object) {
  return object ? {name: object.name ?? null, worldMatrix: matrixValues(object.matrixWorld), visible: object.visible ?? null} : null
}

function textureDimensions(texture) {
  const image = texture.source?.data ?? texture.image
  if (Array.isArray(image)) return null
  return dimensions(image?.videoWidth ?? image?.naturalWidth ?? image?.width,
    image?.videoHeight ?? image?.naturalHeight ?? image?.height)
}

function materialState(model) {
  const unique = new Set()
  model?.traverse?.(object => {
    const materials = Array.isArray(object.material) ? object.material : [object.material]
    for (const material of materials) if (material) unique.add(material)
  })
  return Array.from(unique, material => ({
    name: material.name ?? null,
    type: material.type ?? null,
    maps: Object.entries(material).filter(([, texture]) => texture?.isTexture).map(([role, texture]) => {
      const size = textureDimensions(texture)
      return {
        role,
        width: size?.width ?? null,
        height: size?.height ?? null,
        channel: texture.channel ?? null,
        colorSpace: texture.colorSpace ?? null,
        generateMipmaps: texture.generateMipmaps ?? null,
        mipmapCount: texture.mipmaps?.length ?? null,
        minFilter: texture.minFilter ?? null,
        magFilter: texture.magFilter ?? null,
        wrapS: texture.wrapS ?? null,
        wrapT: texture.wrapT ?? null,
        anisotropy: texture.anisotropy ?? null,
        flipY: texture.flipY ?? null,
      }
    }),
  }))
}

function contextParameter(gl, name) {
  const parameter = gl?.[name]
  return typeof parameter === 'number' ? gl.getParameter?.(parameter) : undefined
}

function rendererRectangle(renderer, method, THREE) {
  if (!THREE?.Vector4 || !renderer?.[method]) return null
  const {x, y, z, w} = renderer[method](new THREE.Vector4())
  return rectangle([x, y, z, w])
}

/** Read the renderer and scene state at the moment a measurements export is requested. */
function collectGarageRenderState({AFRAME, scene, model, candidateId} = {}) {
  const THREE = AFRAME?.THREE
  const renderer = scene?.renderer
  const context = renderer?.getContext?.()
  const contextLost = context?.isContextLost?.() ?? null
  const gl = contextLost === false ? context : null
  const version = contextParameter(gl, 'VERSION') ?? null
  const contextClass = context?.constructor?.name
  const backend = /^WebGL 2\b/i.test(version ?? '') || contextClass === 'WebGL2RenderingContext' ? 'WebGL 2'
    : /^WebGL 1\b/i.test(version ?? '') || contextClass === 'WebGLRenderingContext' ? 'WebGL 1' : null
  const framebuffer = contextParameter(gl, 'FRAMEBUFFER_BINDING')
  const readFramebuffer = backend === 'WebGL 2' ? contextParameter(gl, 'READ_FRAMEBUFFER_BINDING') : framebuffer
  const defaultFramebufferBound = framebuffer === undefined || readFramebuffer === undefined ? null
    : framebuffer === null && readFramebuffer === null
  // Three's render target can differ from the current GL framebuffer binding.
  const target = renderer?.getRenderTarget?.()
  const render = renderer?.info?.render
  const canvas = renderer?.domElement ?? scene?.canvas
  const cssBounds = canvas?.getBoundingClientRect?.()
  const tone = numberOrNull(renderer?.toneMapping)
  const camera = scene?.camera
  const sceneRoot = scene?.object3D

  return {
    aframeVersion: AFRAME?.version ?? null,
    threeRevision: THREE?.REVISION ?? null,
    renderer: {
      className: renderer?.constructor?.name ?? null,
      backend,
      gl: {
        contextLost,
        version,
        shadingLanguageVersion: contextParameter(gl, 'SHADING_LANGUAGE_VERSION') ?? null,
        vendor: contextParameter(gl, 'VENDOR') ?? null,
        renderer: contextParameter(gl, 'RENDERER') ?? null,
        contextAttributes: gl?.getContextAttributes?.() ?? null,
        defaultFramebufferBound,
        defaultFramebufferSamples: defaultFramebufferBound === true ? numberOrNull(contextParameter(gl, 'SAMPLES')) : null,
      },
      drawingBuffer: dimensions(gl?.drawingBufferWidth, gl?.drawingBufferHeight),
      canvasCss: dimensions(cssBounds?.width, cssBounds?.height),
      viewport: rendererRectangle(renderer, 'getViewport', THREE),
      scissor: rendererRectangle(renderer, 'getScissor', THREE),
      scissorTest: renderer?.getScissorTest?.() ?? null,
      physicalViewport: rectangle(contextParameter(gl, 'VIEWPORT')),
      pixelRatio: numberOrNull(renderer?.getPixelRatio?.()),
      outputColorSpace: renderer?.outputColorSpace ?? null,
      toneMapping: {
        value: tone,
        label: tone === null ? null : toneMappingNames.find(name => THREE?.[name] === tone) ?? null,
        exposure: numberOrNull(renderer?.toneMappingExposure),
      },
      shadowsEnabled: renderer?.shadowMap?.enabled ?? null,
      renderTarget: target === undefined ? null : {
        isDefault: target === null,
        width: numberOrNull(target?.width),
        height: numberOrNull(target?.height),
        samples: numberOrNull(target?.samples),
      },
      aggregate: {calls: numberOrNull(render?.calls), triangles: numberOrNull(render?.triangles)},
    },
    camera: camera ? {
      projectionMatrix: matrixValues(camera.projectionMatrix),
      worldMatrix: matrixValues(camera.matrixWorld),
      near: numberOrNull(camera.near),
      far: numberOrNull(camera.far),
    } : null,
    panels: {
      raw: candidateId ? panelState(sceneRoot?.getObjectByName?.(`raw-panel-reference-${candidateId}`)) : null,
      rendered: panelState(sceneRoot?.getObjectByName?.('canonical-full-panel-root')),
    },
    materials: materialState(model),
    environmentWidth: sceneRoot?.environment ? textureDimensions(sceneRoot.environment)?.width ?? null : null,
    individualPassOrder: null,
    presentationRate: null,
    physicalDevice: null,
  }
}

;// ./contract.mjs
const leftWall = 'garage-left';
const targetName = 'steampunk-garage-wide';
const trackingImage = 'image-targets/' + targetName + '_luminance.png';
const panel = '1425,1350';
const crop = '0,140,1424,1068';

function selectLeftRoute(search) {
  const selectors = new URLSearchParams(search).getAll('wall');
  if (selectors.length !== 1 || selectors[0] !== leftWall)
    throw Error('Open this private build with ?wall=garage-left.');
}

function verifyLeftTarget(manifest, compiled) {
  const properties = compiled?.properties;
  if (manifest?.schemaVersion !== 1 || manifest.contractVersion !== '1.0.0' ||
      manifest.wallId !== 5 || manifest.candidateId !== 'garage-wide' ||
      manifest.compiledTargetName !== targetName || compiled?.name !== targetName ||
      manifest.trackingImagePath !== trackingImage || compiled.imagePath !== trackingImage ||
      manifest.targetPoseCalibration?.verified !== false ||
      manifest.targetPoseCalibration.axes !== 'identity_provisional' ||
      manifest.targetPoseCalibration.rotationDeg !== null || manifest.targetPoseCalibration.mirrorX !== null ||
      manifest.targetPoseCalibration.offsetPanel !== null ||
      manifest.compiledJsonPath !== 'image-targets/' + targetName + '.json' ||
      manifest.panelImagePx?.join(',') !== panel ||
      manifest.sourceCropPx?.join(',') !== crop || manifest.compiledCropInSourcePx?.join(',') !== crop ||
      compiled.type !== 'PLANAR' || properties?.isRotated !== true || properties.width !== 1068 || properties.height !== 1424 ||
      properties.left !== 0 || properties.top !== 0 || properties.originalWidth !== 1068 ||
      properties.originalHeight !== 1424)
    throw Error('Expected the pinned provisional Garage Left target and crop.');
  return {aspect: 1068 / 1424, widthStatus: 'nominal unit-width panel; installed calibration pending'};
}

async function pinnedResponse(url, expected, {signal, fetchFile = fetch} = {}) {
  const response = await fetchFile(url, {signal});
  if (!response.ok) throw Error(url + ' HTTP ' + response.status);
  const bytes = await response.arrayBuffer();
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  const observed = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
  if (observed !== expected) throw Error(url + ' SHA-256 mismatch');
  return bytes;
}

;// ../../../../../../../App/config/target-manifest.json
const target_manifest_namespaceObject = /*#__PURE__*/JSON.parse('{"schemaVersion":1,"contractVersion":"1.0.0","candidateId":"garage-wide","wallId":5,"panelImagePx":[1425,1350],"sourceCropPx":[0,140,1424,1068],"compiledTargetName":"steampunk-garage-wide","compiledJsonPath":"image-targets/steampunk-garage-wide.json","trackingImagePath":"image-targets/steampunk-garage-wide_luminance.png","compiledCropInSourcePx":[0,140,1424,1068],"compiledMetadata":{"type":"PLANAR","properties":{"left":0,"top":0,"width":1068,"height":1424,"isRotated":true,"originalWidth":1068,"originalHeight":1424}},"targetPoseCalibration":{"verified":false,"axes":"identity_provisional","rotationDeg":null,"mirrorX":null,"offsetPanel":null,"notes":"Provisional identity axes from source inspection; phone corner calibration has not been run."},"physicalSampleArtworkMm":[180,170.52631578947367],"verification":{"status":"provisional","calibrationVerified":false,"compiledTargetPresent":true,"selectedByPhoneGate":false,"phoneTracking":"not_tested","physicalPrint":"not_tested","https":"not_tested"}}');
;// ../../../../../../../App/image-targets/steampunk-garage-wide.json
const steampunk_garage_wide_namespaceObject = /*#__PURE__*/JSON.parse('{"imagePath":"image-targets/steampunk-garage-wide_luminance.png","metadata":null,"name":"steampunk-garage-wide","type":"PLANAR","properties":{"left":0,"top":0,"width":1068,"height":1424,"isRotated":true,"originalWidth":1068,"originalHeight":1424},"resources":{"originalImage":"steampunk-garage-wide_original.png","croppedImage":"steampunk-garage-wide_cropped.png","thumbnailImage":"steampunk-garage-wide_thumbnail.png","luminanceImage":"steampunk-garage-wide_luminance.png"},"created":1792676518309,"updated":1792676518309}');
;// ../../../../../../../App/src/tracking/wall-color-match.js
// Local, bounded print/camera correspondence. No image storage, network or render loop.
// PixelArray row zero is camera-source TOP. The engine viewport uses bottom-left
// drawing-buffer pixels. The caller must freeze matrices/viewport for the same
// previous-FBO frame as PixelArray; current display pose is not interchangeable.
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))
const median=values=>{const a=values.slice().sort((x,y)=>x-y),m=Math.floor(a.length/2);return a.length%2?a[m]:(a[m-1]+a[m])/2}
const linear=value=>{const c=value/255;return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}
const matrix=value=>value?.elements || value
function transform(m,x,y,z,w=1){
  return [m[0]*x+m[4]*y+m[8]*z+m[12]*w,m[1]*x+m[5]*y+m[9]*z+m[13]*w,
    m[2]*x+m[6]*y+m[10]*z+m[14]*w,m[3]*x+m[7]*y+m[11]*z+m[15]*w]
}
function validMatrix(value){return value?.length===16 && Array.from(value).every(Number.isFinite)}
function cameraCell(frame,corners){
  const points=corners.map(([u,v])=>[u*frame.cols,v*frame.rows])
  if(points.some(([x,y])=>x<0 || y<0 || x>frame.cols || y>frame.rows))return null
  const minX=Math.max(0,Math.floor(Math.min(...points.map(p=>p[0])))),maxX=Math.min(frame.cols,Math.ceil(Math.max(...points.map(p=>p[0]))))
  const minY=Math.max(0,Math.floor(Math.min(...points.map(p=>p[1])))),maxY=Math.min(frame.rows,Math.ceil(Math.max(...points.map(p=>p[1]))))
  const inside=(x,y)=>{
    let sign=0
    for(let i=0;i<4;i++){
      const a=points[i],b=points[(i+1)%4],cross=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])
      if(Math.abs(cross)<1e-8)continue
      if(sign && Math.sign(cross)!==sign)return false
      sign=Math.sign(cross)
    }
    return true
  }
  let weight=0,clipped=0
  const sum=[0,0,0]
  for(let y=minY;y<maxY;y++)for(let x=minX;x<maxX;x++){
    let coverage=0
    for(let sy=0;sy<4;sy++)for(let sx=0;sx<4;sx++)if(inside(x+(sx+.5)/4,y+(sy+.5)/4))coverage+=1/16
    if(!coverage)continue
    const i=y*frame.rowBytes+x*4
    if(frame.pixels[i+3]<250)return null
    if(Math.max(frame.pixels[i],frame.pixels[i+1],frame.pixels[i+2])>=252)clipped+=coverage
    for(let c=0;c<3;c++)sum[c]+=frame.pixels[i+c]*coverage
    weight+=coverage
  }
  if(weight<4 || clipped/weight>.1)return null
  return {rgb:sum.map(value=>linear(value/weight)),key:points[0].join(',')}
}
function cameraPixel(frame,u,v){
  const x=u*frame.cols-.5,y=v*frame.rows-.5,x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0
  if(x0<0 || y0<0 || x0+1>=frame.cols || y0+1>=frame.rows)return null
  const rgb=[0,0,0]
  for(const [dx,dy,weight] of [[0,0,(1-fx)*(1-fy)],[1,0,fx*(1-fy)],[0,1,(1-fx)*fy],[1,1,fx*fy]]){
    const i=(y0+dy)*frame.rowBytes+(x0+dx)*4
    if(frame.pixels[i+3]<250)return null
    for(let c=0;c<3;c++)rgb[c]+=linear(frame.pixels[i+c])*weight
  }
  return {rgb,key:x0+','+y0}
}

function sampleWallColorMatch({frame,viewport,canvasWidth,canvasHeight,reference,panelMatrix,viewProjectionMatrix,
  candidateId,wallId,targetName,frameAligned=false,poseStable=true,onDiagnostic}={}){
  const diagnostic=(status,reason,details={})=>{try{if(typeof onDiagnostic==='function')onDiagnostic({status,reason,...details})}catch(error){}}
  const reject=(reason,details)=>{diagnostic('rejected',reason,details);return null}
  if(frameAligned!==true || poseStable!==true || reference?.schemaVersion!==1 ||
    candidateId!==reference.candidateId || wallId!==reference.wallId || targetName!==reference.targetName || typeof targetName!=='string')return reject(!frameAligned?'frame-not-aligned':!poseStable?'pose-moving':'reference-identity-mismatch')
  const panel=matrix(panelMatrix),vp=matrix(viewProjectionMatrix)
  if(!validMatrix(panel) || !validMatrix(vp) || !Number.isFinite(reference.panelAspect) || reference.panelAspect<=0)return reject('invalid-projection')
  if(!Number.isFinite(canvasWidth) || !Number.isFinite(canvasHeight) || canvasWidth<=0 || canvasHeight<=0 ||
    !viewport || ![viewport.width,viewport.height,viewport.offsetX,viewport.offsetY].every(Number.isFinite) || viewport.width<=0 || viewport.height<=0)return reject('invalid-viewport')
  if(!Number.isInteger(frame?.rows) || !Number.isInteger(frame?.cols) || frame.rows<4 || frame.cols<4 || frame.rows>96 || frame.cols>96 ||
    !Number.isInteger(frame.rowBytes) || frame.rowBytes<frame.cols*4 || !frame.pixels || frame.pixels.length<frame.rows*frame.rowBytes)return reject('invalid-camera-frame')
  const region=reference.regionUv
  if(!Array.isArray(region) || region.length!==4 || !region.every(Number.isFinite) || region[2]<=region[0] || region[3]<=region[1] ||
    !Array.isArray(reference.patches) || reference.patches.length<12 || reference.patches.length>96)return reject('invalid-reference-patches')
  const samples=[],used=new Set()
  function project(u,v){
    const world=transform(panel,u-.5,(.5-v)*reference.panelAspect,0),clip=transform(vp,...world)
    if(clip[3]<=1e-6)return null
    const nx=clip[0]/clip[3],ny=clip[1]/clip[3],nz=clip[2]/clip[3]
    if(nx<=-1 || nx>=1 || ny<=-1 || ny>=1 || nz< -1 || nz>1)return null
    return [((nx+1)*canvasWidth/2-viewport.offsetX)/viewport.width,1-((ny+1)*canvasHeight/2-viewport.offsetY)/viewport.height]
  }
  for(const patch of reference.patches){
    if(!Number.isFinite(patch.u) || !Number.isFinite(patch.v) || patch.u<region[0] || patch.u>region[2] || patch.v<region[1] || patch.v>region[3] || !Array.isArray(patch.rgb) || patch.rgb.length!==3 ||
      !patch.rgb.every(value=>Number.isFinite(value) && value>=0 && value<=255))continue
    const cell=Number.isFinite(patch.halfU) && Number.isFinite(patch.halfV) && patch.halfU>0 && patch.halfV>0
    let observed
    if(cell){
      const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>project(patch.u+x*patch.halfU,patch.v+y*patch.halfV))
      if(corners.some(value=>!value))continue
      observed=cameraCell(frame,corners)
    }else{
      const point=project(patch.u,patch.v)
      if(!point)continue
      observed=cameraPixel(frame,...point)
    }
    if(!observed || !observed.rgb.every(Number.isFinite) || used.has(observed.key))continue
    const expected=patch.rgb.map(linear),seen=observed.rgb
    const luminance=rgb=>.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]
    if(luminance(expected)<(cell ? .004 : .025) || luminance(expected)>.65 || luminance(seen)<(cell ? .003 : .012) || luminance(seen)>.88 ||
      expected.some(c=>c<(cell ? .002 : .012)) || seen.some(c=>c<(cell ? .0015 : .005) || c>.96))continue
    used.add(observed.key)
    samples.push({u:patch.u,v:patch.v,logs:seen.map((value,c)=>Math.log(value/expected[c]))})
  }
  if(samples.length<12)return reject('insufficient-visible-unclipped-patches',{samples:samples.length,required:12})
  const center=[0,1,2].map(c=>median(samples.map(sample=>sample.logs[c])))
  const residual=sample=>Math.max(...sample.logs.map((value,c)=>Math.abs(value-center[c])))
  const inliers=samples.filter(sample=>residual(sample)<.32)
  if(inliers.length<12 || inliers.length/samples.length<.6)return reject('inconsistent-patches',{samples:samples.length,inliers:inliers.length})
  const fitted=[0,1,2].map(c=>median(inliers.map(sample=>sample.logs[c])))
  const raw=fitted.map(Math.exp)
  if(raw.some(value=>value<.3 || value>3))return reject('correction-out-of-range',{samples:samples.length,inliers:inliers.length})
  const fitResidual=median(inliers.map(sample=>Math.max(...sample.logs.map((value,c)=>Math.abs(value-fitted[c])))))
  if(fitResidual>.2)return reject('fit-residual-too-high',{fitResidual})
  // A small occluder or one flat patch must not define the entire correction.
  const spanU=Math.max(...inliers.map(s=>s.u))-Math.min(...inliers.map(s=>s.u))
  const spanV=Math.max(...inliers.map(s=>s.v))-Math.min(...inliers.map(s=>s.v))
  const quadrants=new Set(inliers.map(s=>(s.u>(region[0]+region[2])/2?1:0)+(s.v>(region[1]+region[3])/2?2:0)))
  if(spanU<(region[2]-region[0])*.35 || spanV<(region[3]-region[1])*.35 || quadrants.size<3)return reject('insufficient-spatial-support',{spanU,spanV,quadrants:quadrants.size})
  const multiplier=raw.map(value=>clamp(value,.6,1.5))
  const gain=clamp(.2126*multiplier[0]+.7152*multiplier[1]+.0722*multiplier[2],.35,1.8)
  const confidence=clamp(Math.min(1,inliers.length/24)*(inliers.length/samples.length)*(1-fitResidual/.4),0,1)
  if(confidence<.25)return reject('low-confidence',{confidence})
  diagnostic('accepted','qualified-reference-fit',{confidence,fitResidual,samples:samples.length,inliers:inliers.length})
  return {source:'tracked-wall-reference',candidateId,wallId,targetName,gain,color:multiplier.map(value=>clamp(value/gain,.75,1.25)),
    wallColorMultiplier:multiplier,confidence,fitResidual,samples:samples.length,inliers:inliers.length}
}

;// ../../../../../../../App/config/wall-color-reference.json
const wall_color_reference_namespaceObject = /*#__PURE__*/JSON.parse('{"schemaVersion":1,"candidateId":"driveway-sign","wallId":3,"targetName":"steampunk-driveway-sign","source":"src/assets/driveway.jpg","sourceSize":[2048,906],"sourceSha256":"fa0ede95427d79a89b036ab2684306ee4f74e27a39d5abc1c569358f49d037c2","panelAspect":0.4422728917842924,"regionUv":[0.2681867535287731,0.1072013093289689,0.7314513210278683,0.8927986906710311],"sampling":"4x4 contiguous coarse cells; encoded RGB area mean, linear conversion after camera area averaging","patches":[{"u":0.32609482446615995,"v":0.20540098199672668,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[71.9473,46.8689,26.3645]},{"u":0.44191096634093374,"v":0.20540098199672668,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[82.1846,57.8621,39.3182]},{"u":0.5577271082157076,"v":0.20540098199672668,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[79.2477,51.5429,27.0933]},{"u":0.6735432500904813,"v":0.20540098199672668,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[88.5774,62.7065,39.3397]},{"u":0.32609482446615995,"v":0.40180032733224225,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[61.5835,36.0249,18.8881]},{"u":0.44191096634093374,"v":0.40180032733224225,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[59.7851,37.2296,18.1279]},{"u":0.5577271082157076,"v":0.40180032733224225,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[59.7229,36.9886,17.5885]},{"u":0.6735432500904813,"v":0.40180032733224225,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[72.1398,46.498,25.4273]},{"u":0.32609482446615995,"v":0.5981996726677578,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[74.6897,47.597,25.3371]},{"u":0.44191096634093374,"v":0.5981996726677578,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[76.8316,50.5593,27.3354]},{"u":0.5577271082157076,"v":0.5981996726677578,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[72.3204,45.7503,23.2258]},{"u":0.6735432500904813,"v":0.5981996726677578,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[64.7331,39.6171,22.9666]},{"u":0.32609482446615995,"v":0.7945990180032734,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[62.0209,38.3124,19.5233]},{"u":0.44191096634093374,"v":0.7945990180032734,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[69.6726,47.0736,27.9234]},{"u":0.5577271082157076,"v":0.7945990180032734,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[53.3903,33.5073,19.2715]},{"u":0.6735432500904813,"v":0.7945990180032734,"halfU":0.057908070937386896,"halfV":0.09819967266775777,"rgb":[53.582,33.7423,19.4838]}]}');
;// ../../../../../../../App/src/tracking/camera-lighting.js



// Tiny, local camera-frame averages. Pixels never leave the AR engine or get stored.
function sampleCameraLighting(frame, exposure) {
  const pixels=frame?.pixels,rows=frame?.rows,cols=frame?.cols,rowBytes=frame?.rowBytes
  let r=0,g=0,b=0,count=0,weight=0,horizontal=0,vertical=0,neutralWeight=0,nr=0,ng=0,nb=0
  if(pixels && rows>0 && cols>0 && rowBytes>=cols*4 && pixels.length>=rows*rowBytes){
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const i=y*rowBytes+x*4,rr=pixels[i]/255,gg=pixels[i+1]/255,bb=pixels[i+2]/255
      const l=.2126*rr+.7152*gg+.0722*bb
      // Avoid a single clipped lamp or black camera border dominating the estimate.
      if(pixels[i+3]===0 || l<.015 || l>.97)continue
      r+=rr;g+=gg;b+=bb;count++
      // Soft neutral-pixel weighting limits the printed brass/brick bias. This is
      // a frame estimate, not a measurement of illuminant colour or light depth.
      const saturation=(Math.max(rr,gg,bb)-Math.min(rr,gg,bb))/Math.max(.05,rr,gg,bb)
      const neutral=Math.pow(1-saturation,4)
      nr+=rr*neutral;ng+=gg*neutral;nb+=bb*neutral;neutralWeight+=neutral
      weight+=l;horizontal+=l*((x+.5)/cols*2-1);vertical+=l*(1-(y+.5)/rows*2)
    }
  }
  const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
  if(count){
    r/=count;g/=count;b/=count
    const luminance=.2126*r+.7152*g+.0722*b
    const hasExposure=Number.isFinite(exposure) && exposure>0
    if(neutralWeight>=Math.max(2,count*.04)){r=nr/neutralWeight;g=ng/neutralWeight;b=nb/neutralWeight}
    const tintLuminance=.2126*r+.7152*g+.0722*b
    const confidence=clamp(count/(rows*cols),0,1)
    return {source:hasExposure?'camera-rgb+engine-exposure':'camera-rgb',gain:clamp(hasExposure?exposure:luminance/.4,.25,2),
      color:[clamp(r/Math.max(.05,tintLuminance),.75,1.25),clamp(g/Math.max(.05,tintLuminance),.75,1.25),clamp(b/Math.max(.05,tintLuminance),.75,1.25)],
      confidence,direction:[clamp(horizontal/weight*4,-1,1),clamp(vertical/weight*4,-1,1),1.5],
      directionalStrength:clamp(Math.hypot(horizontal,vertical)/weight*3,0,.65),
      directionSource:'screen-brightness-estimate'}
  }
  if(Number.isFinite(exposure) && exposure>0)return {source:'engine-exposure',gain:clamp(exposure,.25,2),color:[1,1,1]}
  return null
}

// Compare projected panel points, rather than filtered render poses, to reject
// rapid camera/target movement from reference-colour qualification.
function correspondenceStable(previous,current){
  if(!previous || !current)return false
  const project=(context,x,y)=>{
    const a=context.panelMatrix?.elements || context.panelMatrix,b=context.viewProjectionMatrix?.elements || context.viewProjectionMatrix
    if(!a || !b || a.length!==16 || b.length!==16)return null
    const p=[a[0]*x+a[4]*y+a[12],a[1]*x+a[5]*y+a[13],a[2]*x+a[6]*y+a[14],a[3]*x+a[7]*y+a[15]]
    const clip=[0,1,2,3].map(row=>b[row]*p[0]+b[row+4]*p[1]+b[row+8]*p[2]+b[row+12]*p[3])
    return clip.every(Number.isFinite) && clip[3]>0?[clip[0]/clip[3],clip[1]/clip[3]]:null
  }
  const aspect=Number(current.panelAspect)
  if(!Number.isFinite(aspect) || aspect<=0)return false
  for(const [x,y] of [[0,0],[-.4,-aspect*.4],[.4,-aspect*.4],[-.4,aspect*.4],[.4,aspect*.4]]){
    const a=project(previous,x,y),b=project(current,x,y)
    if(!a || !b || Math.hypot(a[0]-b[0],a[1]-b[1])>.03)return false
  }
  return true
}

function createCameraLightingModule({onLighting,now=()=>performance.now(),getTrackingFrame,
  wallMatcher=typeof sampleWallColorMatch==='function'?sampleWallColorMatch:null,
  reference=typeof wall_color_reference_namespaceObject!=='undefined'?(wall_color_reference_namespaceObject.default || wall_color_reference_namespaceObject):null,
}={}) {
  let last=-Infinity,previous=null,canvasWidth=0,canvasHeight=0
  let diagnostics={status:'not-measured',reason:'no-camera-update',attempts:0,accepted:0,rejected:0,reasonCounts:{}}
  const report=result=>{
    const reason=String(result.reason || 'unspecified')
    diagnostics={...result,attempts:diagnostics.attempts+1,
      accepted:diagnostics.accepted+(result.status==='accepted'?1:0),rejected:diagnostics.rejected+(result.status==='rejected'?1:0),
      reasonCounts:{...diagnostics.reasonCounts,[reason]:(diagnostics.reasonCounts[reason] || 0)+1}}
  }
  const reset=()=>{previous=null;last=-Infinity;diagnostics={status:'waiting',reason:'frame-history-reset',attempts:diagnostics.attempts,accepted:diagnostics.accepted,rejected:diagnostics.rejected,reasonCounts:diagnostics.reasonCounts}}
  const dimensions=event=>{
    if(event?.canvasWidth>0)canvasWidth=event.canvasWidth
    if(event?.canvasHeight>0)canvasHeight=event.canvasHeight
    reset()
  }
  return {name:'steampunk-camera-lighting',reset,getDiagnostics:()=>JSON.parse(JSON.stringify(diagnostics)),onAttach:dimensions,onCanvasSizeChange:dimensions,
    onVideoSizeChange:dimensions,onDeviceOrientationChange:reset,onDetach:reset,
    onUpdate({frameStartResult={},processGpuResult,processCpuResult}={}){
      const time=now(),prior=previous
      const current=typeof getTrackingFrame==='function'?getTrackingFrame({frameStartResult,processGpuResult,processCpuResult,canvasWidth,canvasHeight}):null
      // CameraPixelArray returns the preceding FBO, then renders the current
      // compute texture. Keep exactly one raw-pose snapshot every engine frame,
      // even while output is throttled to5Hz. Never retain camera pixels.
      previous=frameStartResult.computeTexture && current?current:null
      if(time-last<200)return
      last=time
      const frame=processGpuResult?.camerapixelarray
      let sample=sampleCameraLighting(frame,processCpuResult?.reality?.lighting?.exposure)
      const observingReference=current && reference && current.candidateId===reference.candidateId &&
        current.wallId===reference.wallId && current.targetName===reference.targetName
      // Brass/brick pixels encode pigment and painted highlights. While looking
      // at known artwork they cannot independently measure illumination: a dark
      // print must not cut the machinery's lights to25% during fit rejection.
      // Only a qualified corresponding camera/reference fit may change colour.
      if(sample && observingReference)sample={...sample,source:'tracked-wall-neutral-fallback',
        rawFrameGain:sample.gain,gain:1,color:[1,1,1],directionalStrength:0,directionSource:'reference-artwork-no-light-direction'}
      const sameWall=prior && current && prior.candidateId===current.candidateId && prior.wallId===current.wallId &&
        prior.targetName===current.targetName && prior.generation===current.generation
      const sameFrameGeometry=sameWall && prior.sourceWidth===current.sourceWidth && prior.sourceHeight===current.sourceHeight &&
        prior.canvasWidth===current.canvasWidth && prior.canvasHeight===current.canvasHeight &&
        ['offsetX','offsetY','width','height'].every(key=>prior.viewport?.[key]===current.viewport?.[key])
      if(frame?.pixels && wallMatcher && reference && sameFrameGeometry && prior.candidateId===reference.candidateId &&
        prior.wallId===reference.wallId && prior.targetName===reference.targetName){
        let reported=false
        const match=wallMatcher({frame,reference,...prior,frameAligned:true,
          poseStable:prior.poseStable===true && current.poseStable===true && correspondenceStable(prior,current),
          onDiagnostic:result=>{reported=true;report(result)}})
        if(!reported)report({status:match?'accepted':'rejected',reason:match?'qualified-reference-fit':'matcher-rejected'})
        if(match)sample={...sample,...match,directionalStrength:0,directionSource:'reference-artwork-no-light-direction'}
      }else report({status:'rejected',reason:!frame?.pixels?'camera-pixels-unavailable':!current?'no-tracked-panel':!reference?'reference-unavailable':
        !observingReference?'reference-identity-mismatch':!sameWall?'waiting-for-corresponding-frame':!sameFrameGeometry?'frame-geometry-changed':'matcher-unavailable'})
      if(sample){
        // Tag every sample with the currently observed wall so a delayed sample
        // cannot colour a different wall after automatic handoff.
        if(current)sample={...sample,candidateId:current.candidateId,wallId:current.wallId,targetName:current.targetName}
        onLighting(sample)
      }
    },
  }
}

;// ../../../../../../../App/src/tracking/wall-coverage.js
// Same artwork, several image references, one visible panel. The native detector
// remains the source of truth; this policy never predicts recognition or pose.
function panelCropTransform(panelImagePx, sourceCropPx, scaledWidth = 1) {
  const [pw, ph] = panelImagePx || [], [x, y, w, h] = sourceCropPx || []
  if (![pw, ph, x, y, w, h, scaledWidth].every(Number.isFinite) ||
    pw <= 0 || ph <= 0 || w <= 0 || h <= 0 || scaledWidth <= 0 ||
    x < 0 || y < 0 || x + w > pw || y + h > ph) throw new Error('Invalid panel crop')
  const scale = scaledWidth * pw / w
  const tx = scaledWidth * (pw / 2 - x - w / 2) / w
  const ty = scaledWidth * (y + h / 2 - ph / 2) / w
  return {scale, position:[tx, ty, 0],
    panelToTarget3x3:[scale,0,tx,0,scale,ty,0,0,1],
    targetToPanel3x3:[1/scale,0,-tx/scale,0,1/scale,-ty/scale,0,0,1],
    pixelToTarget3x3:[scaledWidth/w,0,-scaledWidth*(x+w/2)/w,0,-scaledWidth/w,scaledWidth*(y+h/2)/w,0,0,1]}
}

function createWallCoverageArbiter({names, staleAfterMs = 1000} = {}) {
  if (!Array.isArray(names) || !names.length || new Set(names).size !== names.length || names.some(n => typeof n !== 'string' || !n)) throw new Error('Unique coverage names required')
  if (!Number.isFinite(staleAfterMs) || staleAfterMs <= 0) throw new Error('Positive coverage freshness bound required')
  const records = new Map(names.map(name => [name, {found:false, usable:false, seenAt:null}]))
  let selected = null, handoffs = 0, generation = 0, lastNow = -Infinity
  const time = now => {
    if (!Number.isFinite(now) || now < lastNow) throw new Error('Coverage clock must be finite and monotonic')
    lastNow = now; return now
  }
  const fresh = (name, now) => {
    const r = records.get(name)
    return !!r && r.found && r.usable && r.seenAt !== null && now >= r.seenAt && now-r.seenAt <= staleAfterMs
  }
  function observe(name, {now, usable = true} = {}) {
    time(now); const r = records.get(name)
    if (!r) return false
    r.found = true; r.usable = usable === true; r.seenAt = now
    return true
  }
  function lose(name) {const r=records.get(name); if (r) {r.found=false;r.usable=false}}
  function choose(now) {
    time(now)
    if (fresh(selected, now)) return selected // overlap never causes per-frame ping-pong
    const previous = selected
    selected = [...records].filter(([name]) => fresh(name,now))
      .sort((a,b) => b[1].seenAt-a[1].seenAt || names.indexOf(a[0])-names.indexOf(b[0]))[0]?.[0] || null
    if (previous !== selected) {generation++; if(previous && selected) handoffs++}
    return selected
  }
  function reset() {for(const r of records.values())Object.assign(r,{found:false,usable:false,seenAt:null});selected=null;lastNow=-Infinity;generation++}
  function diagnostics(now) {time(now);return {selected, handoffs, generation, staleAfterMs,
    targets:[...records].map(([name,r])=>({name,...r,fresh:fresh(name,now)}))}}
  return {observe,lose,choose,fresh,reset,diagnostics}
}

;// ../../../../../../../App/src/tracking/index.js





const defaultTargetManifest = target_manifest_namespaceObject && target_manifest_namespaceObject.default
  ? target_manifest_namespaceObject.default
  : target_manifest_namespaceObject

const defaultCompiledTarget = steampunk_garage_wide_namespaceObject && steampunk_garage_wide_namespaceObject.default
  ? steampunk_garage_wide_namespaceObject.default
  : steampunk_garage_wide_namespaceObject

const TRACKING_STATES = Object.freeze({
  LOADING: 'loading',
  SEARCHING: 'searching',
  TRACKED: 'tracked',
  LOST: 'lost',
  PAUSED: 'paused',
})

const TRACKING_ERROR_CODES = Object.freeze({
  CAMERA_DENIED: 'CAMERA_DENIED',
  CAMERA_UNAVAILABLE: 'CAMERA_UNAVAILABLE',
  INSECURE_ORIGIN: 'INSECURE_ORIGIN',
  ASSET_LOAD_FAILED: 'ASSET_LOAD_FAILED',
  ENGINE_FAILED: 'ENGINE_FAILED',
})

const TARGET_COMPONENT = 'xrextras-named-image-target'
const SCENE_LOAD_TIMEOUT_MS = 15000
const ENGINE_LOAD_TIMEOUT_MS = 15000
const XREXTRAS_LOAD_TIMEOUT_MS = 10000
const ENTITY_LOAD_TIMEOUT_MS = 10000
const POLL_INTERVAL_MS = 50
const TARGET_LOAD_TIMEOUT_MS = 30000

const ERROR_MESSAGES = Object.freeze({
  CAMERA_DENIED: 'Camera access was denied. Allow it in browser site settings, then retry.',
  CAMERA_UNAVAILABLE: 'Camera unavailable. Close other camera apps, then retry.',
  INSECURE_ORIGIN: 'Camera requires an HTTPS page.',
  ASSET_LOAD_FAILED: 'The image target data could not be loaded.',
  ENGINE_FAILED: 'The AR engine could not start.',
})

function safeCallback(callback, payload) {
  if (typeof callback !== 'function') return
  try {
    callback(payload)
  } catch (error) {}
}

function messageFrom(error, fallback) {
  if (error && typeof error.message === 'string' && error.message) return error.message
  if (typeof error === 'string' && error) return error
  return fallback
}

function waitForCondition(predicate, timeoutMs, label, signal) {
  return new Promise((resolve, reject) => {
    let settled = false
    let interval = null
    let timer = null

    const finish = (error) => {
      if (settled) return
      settled = true
      if (timer !== null) clearTimeout(timer)
      if (interval !== null) clearInterval(interval)
      if (signal) signal.removeEventListener('abort', onAbort)
      if (error) reject(error)
      else resolve()
    }

    const onAbort = () => {
      const error = new Error(`${label} canceled`)
      error.name = 'AbortError'
      finish(error)
    }

    const check = () => {
      if (settled) return
      let value = false
      try {
        value = predicate()
      } catch (error) {
        finish(error)
        return
      }
      if (value) finish()
    }

    if (signal && signal.aborted) { onAbort(); return }
    if (signal) signal.addEventListener('abort', onAbort, {once: true})
    timer = setTimeout(() => finish(new Error(`${label} timed out`)), timeoutMs)
    check()
    if (!settled) interval = setInterval(check, POLL_INTERVAL_MS)
  })
}

function isInsecureOrigin() {
  if (typeof window === 'undefined') return false
  if (typeof window.isSecureContext === 'boolean') return !window.isSecureContext
  const location = window.location
  if (!location) return false
  if (location.protocol === 'file:') return true
  if (location.protocol !== 'http:') return false
  return !['localhost', '127.0.0.1', '[::1]', '::1'].includes(location.hostname)
}

function readGeometry(detail) {
  if (!detail) return null
  const geometry = detail.geometry && typeof detail.geometry === 'object'
    ? detail.geometry
    : detail
  const width = Number(geometry.scaledWidth)
  const height = Number(geometry.scaledHeight)
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null
  }
  return {width, height}
}

function getCropGeometry(targetManifest) {
  if (!targetManifest) return null
  const crop = targetManifest.sourceCropPx
  const panel = targetManifest.panelImagePx
  if (!Array.isArray(crop) || crop.length !== 4) return null
  if (!Array.isArray(panel) || panel.length !== 2) return null
  const values = [crop[0], crop[1], crop[2], crop[3], panel[0], panel[1]].map(Number)
  if (!values.every(Number.isFinite)) return null
  const [cx, cy, cw, ch, panelWidth, panelHeight] = values
  if (cw <= 0 || ch <= 0 || panelWidth <= 0 || panelHeight <= 0 || cx < 0 || cy < 0 ||
    cx + cw > panelWidth || cy + ch > panelHeight) return null
  return {cx, cy, cw, ch, panelWidth, panelHeight}
}

function manifestProblem(targetManifest, compiledTarget) {
  if (!targetManifest || typeof targetManifest !== 'object') return 'Target manifest is missing.'
  if (targetManifest.schemaVersion !== 1 || targetManifest.contractVersion !== '1.0.0') {
    return 'Target manifest contract version does not match 1.0.0.'
  }
  if (typeof targetManifest.candidateId !== 'string' || !targetManifest.candidateId.trim() ||
    typeof targetManifest.compiledTargetName !== 'string' || !targetManifest.compiledTargetName.trim()) {
    return 'Target identity is missing.'
  }
  if (!compiledTarget || typeof compiledTarget !== 'object') return 'Compiled target data is missing.'
  if (targetManifest.compiledTargetName !== compiledTarget.name) {
    return 'Compiled target name does not match the manifest.'
  }
  if (!targetManifest.trackingImagePath || targetManifest.trackingImagePath !== compiledTarget.imagePath) {
    return 'Tracking image path does not match the compiled target.'
  }
  if (!getCropGeometry(targetManifest)) return 'Target manifest crop or panel dimensions are invalid.'
  return null
}

function readCalibration(targetManifest) {
  const calibration = targetManifest && targetManifest.targetPoseCalibration
  if (!calibration || calibration.verified !== true) {
    return {
      rotationRadians: 0,
      mirrorX: false,
      offsetPanelX: 0,
      offsetPanelY: 0,
    }
  }
  const rotation = Number(calibration.rotationDeg)
  const offset = Array.isArray(calibration.offsetPanel) ? calibration.offsetPanel : []
  const offsetX = Number(offset[0])
  const offsetY = Number(offset[1])
  return {
    rotationRadians: Number.isFinite(rotation) ? rotation * Math.PI / 180 : 0,
    mirrorX: calibration.mirrorX === true,
    offsetPanelX: Number.isFinite(offsetX) ? offsetX : 0,
    offsetPanelY: Number.isFinite(offsetY) ? offsetY : 0,
  }
}

function classifyRuntimeError(message) {
  const text = String(message || '')
  if (/permission|denied|notallowed/i.test(text)) return TRACKING_ERROR_CODES.CAMERA_DENIED
  if (/camera|device|notfound/i.test(text)) return TRACKING_ERROR_CODES.CAMERA_UNAVAILABLE
  if (/asset|target|404|failed to fetch|network/i.test(text)) return TRACKING_ERROR_CODES.ASSET_LOAD_FAILED
  return TRACKING_ERROR_CODES.ENGINE_FAILED
}

function createTrackingAdapter({
  sceneEl,
  onState,
  onError,
  onLighting,
  onObservation,
  worldTracking = false,
  manifest: targetManifest = defaultTargetManifest,
  compiledTarget = defaultCompiledTarget,
  additionalTargets = [],
  coverageTargets = [],
  coverageStaleAfterMs = 1000,
  transientLossMs = 0,
  nativePlanarPose = null,
  desktopReplay = false,
} = {}) {
  const documentRef = typeof document !== 'undefined' ? document : null
  // Fixed for this adapter's lifetime. A different mode needs a fresh session;
  // never change XR8's world mode while its controller is running.
  const worldTrackingEnabled = worldTracking === true

  let epoch = 0
  let starting = false
  let disposed = false
  let active = false
  let ready = false
  let targetEl = null
  let root = null
  let primaryRawRoot=null,primaryRenderAnchor=null
  const primaryPose={valid:false,lastTime:null,resets:0,updates:0}
  const lossDelay=Math.max(0,Math.min(150,Number(transientLossMs)||0))
  let pendingLoss=null,lossTimer=null,lossEpoch=0,matchingGeneration=0
  let geometryApplied = false
  let targetFound = false
  let currentState = null
  let lastReportedErrorCode = null
  let sceneListenersAttached = false
  let queue = Promise.resolve()
  let debugGroup = null
  let startupController = null
  let pendingGeometry = null
  let lightingInstalled = false
  let pixelModuleInstalled = false
  let lightingModule = null
  let worldObservationInstalled=false,worldObservationGeneration=0
  let worldTrackingStatus='UNKNOWN',worldTrackingValid=null
  let searchObserved=false,observationPaused=false
  const eventCounts={imageLoading:0,imageScanning:0,imageFound:0,imageUpdated:0,imageLost:0,namedFound:0,namedLost:0,namedGeometry:0,cameraStatus:0,runtimeError:0}
  let lastEvent=null,lastRawImageEvent=null,lastCameraStatus=null,lastGeometry=null,scanningTargets=[]
  let scanningDeclarationObserved=false
  let targetLoadingObserved=false,cameraHasVideo=false,targetLoadTimer=null,targetLoadWatchEpoch=0
  // One engine/camera session, with a canonical attachment root for each wall.
  // A late loss event from the previous wall must never hide the new wall.
  const coverageEntries=Array.isArray(coverageTargets)?coverageTargets:[null]
  const extraTargets=[...(Array.isArray(additionalTargets)?additionalTargets:[null]).map(item=>({...item,coverage:false})),
    ...coverageEntries.map(item=>({...item,coverage:true}))].map(item=>({manifest:item?.manifest,compiledTarget:item?.compiledTarget,coverage:item.coverage,
    element:null,root:null,rawRoot:null,renderAnchor:null,pose:{valid:false,lastTime:null,resets:0,updates:0},found:false,geometryApplied:false,pendingGeometry:null,handlers:null}))
  const coverageEnabled=coverageEntries.length>0
  const coverageNames=[targetManifest?.compiledTargetName,...extraTargets.filter(item=>item.coverage).map(item=>item.manifest?.compiledTargetName)]
  // Invalid entries are reported through the ordinary startup error path below.
  const coverageArbiter=coverageEnabled && coverageNames.every(name=>typeof name==='string' && name) && new Set(coverageNames).size===coverageNames.length
    ? createWallCoverageArbiter({names:coverageNames,staleAfterMs:coverageStaleAfterMs}) : null
  const coverageNow=()=>window.performance?.now?.() ?? Date.now()
  const isCoverage=item=>coverageEnabled && (item?.manifest===targetManifest || item?.coverage===true)
  const contentRoot=item=>isCoverage(item)?root:item?.root
  let primaryGeometry=null
  let focusedTargetName=null
  let lastFocusedTargetName=null
  const primary=()=>({manifest:targetManifest,compiledTarget,element:targetEl,root,rawRoot:primaryRawRoot,renderAnchor:primaryRenderAnchor,pose:primaryPose,found:targetFound,geometryApplied})
  const allTargets=()=>[primary(),...extraTargets]
  const findTarget=name=>allTargets().find(item=>item.manifest?.compiledTargetName===name)
  function hideTargets(clearFound=false){
    if(root)root.visible=false
    if(primaryRenderAnchor)primaryRenderAnchor.visible=false
    for(const item of extraTargets){if(item.root)item.root.visible=false;if(item.renderAnchor)item.renderAnchor.visible=false;if(clearFound){item.found=false;item.pose.valid=false}}
    if(clearFound){targetFound=false;primaryPose.valid=false;focusedTargetName=null;lastFocusedTargetName=null;coverageArbiter?.reset();nativePlanarPose?.reset()}
  }
  function resetMatching(){matchingGeneration++;lightingModule?.reset?.()}
  function clearTransientLoss(){
    lossEpoch++
    if(lossTimer!==null)clearTimeout(lossTimer)
    lossTimer=null;pendingLoss=null
  }
  function selectTarget(item,coverageFrom=null){
    if(!active || disposed || lastReportedErrorCode || !item?.found || !item.geometryApplied || !item.root)return
    const name=item.manifest.compiledTargetName
    if(isCoverage(item)){
      coverageArbiter?.observe(name,{now:coverageNow(),usable:item.geometryApplied})
      const selected=coverageArbiter?.choose(coverageNow())
      if(selected && selected!==name)return
    }
    if(focusedTargetName===name && contentRoot(item)?.visible && currentState===TRACKING_STATES.TRACKED)return
    const previous=coverageFrom || findTarget(focusedTargetName)
    const coverageHandoff=isCoverage(item) && (isCoverage(previous) || isCoverage(pendingLoss)) &&
      (previous?.manifest.compiledTargetName || pendingLoss?.manifest.compiledTargetName)!==name
    const resumed=(!!pendingLoss && pendingLoss.manifest.compiledTargetName===name) || coverageHandoff
    const previousCoverageName=previous?.manifest.compiledTargetName || pendingLoss?.manifest.compiledTargetName
    clearTransientLoss();resetMatching()
    hideTargets();focusedTargetName=name;lastFocusedTargetName=name
    const visibleRoot=contentRoot(item)
    if(isCoverage(item)){
      item.renderAnchor.add(visibleRoot)
      transformPanel(visibleRoot,item.manifest,item.manifest===targetManifest?primaryGeometry:item.geometry)
      visibleRoot.userData.activeCoverageTarget=name
    }
    item.pose.valid=false;visibleRoot.visible=true;if(item.renderAnchor)item.renderAnchor.visible=true
    update()
    if(coverageHandoff)emitObservation('coverage-handoff',{target:name,previousTarget:previousCoverageName,reason:'native-reference-loss-or-staleness'})
    emitState(TRACKING_STATES.TRACKED,{...item,root:visibleRoot},{resumed,coverageHandoff})
  }
  function lostTarget(item){
    if(!active || disposed || lastReportedErrorCode)return
    if(item.root && (!isCoverage(item) || focusedTargetName===item.manifest.compiledTargetName))item.root.visible=false
    if(isCoverage(item) && focusedTargetName===item.manifest.compiledTargetName && root)root.visible=false
    if(item.renderAnchor)item.renderAnchor.visible=false
    if(item.element?.object3D)item.element.object3D.visible=false
    item.pose.valid=false
    if(isCoverage(item))coverageArbiter?.lose(item.manifest.compiledTargetName)
    if(focusedTargetName!==item.manifest.compiledTargetName)return
    focusedTargetName=null;resetMatching();clearTransientLoss()
    const nextCoverage=coverageArbiter?.choose(coverageNow())
    const available=(nextCoverage && findTarget(nextCoverage)) || allTargets().find(candidate=>candidate.found && candidate.geometryApplied && !isCoverage(candidate))
    if(available){selectTarget(available,item);return}
    emitState(TRACKING_STATES.LOST,item,{transient:lossDelay>0})
    if(lossDelay){
      pendingLoss=item
      const token=lossEpoch
      lossTimer=setTimeout(()=>{
        lossTimer=null
        if(token!==lossEpoch || disposed || !active || focusedTargetName || !pendingLoss)return
        const lost=pendingLoss;pendingLoss=null
        emitState(TRACKING_STATES.LOST,lost,{transient:false})
      },lossDelay)
    }
  }
  function createAnchors(element,panelRoot,manifest){
    const T=window.AFRAME.THREE,rawRoot=new T.Group(),renderAnchor=new T.Group()
    rawRoot.name='raw-panel-reference-'+manifest.candidateId
    renderAnchor.name='stabilized-render-anchor-'+manifest.candidateId;renderAnchor.visible=false
    element.object3D.add(rawRoot);sceneEl.object3D.add(renderAnchor);renderAnchor.add(panelRoot)
    return {rawRoot,renderAnchor}
  }
  function update(timestamp,delta){
    const item=findTarget(focusedTargetName)
    if(active && isCoverage(item) && coverageArbiter && !coverageArbiter.fresh(focusedTargetName,coverageNow())){
      setFound(item,false);lostTarget(item);return
    }
    if(!active || disposed || !item?.found || !contentRoot(item)?.visible || !item.renderAnchor || !item.element?.object3D)return
    const T=window.AFRAME.THREE,p=item.pose,raw=item.element.object3D
    const guarded=item.manifest===targetManifest ? nativePlanarPose : null
    if(guarded?.expired()){
      emitObservation('render-pose-unconfirmed',{target:item.manifest.compiledTargetName,reason:'native-pose-confirmation-expired'})
      setFound(item,false);lostTarget(item);return
    }
    if(!p.position){p.position=new T.Vector3();p.rotation=new T.Quaternion();p.scale=new T.Vector3();p.rawPosition=new T.Vector3();p.rawRotation=new T.Quaternion();p.rawScale=new T.Vector3();p.rawWorld=new T.Matrix4()}
    const accepted=guarded?.pose()
    if(guarded){
      if(!accepted)return
      const {position,rotation,scale}=accepted
      p.rawPosition.set(position.x,position.y,position.z)
      p.rawRotation.set(rotation.x,rotation.y,rotation.z,rotation.w)
      p.rawScale.setScalar(scale)
      p.rawWorld.compose(p.rawPosition,p.rawRotation,p.rawScale)
      if(raw.parent){raw.parent.updateWorldMatrix?.(true,false);p.rawWorld.premultiply(raw.parent.matrixWorld)}
      p.rawWorld.decompose(p.rawPosition,p.rawRotation,p.rawScale)
    }else{
      raw.updateWorldMatrix?.(true,false);raw.updateMatrixWorld(true)
      raw.matrixWorld.decompose(p.rawPosition,p.rawRotation,p.rawScale)
    }
    const time=Number.isFinite(timestamp)?timestamp:(window.performance?.now?.() ?? Date.now())
    const rawScale=Math.max(.0001,Math.abs(p.rawScale.x))
    const unit=Math.max(.0001,accepted ? accepted.local.width*rawScale : rawScale),distance=p.position.distanceTo(p.rawPosition)/unit
    const angle=p.rotation.angleTo(p.rawRotation),scaleChange=Math.abs(Math.log(Math.max(.0001,Math.abs(p.scale.x))/rawScale))
    const discontinuity=p.valid && (distance>.25 || angle>.45 || scaleChange>.18)
    const elapsed=p.lastTime===null?16:time-p.lastTime
    // AFrame scene time and performance.now have different origins at initial
    // acquisition; supplied frame delta prevents a frozen filter at that switch.
    const dt=Number.isFinite(delta) && delta>0?Math.min(50,delta):elapsed<0?16:Math.max(0,Math.min(50,elapsed))
    if(!p.valid || discontinuity){
      p.position.copy(p.rawPosition);p.rotation.copy(p.rawRotation);p.scale.copy(p.rawScale);p.resets++
    }else if(dt>0){
      const motion=Math.max(distance/.025,angle/.06,scaleChange/.04)
      const alpha=Math.min(1,(1-Math.exp(-dt/65))+.7*Math.min(1,motion))
      p.position.lerp(p.rawPosition,alpha);p.rotation.slerp(p.rawRotation,alpha);p.scale.lerp(p.rawScale,alpha)
      // Bound lag while following real movement: at most1.5% of target width,
      //1.5degrees rotation and2% scale. Discontinuities bypass filtering.
      const residual=p.position.distanceTo(p.rawPosition)/unit
      if(residual>.015)p.position.lerp(p.rawPosition,1-.015/residual)
      const rotationResidual=p.rotation.angleTo(p.rawRotation)
      if(rotationResidual>Math.PI/120)p.rotation.slerp(p.rawRotation,1-(Math.PI/120)/rotationResidual)
      const scaleResidual=Math.abs(Math.log(Math.max(.0001,Math.abs(p.scale.x))/rawScale))
      if(scaleResidual>.02)p.scale.lerp(p.rawScale,1-.02/scaleResidual)
    }
    p.valid=true;p.lastTime=time;p.updates++
    const world=(guarded?p.rawWorld:new T.Matrix4()).compose(p.position,p.rotation,p.scale)
    const parent=item.renderAnchor.parent
    if(parent && guarded){
      // This pose only depends on the parent's ancestry and the render anchor.
      // A forced scene traversal here repeats the renderer's regular update.
      parent.updateWorldMatrix(true,false)
      p.inverseParent ??= new T.Matrix4()
      world.premultiply(p.inverseParent.copy(parent.matrixWorld).invert())
    }else if(parent){
      parent.updateMatrixWorld(true)
      world.premultiply(parent.matrixWorld.clone().invert())
    }
    world.decompose(item.renderAnchor.position,item.renderAnchor.quaternion,item.renderAnchor.scale)
    item.renderAnchor.updateMatrixWorld(true)
  }
  const bounded=value=>typeof value==='string'?value.slice(0,120):null
  function emitObservation(type,detail={}){
    safeCallback(onObservation,{type,detail:{...detail}})
  }
  function observeRawTarget(kind,event,expectedName){
    // Internal geometry-driven calls have no DOM event. They are render recovery,
    // not another recognizer acquisition. Preserve every actual duplicate callback.
    if(!event || disposed || (!active && !starting) || lastReportedErrorCode)return
    const name=event.detail?.name || expectedName
    if(!name || (expectedName && name!==expectedName) || !findTarget(name))return
    const type=kind==='imageFound' || kind==='namedFound'?'target-found'
      :kind==='imageLost' || kind==='namedLost'?'target-lost':null
    if(type)emitObservation(type,{target:name,reason:kind})
  }
  function observe(kind,event,expectedName){
    observeRawTarget(kind,event,expectedName)
    eventCounts[kind]=Math.min(1000000000,eventCounts[kind]+1)
    const detail=event?.detail
    lastEvent={kind,name:bounded(detail?.name),keys:detail && typeof detail==='object'?Object.keys(detail).slice(0,16).map(key=>key.slice(0,60)):[]}
    if(['imageFound','imageUpdated','imageLost'].includes(kind))lastRawImageEvent={...lastEvent,keys:[...lastEvent.keys]}
    if(kind==='imageFound' || kind==='namedGeometry'){
      const geometry=detail?.geometry && typeof detail.geometry==='object'?detail.geometry:detail
      const number=value=>typeof value==='number' && Number.isFinite(value)?value:null
      lastGeometry={scaledWidth:number(geometry?.scaledWidth),scaledHeight:number(geometry?.scaledHeight),
        width:number(geometry?.width),height:number(geometry?.height),valid:!!readGeometry(detail)}
    }
  }
  function getDiagnostics(){
    const selected=findTarget(focusedTargetName || lastFocusedTargetName) || primary()
    const declared=name=>scanningTargets.some(target=>target.name===name)
    return {state:currentState,active,starting,ready,disposed,
      worldTracking:worldTrackingEnabled,worldTrackingStatus,worldTrackingValid,
      activeTarget:focusedTargetName,lastActiveTarget:lastFocusedTargetName,targetCount:1+extraTargets.length,
      lossPending:!!pendingLoss,stabilization:{enabled:true,lagMaxTargetWidth:.015,lagMaxRotationDegrees:1.5},
      nativePlanarPose:nativePlanarPose?.diagnostics() || {enabled:false},
      primaryTarget:bounded(targetManifest?.compiledTargetName),
      targets:allTargets().map(item=>({name:item.manifest?.compiledTargetName,targetId:item.manifest?.candidateId,
        found:item.found,geometryApplied:item.geometryApplied,visible:focusedTargetName===item.manifest?.compiledTargetName && !!contentRoot(item)?.visible,
        waitingForGeometry:item.found && !item.geometryApplied,poseUpdates:item.pose.updates,poseResets:item.pose.resets,declared:declared(item.manifest?.compiledTargetName)})),
      expectedTarget:bounded(selected.manifest?.compiledTargetName),trackingImagePath:bounded(selected.manifest?.trackingImagePath),
      targetFound:selected.found,geometryApplied:selected.geometryApplied,
      pendingGeometry:!!(selected.manifest===targetManifest?pendingGeometry:selected.pendingGeometry),
      rootPresent:!!contentRoot(selected),rootVisible:!!contentRoot(selected)?.visible,
      waitingForGeometry:selected.found && !selected.geometryApplied,lastErrorCode:lastReportedErrorCode,
      lightingInstalled,pixelModuleInstalled,eventCounts:{...eventCounts},
      colorMatch:lightingModule?.getDiagnostics?.() || {status:'not-measured',reason:'lighting-module-inactive'},
      coverage:coverageArbiter?{enabled:true,...coverageArbiter.diagnostics(coverageNow()),canonicalRootId:targetManifest?.candidateId}: {enabled:false},
      lastEvent:lastEvent?{...lastEvent,keys:[...lastEvent.keys]}:null,
      lastRawImageEvent:lastRawImageEvent?{...lastRawImageEvent,keys:[...lastRawImageEvent.keys]}:null,
      expectedTargetDeclared:declared(selected.manifest?.compiledTargetName),
      allTargetsDeclared:allTargets().every(item=>declared(item.manifest?.compiledTargetName)),
      targetLoadPending:targetLoadTimer!==null,cameraHasVideo,
      scanningTargets:scanningTargets.map(target=>({...target})),
      targetImageLoad:scanningDeclarationObserved?'ENGINE_SCANNING_DECLARATION_OBSERVED':'NOT_OBSERVED',
      lastCameraStatus:lastCameraStatus?{...lastCameraStatus}:null,lastGeometry:lastGeometry?{...lastGeometry}:null}
  }

  function cancelTargetLoadWatch(){
    targetLoadWatchEpoch++
    if(targetLoadTimer!==null)clearTimeout(targetLoadTimer)
    targetLoadTimer=null
  }
  function targetsDeclared(){
    return allTargets().every(item=>scanningTargets.some(target=>target.name===item.manifest?.compiledTargetName))
  }
  function observeSearchReady(){
    if(searchObserved || disposed || (!active && !starting) || lastReportedErrorCode ||
      !cameraHasVideo || !scanningDeclarationObserved || !targetsDeclared())return
    searchObserved=true
    emitObservation('search-started',{reason:'camera-video-and-engine-scanning-declaration'})
  }
  function watchTargetLoading(){
    // Permission prompts can remain open indefinitely. Count only actual target
    // loading after the camera has video, and never extend a stalled load on
    // repeated loading events.
    if(disposed || (!active && !starting) || !cameraHasVideo || !targetLoadingObserved ||
      targetsDeclared() || targetLoadTimer!==null)return
    const watchEpoch=targetLoadWatchEpoch
    targetLoadTimer=setTimeout(()=>{
      if(watchEpoch!==targetLoadWatchEpoch)return
      targetLoadTimer=null
      if(disposed || (!active && !starting) || targetsDeclared())return
      reportError(TRACKING_ERROR_CODES.ASSET_LOAD_FAILED,
        'Artwork recognition could not finish loading. Check your connection, then retry.',true)
    },TARGET_LOAD_TIMEOUT_MS)
  }

  function removeLighting() {
    const engine=typeof window!=='undefined' && window.XR8
    try{if(lightingInstalled)engine?.removeCameraPipelineModule?.('steampunk-camera-lighting')}catch(error){}
    try{if(pixelModuleInstalled)engine?.removeCameraPipelineModule?.('camerapixelarray')}catch(error){}
    lightingInstalled=false;pixelModuleInstalled=false;lightingModule=null
  }
  function removeWorldObservation(){
    worldObservationGeneration++
    const engine=typeof window!=='undefined' && window.XR8
    try{if(worldObservationInstalled)engine?.removeCameraPipelineModule?.('steampunk-world-observation')}catch(error){}
    worldObservationInstalled=false
    worldTrackingStatus='UNKNOWN';worldTrackingValid=null
  }
  function installWorldObservation(engine){
    if(!worldTrackingEnabled || worldObservationInstalled || !engine.addCameraPipelineModule)return
    const generation=++worldObservationGeneration
    engine.addCameraPipelineModule({name:'steampunk-world-observation',onUpdate({processCpuResult}={}){
      if(generation!==worldObservationGeneration || disposed || !active || lastReportedErrorCode)return
      const reality=processCpuResult?.reality
      // The pinned binary returns these strings from XrTrackingState. A pose by
      // itself (also present in image-only mode) cannot establish world validity.
      const status=reality?.trackingStatus
      if(!['NORMAL','LIMITED','NOT_AVAILABLE','UNSPECIFIED'].includes(status)){
        worldTrackingStatus='UNKNOWN';worldTrackingValid=null;return
      }
      const position=reality.position,rotation=reality.rotation
      const poseFinite=position && rotation &&
        ['x','y','z'].every(key=>Number.isFinite(position[key])) &&
        ['x','y','z','w'].every(key=>Number.isFinite(rotation[key])) &&
        rotation.x**2+rotation.y**2+rotation.z**2+rotation.w**2>0
      const valid=status==='NORMAL' && !!poseFinite
      const changed=worldTrackingValid!==valid
      worldTrackingStatus=status;worldTrackingValid=valid
      if(changed)emitObservation(valid?'world-tracking-valid':'world-tracking-invalid',{
        reason:bounded(reality.trackingReason) || (status==='NORMAL' && !poseFinite?'NORMAL-with-invalid-pose':status),
        worldTrackingValid:valid,
      })
    }})
    worldObservationInstalled=true
  }

  function cancelStartup() {
    if (startupController) startupController.abort()
    startupController = null
  }

  if (sceneEl && typeof sceneEl.removeAttribute === 'function') {
    try {
      sceneEl.removeAttribute('xrweb')
    } catch (error) {}
  }

  function emitState(state,selected,metadata={}) {
    if (disposed) return
    currentState = state
    safeCallback(onState, {
      state,
      ...metadata,
      root: state === TRACKING_STATES.TRACKED ? (selected?.root || root) : null,
      targetId: ready ? (selected?.manifest || targetManifest)?.candidateId : null,
      manifest: ready ? (selected?.manifest || targetManifest) : null,
    })
  }

  function reportError(code, message, retryable) {
    if (disposed) return
    if (lastReportedErrorCode === code) return
    lastReportedErrorCode = code
    // A failed session stays failed until an explicit start/retry. Late target
    // events and a still-pending startup must not turn the error into tracking.
    epoch++
    cancelTargetLoadWatch()
    clearTransientLoss();resetMatching()
    cancelStartup()
    active = false
    starting = false
    targetFound = false
    if (root) root.visible = false
    hideTargets(true)
    enqueue(doStop)
    safeCallback(onError, {
      code,
      message: message || ERROR_MESSAGES[code] || ERROR_MESSAGES.ENGINE_FAILED,
      retryable: retryable === true,
    })
  }

  function transformPanel(panelRoot,manifest,geometry){
    const crop = getCropGeometry(manifest)
    if (!crop) return
    const {cx, cy, cw, ch, panelWidth, panelHeight} = crop
    const width = geometry.width
    const scale = width * panelWidth / cw
    const baseX = width * (panelWidth / 2 - cx - cw / 2) / cw
    const baseY = width * (cy + ch / 2 - panelHeight / 2) / cw
    const calibration = readCalibration(manifest)
    const signedBaseX = calibration.mirrorX ? -baseX : baseX
    const cos = Math.cos(calibration.rotationRadians)
    const sin = Math.sin(calibration.rotationRadians)
    const rotatedX = signedBaseX * cos - baseY * sin
    const rotatedY = signedBaseX * sin + baseY * cos
    const x = rotatedX + calibration.offsetPanelX * scale
    const y = rotatedY + calibration.offsetPanelY * scale

    panelRoot.scale.set(calibration.mirrorX ? -scale : scale, scale, scale)
    panelRoot.position.set(x, y, 0)
    panelRoot.rotation.set(0, 0, calibration.rotationRadians)
    panelRoot.userData.cropToPanelApplied = true
    panelRoot.userData.scaledCropWidth = width
    panelRoot.userData.scaledCropHeight = geometry.height
    panelRoot.userData.panelScale = scale
    return crop
  }
  function applyExtraGeometry(item,geometry,allowSelection=true){
    if(item.geometryApplied || !geometry)return
    if(!item.root){item.pendingGeometry=geometry;return}
    if(!transformPanel(item.root,item.manifest,geometry))return
    if(item.rawRoot)transformPanel(item.rawRoot,item.manifest,geometry)
    item.geometryApplied=true;item.pendingGeometry=null;item.geometry=geometry
    if(allowSelection && item.found)selectTarget(item)
  }
  function applyGeometry(geometry,allowSelection=true,refresh=false) {
    if ((geometryApplied && !refresh) || !geometry) return
    if (!root) { pendingGeometry = geometry; return }
    const crop=coverageEnabled && focusedTargetName && focusedTargetName!==targetManifest.compiledTargetName
      ? getCropGeometry(targetManifest) : transformPanel(root,targetManifest,geometry)
    if(primaryRawRoot)transformPanel(primaryRawRoot,targetManifest,geometry)
    if(!crop)return
    const {panelWidth,panelHeight}=crop
    geometryApplied = true
    primaryGeometry=geometry
    pendingGeometry = null
    if (!debugGroup && new URLSearchParams(window.location.search).has('debug')) {
      const T = window.AFRAME.THREE
      debugGroup = new T.Group()
      const h = panelHeight / panelWidth
      const points = [[-.5,h/2],[.5,h/2],[.5,-h/2],[-.5,-h/2],[-.5,h/2]]
      const geometry = new T.BufferGeometry().setFromPoints(points.map(([x,y]) => new T.Vector3(x,y,.01)))
      debugGroup.add(new T.Line(geometry,new T.LineBasicMaterial({color:0x00ffff})))
      points.slice(0,4).forEach(([x,y],i) => {
        const canvas = documentRef.createElement('canvas'); canvas.width=128;canvas.height=64
        const ctx=canvas.getContext('2d');ctx.fillStyle='#00ffff';ctx.font='bold 40px sans-serif';ctx.fillText(['TL','TR','BR','BL'][i],8,46)
        const sprite=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(canvas),depthTest:false}))
        sprite.position.set(x,y,.02);sprite.scale.set(.1,.05,1);debugGroup.add(sprite)
      })
      root.add(debugGroup)
    }
    if (allowSelection && active && targetFound) onTargetFound()
  }

  function acceptPrimaryPose(detail){
    if(!active || disposed || lastReportedErrorCode)return
    const accepted=nativePlanarPose.observe(detail,readGeometry(detail))
    if(!accepted)return
    const local=accepted.local
    if(!primaryGeometry || Math.max(Math.abs(local.width/primaryGeometry.width-1),Math.abs(local.height/primaryGeometry.height-1))>.005){
      applyGeometry(local,false,true)
    }
    targetFound=true
    selectTarget(primary())
  }

  function onSceneImageFound(event) {
    observe('imageFound',event)
    if (disposed || (!active && !starting) || !targetManifest) return
    const detail = event && event.detail
    if (!detail)return
    if(detail.name!==targetManifest.compiledTargetName){
      const item=extraTargets.find(item=>item.manifest?.compiledTargetName===detail.name)
      if(item)applyExtraGeometry(item,readGeometry(detail))
      return
    }
    if(nativePlanarPose){acceptPrimaryPose(detail);return}
    const geometry = readGeometry(detail)
    if (geometry) applyGeometry(geometry)
  }

  function onTargetGeometry(event) {
    observe('namedGeometry',event)
    if (disposed || (!active && !starting)) return
    const detail = event && event.detail
    if (detail && detail.name && detail.name !== targetManifest.compiledTargetName) return
    if(nativePlanarPose)return
    const geometry = readGeometry(detail)
    if (geometry) applyGeometry(geometry)
  }

  function onTargetFound(event) {
    observe('namedFound',event,targetManifest.compiledTargetName)
    if(event?.detail?.name && event.detail.name!==targetManifest.compiledTargetName)return
    if (disposed || !active || lastReportedErrorCode) return
    if(nativePlanarPose)return
    targetFound = true
    if (!geometryApplied) return
    selectTarget(primary())
  }

  function onTargetLost(event) {
    observe('namedLost',event,targetManifest.compiledTargetName)
    if(event?.detail?.name && event.detail.name!==targetManifest.compiledTargetName)return
    if (disposed || !active || lastReportedErrorCode) return
    nativePlanarPose?.reset()
    targetFound = false
    lostTarget(primary())
  }

  function onCameraStatus(event) {
    observe('cameraStatus',event)
    lastCameraStatus={status:bounded(event?.detail?.status),reason:bounded(event?.detail?.reason)}
    if (disposed || (!active && !starting)) return
    const detail = event && event.detail ? event.detail : {}
    const reason = String(detail.reason || '').toUpperCase()
    const status = String(detail.status || '').toUpperCase()
    if(status==='HASVIDEO' || status==='HAS_VIDEO'){
      if(!cameraHasVideo)emitObservation('camera-ready',{reason:status})
      cameraHasVideo=true;watchTargetLoading();observeSearchReady()
    }

    if (reason === 'DENY_CAMERA' || reason === 'DENIED' || reason === 'PERMISSION_DENIED' ||
      status === 'DENIED' || status === 'PERMISSION_DENIED') {
      reportError(TRACKING_ERROR_CODES.CAMERA_DENIED, ERROR_MESSAGES.CAMERA_DENIED, true)
      return
    }

    if (reason === 'NO_CAMERA' || reason === 'NOT_FOUND' || reason === 'CAMERA_UNAVAILABLE' ||
      status === 'FAILED' || status === 'ERROR') {
      reportError(TRACKING_ERROR_CODES.CAMERA_UNAVAILABLE, ERROR_MESSAGES.CAMERA_UNAVAILABLE, true)
    }
  }

  function onRealityError(event) {
    observe('runtimeError',event)
    if (disposed || (!active && !starting)) return
    const error = event && event.detail ? event.detail.error : null
    const raw = error && typeof error === 'object' ? (error.message || error.name) : error
    const message = raw ? String(raw) : ERROR_MESSAGES.ENGINE_FAILED
    reportError(classifyRuntimeError(message), message, true)
  }

  function ensureSceneListeners() {
    if (sceneListenersAttached || !sceneEl || typeof sceneEl.addEventListener !== 'function') return
    sceneEl.addEventListener('xrimagefound', onSceneImageFound)
    sceneEl.addEventListener('xrimagescanning', onSceneImageScanning)
    sceneEl.addEventListener('xrimageloading', onSceneImageLoading)
    sceneEl.addEventListener('xrimageupdated', onSceneImageUpdated)
    sceneEl.addEventListener('xrimagelost', onSceneImageLost)
    sceneEl.addEventListener('camerastatuschange', onCameraStatus)
    sceneEl.addEventListener('realityerror', onRealityError)
    sceneListenersAttached = true
  }
  function setFound(item,found){
    if(item.manifest===targetManifest)targetFound=found
    else item.found=found
  }
  function onSceneImageUpdated(event){
    observe('imageUpdated',event)
    if(disposed || !active || lastReportedErrorCode)return
    const item=findTarget(event?.detail?.name)
    if(!item)return
    if(nativePlanarPose && item.manifest===targetManifest){acceptPrimaryPose(event.detail);return}
    // XRExtras updates target pose on every frame, without another named-found
    // event. Recover missed acquisition, but background updates must not steal
    // focus from the current wall or alternate experiences every frame.
    setFound(item,true)
    const geometry=readGeometry(event.detail)
    if(item.manifest===targetManifest){if(geometry)applyGeometry(geometry,false)}
    else if(geometry)applyExtraGeometry(item,geometry,false)
    if(isCoverage(item))coverageArbiter?.observe(item.manifest.compiledTargetName,{now:coverageNow(),usable:item.manifest===targetManifest?geometryApplied:item.geometryApplied})
    if(!focusedTargetName || focusedTargetName===item.manifest.compiledTargetName){
      selectTarget(findTarget(item.manifest.compiledTargetName))
    }
  }
  function onSceneImageLost(event){
    observe('imageLost',event)
    if(disposed || !active || lastReportedErrorCode)return
    const item=findTarget(event?.detail?.name)
    if(!item)return
    if(item.manifest===targetManifest)nativePlanarPose?.reset()
    setFound(item,false)
    lostTarget(findTarget(item.manifest.compiledTargetName))
  }
  function onSceneImageLoading(event){
    observe('imageLoading',event)
    if(disposed || (!active && !starting))return
    targetLoadingObserved=true
    watchTargetLoading()
  }
  function onSceneImageScanning(event){
    observe('imageScanning',event)
    if(disposed || (!active && !starting))return
    scanningDeclarationObserved=true
    const targets=Array.isArray(event?.detail?.imageTargets)?event.detail.imageTargets:[]
    scanningTargets=targets.slice(0,32).map(target=>({name:bounded(target?.name),type:bounded(target?.type),validGeometry:!!readGeometry(target)}))
    if(targetsDeclared())cancelTargetLoadWatch()
    observeSearchReady()
  }

  async function ensureExtraTargets(signal){
    for(const item of extraTargets){
      if(item.element){if(item.element.parentNode!==sceneEl)sceneEl.appendChild(item.element);continue}
      const element=documentRef.createElement('a-entity')
      item.handlers={
        geometry:event=>{observe('namedGeometry',event);if(disposed || (!active && !starting))return;if(event.detail?.name && event.detail.name!==item.manifest.compiledTargetName)return;applyExtraGeometry(item,readGeometry(event.detail))},
        found:event=>{observe('namedFound',event,item.manifest.compiledTargetName);if(event?.detail?.name && event.detail.name!==item.manifest.compiledTargetName)return;if(disposed || !active || lastReportedErrorCode)return;item.found=true;selectTarget(item)},
        lost:event=>{observe('namedLost',event,item.manifest.compiledTargetName);if(event?.detail?.name && event.detail.name!==item.manifest.compiledTargetName)return;if(disposed || !active || lastReportedErrorCode)return;item.found=false;lostTarget(item)},
      }
      element.setAttribute(TARGET_COMPONENT,{name:item.manifest.compiledTargetName})
      element.addEventListener('xrextrasimagegeometry',item.handlers.geometry)
      element.addEventListener('xrextrasfound',item.handlers.found)
      element.addEventListener('xrextraslost',item.handlers.lost)
      sceneEl.appendChild(element)
      item.element=element
      try{
        await waitForCondition(()=>element.hasLoaded,ENTITY_LOAD_TIMEOUT_MS,'named target entity load',signal)
        if(signal.aborted)throw new Error('Target creation canceled')
        if(!element.components?.[TARGET_COMPONENT])throw new Error('Named target component did not initialise.')
        const group=new window.AFRAME.THREE.Group(),crop=getCropGeometry(item.manifest)
        group.name='canonical-panel-root-'+item.manifest.candidateId;group.visible=false
        group.userData.targetId=item.manifest.candidateId
        group.userData.panelImagePx=item.manifest.panelImagePx.slice();group.userData.sourceCropPx=item.manifest.sourceCropPx.slice()
        group.userData.panelWidth=1;group.userData.panelHeight=crop.panelHeight/crop.panelWidth;group.userData.cropToPanelApplied=false
        const anchors=createAnchors(element,group,item.manifest)
        item.rawRoot=anchors.rawRoot;item.renderAnchor=anchors.renderAnchor;item.root=group
        if(item.pendingGeometry)applyExtraGeometry(item,item.pendingGeometry)
      }catch(error){
        element.removeEventListener('xrextrasimagegeometry',item.handlers.geometry)
        element.removeEventListener('xrextrasfound',item.handlers.found)
        element.removeEventListener('xrextraslost',item.handlers.lost)
        element.remove();item.element=null;item.root=null;item.handlers=null;throw error
      }
    }
  }

  async function ensureTarget(signal) {
    if (targetEl) {
      if (targetEl.parentNode !== sceneEl) sceneEl.appendChild(targetEl)
      return
    }
    if (typeof window === 'undefined' || !window.AFRAME || !window.AFRAME.THREE) {
      throw new Error('A-Frame THREE instance is unavailable.')
    }
    const AFRAME = window.AFRAME
    await waitForCondition(
      () => AFRAME.components && AFRAME.components[TARGET_COMPONENT],
      XREXTRAS_LOAD_TIMEOUT_MS,
      'xrextras named image target registration',
      signal,
    )

    let element = null
    let group = null
    try {
      element = documentRef.createElement('a-entity')
      element.setAttribute(TARGET_COMPONENT, {name: targetManifest.compiledTargetName})
      element.addEventListener('xrextrasimagegeometry', onTargetGeometry)
      element.addEventListener('xrextrasfound', onTargetFound)
      element.addEventListener('xrextraslost', onTargetLost)
      sceneEl.appendChild(element)

      await waitForCondition(() => element.hasLoaded, ENTITY_LOAD_TIMEOUT_MS, 'named target entity load', signal)
      if (signal.aborted) throw new Error('Target creation canceled')
      if (!element.components || !element.components[TARGET_COMPONENT]) {
        throw new Error('xrextras named image target component did not initialise.')
      }

      group = new AFRAME.THREE.Group()
      const crop = getCropGeometry(targetManifest)
      group.name = 'canonical-full-panel-root'
      group.visible = false
      group.userData.targetId = targetManifest.candidateId
      group.userData.panelImagePx = targetManifest.panelImagePx.slice()
      group.userData.sourceCropPx = targetManifest.sourceCropPx.slice()
      group.userData.panelWidth = 1
      group.userData.panelHeight = crop.panelHeight / crop.panelWidth
      group.userData.cropToPanelApplied = false
      const anchors=createAnchors(element,group,targetManifest)
      primaryRawRoot=anchors.rawRoot;primaryRenderAnchor=anchors.renderAnchor

      targetEl = element
      root = group
      if (pendingGeometry) applyGeometry(pendingGeometry)
    } catch (error) {
      if (group && group.parent) group.parent.remove(group)
      if (element) {
        element.removeEventListener('xrextrasimagegeometry', onTargetGeometry)
        element.removeEventListener('xrextrasfound', onTargetFound)
        element.removeEventListener('xrextraslost', onTargetLost)
        if (element.parentNode) element.parentNode.removeChild(element)
      }
      pendingGeometry = null
      throw error
    }
  }

  function captureTrackingFrame({frameStartResult={},processGpuResult,processCpuResult,canvasWidth,canvasHeight}={}){
    const item=findTarget(focusedTargetName),reality=processCpuResult?.reality
    if(item?.manifest===targetManifest && nativePlanarPose?.alignmentReady()===false)return null
    if(!active || disposed || !item?.found || !item.rawRoot || !item.geometryApplied || !reality?.intrinsics ||
      reality.intrinsics.length!==16 || !reality.position || !reality.rotation)return null
    const width=sceneEl.canvas?.width || canvasWidth,height=sceneEl.canvas?.height || canvasHeight
    const sourceWidth=frameStartResult.textureWidth,sourceHeight=frameStartResult.textureHeight
    if(!(width>0 && height>0 && sourceWidth>0 && sourceHeight>0))return null
    let viewport=processGpuResult?.gltexturerenderer?.viewport
    if(!viewport || !(viewport.width>0 && viewport.height>0)){
      // Exact engine helper and actual drawing-buffer/source texture dimensions:
      // the same path used by native AFrame, never CSS/handwritten crop math.
      viewport=window.XR8?.GlTextureRenderer?.fillTextureViewport?.(sourceWidth,sourceHeight,width,height)
    }
    if(!viewport || !['offsetX','offsetY','width','height'].every(key=>Number.isFinite(viewport[key])) || viewport.width<=0 || viewport.height<=0)return null
    const T=window.AFRAME.THREE,position=new T.Vector3(reality.position.x,reality.position.y,reality.position.z)
    const rotation=new T.Quaternion(reality.rotation.x,reality.rotation.y,reality.rotation.z,reality.rotation.w)
    const cameraWorld=new T.Matrix4().compose(position,rotation,new T.Vector3(1,1,1))
    sceneEl.object3D.updateMatrixWorld(true);cameraWorld.premultiply(sceneEl.object3D.matrixWorld)
    const projection=new T.Matrix4().fromArray(reality.intrinsics)
    const viewProjection=projection.multiply(cameraWorld.invert())
    item.rawRoot.updateWorldMatrix?.(true,false);item.rawRoot.updateMatrixWorld(true)
    const panelMatrix=item.rawRoot.matrixWorld.elements.slice(),viewProjectionMatrix=viewProjection.elements.slice()
    if(!panelMatrix.every(Number.isFinite) || !viewProjectionMatrix.every(Number.isFinite))return null
    return {candidateId:item.manifest.candidateId,wallId:item.manifest.wallId,targetName:item.manifest.compiledTargetName,
      generation:matchingGeneration,panelAspect:item.manifest.panelImagePx[1]/item.manifest.panelImagePx[0],
      panelMatrix,viewProjectionMatrix,viewport:{...viewport},canvasWidth:width,canvasHeight:height,sourceWidth,sourceHeight,poseStable:true}
  }

  function configureEngine() {
    if (typeof window === 'undefined' || !window.XR8 || !window.XR8.XrController) {
      throw new Error('XR8.XrController is unavailable.')
    }
    if (typeof window.XR8.XrController.configure !== 'function') {
      throw new Error('XR8.XrController.configure is unavailable.')
    }
    window.XR8.XrController.configure({disableWorldTracking:!worldTrackingEnabled,
      imageTargetData: [compiledTarget,...extraTargets.map(item=>item.compiledTarget)]})
    const engine=window.XR8
    installWorldObservation(engine)
    if(onLighting && !lightingInstalled && engine.addCameraPipelineModule){
      try {
        if(engine.CameraPixelArray?.pipelineModule){
          engine.addCameraPipelineModule(engine.CameraPixelArray.pipelineModule({luminance:false,maxDimension:64}))
          pixelModuleInstalled=true
        }
        lightingModule=createCameraLightingModule({getTrackingFrame:captureTrackingFrame,onLighting:sample=>{
          if(!active || disposed)return
          const selected=findTarget(focusedTargetName)
          if(sample.source==='tracked-wall-reference' && (!selected || sample.candidateId!==selected.manifest.candidateId ||
            sample.wallId!==selected.manifest.wallId || sample.targetName!==selected.manifest.compiledTargetName))return
          onLighting(sample)
        }})
        engine.addCameraPipelineModule(lightingModule);lightingInstalled=true
      } catch(error) { removeLighting() }
    }
  }

  async function stopRuntime() {
    clearTransientLoss();resetMatching()
    cancelTargetLoadWatch()
    cameraHasVideo=false
    active = false
    starting = false
    hideTargets(true)
    removeLighting()
    removeWorldObservation()
    if (!sceneEl) return
    try {
      sceneEl.removeAttribute('xrweb')
    } catch (error) {}
    if (typeof window !== 'undefined' && window.XR8 && typeof window.XR8.stop === 'function') {
      try {
        await Promise.resolve(window.XR8.stop())
      } catch (error) {}
    }
    try {
      sceneEl.removeAttribute('xrconfig')
    } catch (error) {}
  }

  async function doStart(token) {
    const canceled = () => disposed || token !== epoch
    if (canceled()) return
    if (active) {
      if (!lastReportedErrorCode) return
      await stopRuntime()
    }
    if (canceled()) return
    startupController = new AbortController()
    const signal = startupController.signal
    starting = true

    lastReportedErrorCode = null
    clearTransientLoss();resetMatching()
    cancelTargetLoadWatch()
    cameraHasVideo=false;targetLoadingObserved=false;searchObserved=false
    scanningTargets=[]
    scanningDeclarationObserved=false
    targetFound = false
    if (root) root.visible = false
    hideTargets(true)
    emitState(TRACKING_STATES.LOADING)

    if (isInsecureOrigin()) {
      reportError(TRACKING_ERROR_CODES.INSECURE_ORIGIN, ERROR_MESSAGES.INSECURE_ORIGIN, false)
      return
    }
    if (!sceneEl || typeof sceneEl.setAttribute !== 'function' || typeof window === 'undefined') {
      reportError(TRACKING_ERROR_CODES.ENGINE_FAILED, ERROR_MESSAGES.ENGINE_FAILED, true)
      return
    }

    const names=allTargets().map(item=>item.manifest?.compiledTargetName)
    const ids=allTargets().map(item=>item.manifest?.candidateId)
    const problem = allTargets().map(item=>manifestProblem(item.manifest,item.compiledTarget)).find(Boolean) ||
      (coverageEnabled && (!coverageArbiter || extraTargets.filter(item=>item.coverage).some(item=>item.manifest?.wallId!==targetManifest?.wallId ||
        item.manifest?.panelImagePx?.join(',')!==targetManifest?.panelImagePx?.join(',')))?'Coverage references must describe the same full artwork.':null) ||
      (new Set(names).size!==names.length?'Duplicate tracking target names.':null) ||
      (new Set(ids).size!==ids.length?'Duplicate tracking target identities.':null)
    if (problem) {
      reportError(TRACKING_ERROR_CODES.ASSET_LOAD_FAILED, problem, true)
      return
    }

    try {
      await waitForCondition(() => sceneEl.hasLoaded, SCENE_LOAD_TIMEOUT_MS, 'scene load', signal)
      if (canceled()) return
      await waitForCondition(
        () => window.XR8 && window.XR8.XrController && window.AFRAME && window.AFRAME.components && window.AFRAME.components.xrweb,
        ENGINE_LOAD_TIMEOUT_MS,
        'XR engine load',
        signal,
      )
      if (canceled()) return
      ensureSceneListeners()
      await ensureTarget(signal)
      await ensureExtraTargets(signal)
      if (canceled()) return
      ready = true
      configureEngine()
    } catch (error) {
      if (canceled()) return
      reportError(
        TRACKING_ERROR_CODES.ENGINE_FAILED,
        messageFrom(error, ERROR_MESSAGES.ENGINE_FAILED),
        true,
      )
      return
    }

    if (canceled()) return

    starting = false
    startupController = null
    active = true
    if(observationPaused){observationPaused=false;emitObservation('tracking-resumed',{reason:'explicit-start-after-hidden'})}
    try {
      const replay=desktopReplay===true?'; allowedDevices: any; disableDesktopCameraControls: true':''
      sceneEl.setAttribute('xrweb', `disableWorldTracking: ${!worldTrackingEnabled}${replay}`)
    } catch (error) {
      if (canceled()) return
      active = false
      reportError(
        TRACKING_ERROR_CODES.ENGINE_FAILED,
        messageFrom(error, ERROR_MESSAGES.ENGINE_FAILED),
        true,
      )
      return
    }

    if (canceled() || lastReportedErrorCode) return
    if (documentRef && documentRef.visibilityState === 'hidden') {
      observationPaused=true;emitObservation('tracking-paused',{reason:'document-hidden'})
      await stopRuntime()
      emitState(TRACKING_STATES.PAUSED)
      return
    }

    if (!focusedTargetName) emitState(TRACKING_STATES.SEARCHING)
  }

  async function doStop() {
    await stopRuntime()
    targetFound = false
    if (root) root.visible = false
  }

  async function doDispose() {
    await stopRuntime()
    if (debugGroup) {
      debugGroup.traverse(o => { if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()} })
      debugGroup = null
    }

    if (documentRef && typeof documentRef.removeEventListener === 'function') {
      documentRef.removeEventListener('visibilitychange', onVisibilityChange)
    }
    if (sceneEl && typeof sceneEl.removeEventListener === 'function') {
      sceneEl.removeEventListener('xrimagefound', onSceneImageFound)
      sceneEl.removeEventListener('xrimagescanning', onSceneImageScanning)
      sceneEl.removeEventListener('xrimageloading', onSceneImageLoading)
      sceneEl.removeEventListener('xrimageupdated', onSceneImageUpdated)
      sceneEl.removeEventListener('xrimagelost', onSceneImageLost)
      sceneEl.removeEventListener('camerastatuschange', onCameraStatus)
      sceneEl.removeEventListener('realityerror', onRealityError)
    }
    sceneListenersAttached = false

    if (targetEl) {
      targetEl.removeEventListener('xrextrasimagegeometry', onTargetGeometry)
      targetEl.removeEventListener('xrextrasfound', onTargetFound)
      targetEl.removeEventListener('xrextraslost', onTargetLost)
    }
    if (root && root.parent) root.parent.remove(root)
    primaryRawRoot?.removeFromParent();primaryRenderAnchor?.removeFromParent()
    primaryRawRoot=null;primaryRenderAnchor=null;primaryPose.valid=false
    if (targetEl && targetEl.parentNode) targetEl.parentNode.removeChild(targetEl)
    for(const item of extraTargets){
      if(item.element){
        item.element.removeEventListener('xrextrasimagegeometry',item.handlers.geometry)
        item.element.removeEventListener('xrextrasfound',item.handlers.found)
        item.element.removeEventListener('xrextraslost',item.handlers.lost)
        item.element.remove()
      }
      item.root?.removeFromParent();item.rawRoot?.removeFromParent();item.renderAnchor?.removeFromParent();item.rawRoot=null;item.renderAnchor=null;item.pose.valid=false;item.element=null;item.root=null;item.handlers=null;item.pendingGeometry=null;item.geometryApplied=false;item.found=false
    }

    targetEl = null
    root = null
    ready = false
    targetFound = false
    geometryApplied = false
    pendingGeometry = null
    currentState = null
    active = false
    hideTargets(true)
  }

  function onVisibilityChange() {
    if (disposed || !documentRef || documentRef.visibilityState !== 'hidden') return
    if (!active && !starting) return
    observationPaused=true;emitObservation('tracking-paused',{reason:'document-hidden'})
    epoch++
    cancelTargetLoadWatch()
    clearTransientLoss();resetMatching()
    cancelStartup()
    starting = false
    active = false
    if (root) root.visible = false
    hideTargets(true)
    enqueue(async () => {
      if (disposed) return
      await stopRuntime()
      targetFound = false
      if (root) root.visible = false
      if (!lastReportedErrorCode && currentState !== TRACKING_STATES.PAUSED) {
        emitState(TRACKING_STATES.PAUSED)
      }
    })
  }

  function enqueue(task) {
    const run = queue.then(task, task)
    queue = run.then(
      () => undefined,
      (error) => {
        reportError(
          TRACKING_ERROR_CODES.ENGINE_FAILED,
          messageFrom(error, ERROR_MESSAGES.ENGINE_FAILED),
          true,
        )
      },
    )
    return queue
  }

  function start() {
    if (disposed) return Promise.resolve()
    cancelStartup()
    const token = ++epoch
    return enqueue(() => doStart(token))
  }

  function retry() {
    if (disposed) return Promise.resolve()
    cancelStartup()
    const token = ++epoch
    return enqueue(async () => {
      await doStop()
      await doStart(token)
    })
  }

  function stop() {
    if (disposed) return Promise.resolve()
    if(active || starting || observationPaused)emitObservation('tracking-stopped',{reason:'explicit-stop'})
    observationPaused=false
    epoch++
    cancelTargetLoadWatch()
    clearTransientLoss();resetMatching()
    cancelStartup()
    starting = false
    active = false
    targetFound = false
    if (root) root.visible = false
    hideTargets(true)
    return enqueue(doStop)
  }

  function dispose() {
    if (disposed) return Promise.resolve()
    if(active || starting || observationPaused)emitObservation('tracking-stopped',{reason:'dispose'})
    observationPaused=false
    epoch++
    cancelTargetLoadWatch()
    clearTransientLoss();resetMatching()
    cancelStartup()
    disposed = true
    if (root) root.visible = false
    hideTargets(true)
    return enqueue(doDispose)
  }

  if (documentRef && typeof documentRef.addEventListener === 'function') {
    documentRef.addEventListener('visibilitychange', onVisibilityChange)
  }

  return {start, retry, stop, dispose, update, getDiagnostics,
    alignmentReady:()=>!nativePlanarPose || nativePlanarPose.alignmentReady()}
}

;// ../../../../../../../App/src/tracking/native-planar-pose.js
// Native planar observations for the optional Garage pose guard.
const finite=Number.isFinite
const TOO_FAR=.25, TOO_ROTATED=.45, TOO_RESCALED=.18
const CONFIRM_WINDOW_MS=120, MIN_CONFIRM_GAP_MS=8, MAX_UNCONFIRMED_MS=140

function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)}
function angularDistance(a,b){
  return 2*Math.acos(Math.min(1,Math.abs(a.x*b.x+a.y*b.y+a.z*b.z+a.w*b.w)))
}

function discontinuity(a,b,fraction,angle,scale){
  return distance(a.position,b.position)>Math.min(a.width,b.width)*fraction ||
    angularDistance(a.rotation,b.rotation)>angle || Math.abs(Math.log(b.width/a.width))>scale
}

function createNativePlanarPoseGuard({now=()=>performance.now(),aspect,onPoseSuspect,onPoseRecovered,onRelocalized}){
  if(!finite(aspect) || aspect<=0)throw new Error('Expected a finite planar target aspect')
  let accepted=null,pending=null,unconfirmedSince=null,hidden=false,suspect=false
  let observations=0,invalid=0,deferred=0,confirmed=0,expirations=0

  function readPose(detail,geometry){
    const {position:p,rotation:q,scale}=detail || {}
    if(!p || !q || ![p.x,p.y,p.z,q.x,q.y,q.z,q.w,scale].every(finite) || scale<=0)return null
    const length=Math.hypot(q.x,q.y,q.z,q.w)
    if(length<.9 || length>1.1)return null
    const reportedGeometry=detail.geometry || detail
    if(!geometry && (reportedGeometry.scaledWidth!==undefined || reportedGeometry.scaledHeight!==undefined))return null
    if(geometry && Math.abs(Math.log((geometry.height/geometry.width)/aspect))>.12)return null
    // The native engine reports aspect-normalized dimensions separately from
    // the pose scale. Keep the dimensions in target-local units.
    const local=geometry ?? accepted?.local
    const width=local?.width*scale
    if(!local || ![local.width,local.height,width].every(value=>finite(value)&&value>0))return null
    return {position:{x:p.x,y:p.y,z:p.z},rotation:{x:q.x/length,y:q.y/length,z:q.z/length,w:q.w/length},scale,local,width}
  }
  function accept(sample){accepted=sample;pending=null;unconfirmedSince=null;hidden=suspect=false;return sample}
  function observe(detail,geometry){
    observations++
    const sample=readPose(detail,geometry),time=now()
    if(!sample){
      invalid++
      pending=null
      if(accepted)unconfirmedSince??=time
      return null
    }
    if(!accepted || !discontinuity(accepted,sample,TOO_FAR,TOO_ROTATED,TOO_RESCALED)){
      const recovered=suspect
      accept(sample)
      if(recovered)onPoseRecovered?.()
      return sample
    }
    unconfirmedSince??=time
    if(!suspect){suspect=true;onPoseSuspect?.()}
    const age=pending ? time-pending.at : Infinity
    if(pending && age<=CONFIRM_WINDOW_MS && !discontinuity(pending.pose,sample,.075,.14,.07)){
      if(age>=MIN_CONFIRM_GAP_MS){
        confirmed++
        accept(sample)
        onRelocalized?.()
        return sample
      }
    }else pending={pose:sample,at:time}
    deferred++
    return null
  }
  function expired(){
    if(hidden || unconfirmedSince===null || now()-unconfirmedSince<MAX_UNCONFIRMED_MS)return false
    expirations++;hidden=true
    return true
  }
  function reset(){accepted=null;pending=null;unconfirmedSince=null;hidden=suspect=false}
  return {observe,expired,reset,pose:()=>accepted,
    alignmentReady:()=>!!accepted && unconfirmedSince===null,
    diagnostics:()=>({observations,invalid,deferred,confirmed,expirations,unconfirmed:unconfirmedSince!==null,
      renderedNativeWidth:accepted?.width??null,localCropWidth:accepted?.local.width??null,
      confirmWindowMs:CONFIRM_WINDOW_MS,minimumConfirmGapMs:MIN_CONFIRM_GAP_MS,maxUnconfirmedMs:MAX_UNCONFIRMED_MS})}
}

;// ../../../../../../../App/src/garage-ar/batch-meshes.js
/** Build a static replacement in root-local coordinates. Does not mutate root.
 * Validate source payloads BEFORE calling; install the returned group IN PLACE
 * of root's mesh descendants, never alongside them. Parent it under root with
 * identity transform (or copy root's transform if replacing root itself).
 */
function batchStaticMeshes(THREE, root) {
  root.updateWorldMatrix(true, true);
  if (Math.abs(root.matrixWorld.determinant()) < 1e-15) throw new Error('Singular batch root');
  const inverse = root.matrixWorld.clone().invert();
  const buckets = new Map();
  let sourceMeshes = 0, sourceTriangles = 0;
  root.traverse(mesh => {
    if (!mesh.isMesh) return;
    if (mesh.isSkinnedMesh || mesh.isInstancedMesh || mesh.skeleton || mesh.morphTargetInfluences?.length)
      throw new Error(`Non-static mesh: ${mesh.name}`);
    if (Array.isArray(mesh.material) || !mesh.material) throw new Error(`Expected one material: ${mesh.name}`);
    const original = mesh.geometry;
    if (!original?.attributes.position || Object.keys(original.morphAttributes || {}).length)
      throw new Error(`Unsupported geometry: ${mesh.name}`);
    const count = original.index ? original.index.count : original.attributes.position.count;
    if (count % 3 || original.drawRange.start !== 0 || original.drawRange.count < count)
      throw new Error(`Partial or non-triangle geometry: ${mesh.name}`);
    if (original.groups.length && (original.groups.length !== 1 || original.groups[0].start !== 0 ||
        original.groups[0].count !== count || original.groups[0].materialIndex !== 0))
      throw new Error(`Unsupported geometry groups: ${mesh.name}`);
    const transform = inverse.clone().multiply(mesh.matrixWorld);
    const determinant = transform.determinant();
    if (Math.abs(determinant) < 1e-15) throw new Error(`Singular mesh: ${mesh.name}`);
    let visible = true;
    for (let ancestor = mesh; ancestor; ancestor = ancestor.parent) {
      visible &&= ancestor.visible;
      if (ancestor === root) break;
    }
    const names = Object.keys(original.attributes).sort();
    const layout = names.map(name => {
      const a = original.attributes[name];
      if (a.isInstancedBufferAttribute || a.gpuType === THREE.IntType)
        throw new Error(`Unsupported attribute ${name}: ${mesh.name}`);
      if (a.itemSize > 4) throw new Error(`Unsupported attribute size: ${name}`);
      return `${name}:${a.itemSize}`;
    }).join(',');
    const key = JSON.stringify([mesh.material.uuid, mesh.material.side, mesh.castShadow,
      mesh.receiveShadow, mesh.renderOrder, mesh.layers.mask, visible, mesh.frustumCulled, layout]);
    if (!buckets.has(key)) buckets.set(key, { mesh, visible, entries: [], sources: [] });
    const bucket = buckets.get(key);
    bucket.entries.push({ original, transform, determinant });
    bucket.sources.push({ name: mesh.name, uuid: mesh.uuid, triangles: count / 3,
      ar_source_subset: mesh.userData?.ar_source_subset ?? null, userData: { ...mesh.userData } });
    sourceMeshes++; sourceTriangles += count / 3;
  });
  const group = new THREE.Group();
  group.name = `${root.name || 'static'}-batched`;
  let triangles = 0, instancedMeshes = 0, instancedDrawGroups = 0;
  for (const { mesh, visible, entries, sources } of buckets.values()) {
    const shared = entries[0].original;
    // Three's instance normal transform supports rotation + nonuniform scale,
    // but not shear. Require orthogonal basis vectors and positive determinant.
    const instanceSafe = ({ transform, determinant }) => {
      if (determinant <= 0) return false;
      const e = transform.elements;
      const axes = [new THREE.Vector3(e[0], e[1], e[2]),
        new THREE.Vector3(e[4], e[5], e[6]), new THREE.Vector3(e[8], e[9], e[10])];
      return [[0, 1], [0, 2], [1, 2]].every(([a, b]) =>
        Math.abs(axes[a].dot(axes[b])) <= 1e-7 * axes[a].length() * axes[b].length());
    };
    let batch;
    if (entries.every(entry => entry.original === shared && instanceSafe(entry))) {
      // Own the derivative geometry so viewer disposal cannot affect originals.
      const geometry = shared.clone();
      batch = new THREE.InstancedMesh(geometry, mesh.material, entries.length);
      entries.forEach(({ transform }, index) => batch.setMatrixAt(index, transform));
      batch.instanceMatrix.needsUpdate = true;
      // Conservative across older A-Frame Three versions with no instance bounds.
      batch.frustumCulled = false;
      instancedMeshes += entries.length; instancedDrawGroups++;
      triangles += sources.reduce((n, source) => n + source.triangles, 0);
    } else {
    const geometries = entries.map(({ original, transform, determinant }) => {
    const geometry = original.index ? original.toNonIndexed() : original.clone();
    // Decode normalized/interleaved attributes before transforming/concatenating.
    for (const name of Object.keys(original.attributes)) {
      const a = geometry.attributes[name];
      if (a.itemSize > 4) throw new Error(`Unsupported attribute size: ${name}`);
      const data = new Float32Array(a.count * a.itemSize);
      for (let i = 0; i < a.count; i++) for (let c = 0; c < a.itemSize; c++)
        data[i * a.itemSize + c] = a[['getX', 'getY', 'getZ', 'getW'][c]](i);
      geometry.setAttribute(name, new THREE.BufferAttribute(data, a.itemSize));
    }
    geometry.applyMatrix4(transform);
    if (geometry.attributes.normal) geometry.normalizeNormals();
    if (determinant < 0) {
      // Mirroring baked into vertices requires reversed winding and handedness.
      for (const a of Object.values(geometry.attributes)) {
        const data = a.array, size = a.itemSize;
        for (let i = 0; i < a.count; i += 3) for (let c = 0; c < size; c++) {
          const x = (i + 1) * size + c, y = (i + 2) * size + c;
          [data[x], data[y]] = [data[y], data[x]];
        }
      }
      const tangent = geometry.attributes.tangent;
      if (tangent) for (let i = 0; i < tangent.count; i++) tangent.setW(i, -tangent.getW(i));
    }
    return geometry;
    });
    const geometry = new THREE.BufferGeometry();
    for (const name of Object.keys(geometries[0].attributes)) {
      const attributes = geometries.map(g => g.attributes[name]);
      const data = new Float32Array(attributes.reduce((n, a) => n + a.array.length, 0));
      let offset = 0;
      for (const attribute of attributes) { data.set(attribute.array, offset); offset += attribute.array.length; }
      geometry.setAttribute(name, new THREE.BufferAttribute(data, attributes[0].itemSize));
    }
    geometry.computeBoundingBox(); geometry.computeBoundingSphere();
    batch = new THREE.Mesh(geometry, mesh.material);
    batch.frustumCulled = mesh.frustumCulled;
    triangles += geometry.attributes.position.count / 3;
    geometries.forEach(g => g.dispose());
    }
    batch.name = `batch-${group.children.length}-${mesh.material.name || mesh.material.uuid}`;
    for (const property of ['castShadow', 'receiveShadow', 'renderOrder']) batch[property] = mesh[property];
    batch.visible = visible; batch.layers.mask = mesh.layers.mask;
    batch.userData = { sourceMeshCount: sources.length, sourceTriangles: sources.reduce((n, s) => n + s.triangles, 0), sources };
    group.add(batch);
  }
  if (triangles !== sourceTriangles) throw new Error('Batch triangle conservation failed');
  const stats = { sourceMeshes, batches: group.children.length, sourceTriangles, triangles,
    instancedMeshes, instancedDrawGroups };
  group.userData.batching = stats;
  return { group, stats };
}

;// ../../../../../../../App/src/garage-ar/studio-environment.js
/* Real Radiance HDR environment lighting. RGBELoader below is vendored from
 * Three.js r158 (MIT, Copyright 2010-2023 Three.js authors); see assets/THREE-LICENSE.txt.
 * Garage-only adaptation: C16 preview's linear radiance fill [.75,.70,.60]
 * is added before PMREM. Shared Driveway environment behavior is unchanged. */
const createEnvironmentLighting = (function(root) {
'use strict';
function loaderClass(THREE) {
const {
	DataTextureLoader,
	DataUtils,
	FloatType,
	HalfFloatType,
	LinearFilter,
	LinearSRGBColorSpace
} = THREE;

// https://github.com/mrdoob/three.js/issues/5552
// http://en.wikipedia.org/wiki/RGBE_image_format

class RGBELoader extends DataTextureLoader {

	constructor( manager ) {

		super( manager );

		this.type = HalfFloatType;

	}

	// adapted from http://www.graphics.cornell.edu/~bjw/rgbe.html

	parse( buffer ) {

		const
			/* default error routine.  change this to change error handling */
			rgbe_read_error = 1,
			rgbe_write_error = 2,
			rgbe_format_error = 3,
			rgbe_memory_error = 4,
			rgbe_error = function ( rgbe_error_code, msg ) {

				switch ( rgbe_error_code ) {

					case rgbe_read_error: throw new Error( 'THREE.RGBELoader: Read Error: ' + ( msg || '' ) );
					case rgbe_write_error: throw new Error( 'THREE.RGBELoader: Write Error: ' + ( msg || '' ) );
					case rgbe_format_error: throw new Error( 'THREE.RGBELoader: Bad File Format: ' + ( msg || '' ) );
					default:
					case rgbe_memory_error: throw new Error( 'THREE.RGBELoader: Memory Error: ' + ( msg || '' ) );

				}

			},

			/* offsets to red, green, and blue components in a data (float) pixel */
			//RGBE_DATA_RED = 0,
			//RGBE_DATA_GREEN = 1,
			//RGBE_DATA_BLUE = 2,

			/* number of floats per pixel, use 4 since stored in rgba image format */
			//RGBE_DATA_SIZE = 4,

			/* flags indicating which fields in an rgbe_header_info are valid */
			RGBE_VALID_PROGRAMTYPE = 1,
			RGBE_VALID_FORMAT = 2,
			RGBE_VALID_DIMENSIONS = 4,

			NEWLINE = '\n',

			fgets = function ( buffer, lineLimit, consume ) {

				const chunkSize = 128;

				lineLimit = ! lineLimit ? 1024 : lineLimit;
				let p = buffer.pos,
					i = - 1, len = 0, s = '',
					chunk = String.fromCharCode.apply( null, new Uint16Array( buffer.subarray( p, p + chunkSize ) ) );

				while ( ( 0 > ( i = chunk.indexOf( NEWLINE ) ) ) && ( len < lineLimit ) && ( p < buffer.byteLength ) ) {

					s += chunk; len += chunk.length;
					p += chunkSize;
					chunk += String.fromCharCode.apply( null, new Uint16Array( buffer.subarray( p, p + chunkSize ) ) );

				}

				if ( - 1 < i ) {

					/*for (i=l-1; i>=0; i--) {
						byteCode = m.charCodeAt(i);
						if (byteCode > 0x7f && byteCode <= 0x7ff) byteLen++;
						else if (byteCode > 0x7ff && byteCode <= 0xffff) byteLen += 2;
						if (byteCode >= 0xDC00 && byteCode <= 0xDFFF) i--; //trail surrogate
					}*/
					if ( false !== consume ) buffer.pos += len + i + 1;
					return s + chunk.slice( 0, i );

				}

				return false;

			},

			/* minimal header reading.  modify if you want to parse more information */
			RGBE_ReadHeader = function ( buffer ) {


				// regexes to parse header info fields
				const magic_token_re = /^#\?(\S+)/,
					gamma_re = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,
					exposure_re = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,
					format_re = /^\s*FORMAT=(\S+)\s*$/,
					dimensions_re = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,

					// RGBE format header struct
					header = {

						valid: 0, /* indicate which fields are valid */

						string: '', /* the actual header string */

						comments: '', /* comments found in header */

						programtype: 'RGBE', /* listed at beginning of file to identify it after "#?". defaults to "RGBE" */

						format: '', /* RGBE format, default 32-bit_rle_rgbe */

						gamma: 1.0, /* image has already been gamma corrected with given gamma. defaults to 1.0 (no correction) */

						exposure: 1.0, /* a value of 1.0 in an image corresponds to <exposure> watts/steradian/m^2. defaults to 1.0 */

						width: 0, height: 0 /* image dimensions, width/height */

					};

				let line, match;

				if ( buffer.pos >= buffer.byteLength || ! ( line = fgets( buffer ) ) ) {

					rgbe_error( rgbe_read_error, 'no header found' );

				}

				/* if you want to require the magic token then uncomment the next line */
				if ( ! ( match = line.match( magic_token_re ) ) ) {

					rgbe_error( rgbe_format_error, 'bad initial token' );

				}

				header.valid |= RGBE_VALID_PROGRAMTYPE;
				header.programtype = match[ 1 ];
				header.string += line + '\n';

				while ( true ) {

					line = fgets( buffer );
					if ( false === line ) break;
					header.string += line + '\n';

					if ( '#' === line.charAt( 0 ) ) {

						header.comments += line + '\n';
						continue; // comment line

					}

					if ( match = line.match( gamma_re ) ) {

						header.gamma = parseFloat( match[ 1 ] );

					}

					if ( match = line.match( exposure_re ) ) {

						header.exposure = parseFloat( match[ 1 ] );

					}

					if ( match = line.match( format_re ) ) {

						header.valid |= RGBE_VALID_FORMAT;
						header.format = match[ 1 ];//'32-bit_rle_rgbe';

					}

					if ( match = line.match( dimensions_re ) ) {

						header.valid |= RGBE_VALID_DIMENSIONS;
						header.height = parseInt( match[ 1 ], 10 );
						header.width = parseInt( match[ 2 ], 10 );

					}

					if ( ( header.valid & RGBE_VALID_FORMAT ) && ( header.valid & RGBE_VALID_DIMENSIONS ) ) break;

				}

				if ( ! ( header.valid & RGBE_VALID_FORMAT ) ) {

					rgbe_error( rgbe_format_error, 'missing format specifier' );

				}

				if ( ! ( header.valid & RGBE_VALID_DIMENSIONS ) ) {

					rgbe_error( rgbe_format_error, 'missing image size specifier' );

				}

				return header;

			},

			RGBE_ReadPixels_RLE = function ( buffer, w, h ) {

				const scanline_width = w;

				if (
					// run length encoding is not allowed so read flat
					( ( scanline_width < 8 ) || ( scanline_width > 0x7fff ) ) ||
					// this file is not run length encoded
					( ( 2 !== buffer[ 0 ] ) || ( 2 !== buffer[ 1 ] ) || ( buffer[ 2 ] & 0x80 ) )
				) {

					// return the flat buffer
					return new Uint8Array( buffer );

				}

				if ( scanline_width !== ( ( buffer[ 2 ] << 8 ) | buffer[ 3 ] ) ) {

					rgbe_error( rgbe_format_error, 'wrong scanline width' );

				}

				const data_rgba = new Uint8Array( 4 * w * h );

				if ( ! data_rgba.length ) {

					rgbe_error( rgbe_memory_error, 'unable to allocate buffer space' );

				}

				let offset = 0, pos = 0;

				const ptr_end = 4 * scanline_width;
				const rgbeStart = new Uint8Array( 4 );
				const scanline_buffer = new Uint8Array( ptr_end );
				let num_scanlines = h;

				// read in each successive scanline
				while ( ( num_scanlines > 0 ) && ( pos < buffer.byteLength ) ) {

					if ( pos + 4 > buffer.byteLength ) {

						rgbe_error( rgbe_read_error );

					}

					rgbeStart[ 0 ] = buffer[ pos ++ ];
					rgbeStart[ 1 ] = buffer[ pos ++ ];
					rgbeStart[ 2 ] = buffer[ pos ++ ];
					rgbeStart[ 3 ] = buffer[ pos ++ ];

					if ( ( 2 != rgbeStart[ 0 ] ) || ( 2 != rgbeStart[ 1 ] ) || ( ( ( rgbeStart[ 2 ] << 8 ) | rgbeStart[ 3 ] ) != scanline_width ) ) {

						rgbe_error( rgbe_format_error, 'bad rgbe scanline format' );

					}

					// read each of the four channels for the scanline into the buffer
					// first red, then green, then blue, then exponent
					let ptr = 0, count;

					while ( ( ptr < ptr_end ) && ( pos < buffer.byteLength ) ) {

						count = buffer[ pos ++ ];
						const isEncodedRun = count > 128;
						if ( isEncodedRun ) count -= 128;

						if ( ( 0 === count ) || ( ptr + count > ptr_end ) ) {

							rgbe_error( rgbe_format_error, 'bad scanline data' );

						}

						if ( isEncodedRun ) {

							// a (encoded) run of the same value
							const byteValue = buffer[ pos ++ ];
							for ( let i = 0; i < count; i ++ ) {

								scanline_buffer[ ptr ++ ] = byteValue;

							}
							//ptr += count;

						} else {

							// a literal-run
							scanline_buffer.set( buffer.subarray( pos, pos + count ), ptr );
							ptr += count; pos += count;

						}

					}


					// now convert data from buffer into rgba
					// first red, then green, then blue, then exponent (alpha)
					const l = scanline_width; //scanline_buffer.byteLength;
					for ( let i = 0; i < l; i ++ ) {

						let off = 0;
						data_rgba[ offset ] = scanline_buffer[ i + off ];
						off += scanline_width; //1;
						data_rgba[ offset + 1 ] = scanline_buffer[ i + off ];
						off += scanline_width; //1;
						data_rgba[ offset + 2 ] = scanline_buffer[ i + off ];
						off += scanline_width; //1;
						data_rgba[ offset + 3 ] = scanline_buffer[ i + off ];
						offset += 4;

					}

					num_scanlines --;

				}

				return data_rgba;

			};

		const RGBEByteToRGBFloat = function ( sourceArray, sourceOffset, destArray, destOffset ) {

			const e = sourceArray[ sourceOffset + 3 ];
			const scale = Math.pow( 2.0, e - 128.0 ) / 255.0;

			destArray[ destOffset + 0 ] = sourceArray[ sourceOffset + 0 ] * scale;
			destArray[ destOffset + 1 ] = sourceArray[ sourceOffset + 1 ] * scale;
			destArray[ destOffset + 2 ] = sourceArray[ sourceOffset + 2 ] * scale;
			destArray[ destOffset + 3 ] = 1;

		};

		const RGBEByteToRGBHalf = function ( sourceArray, sourceOffset, destArray, destOffset ) {

			const e = sourceArray[ sourceOffset + 3 ];
			const scale = Math.pow( 2.0, e - 128.0 ) / 255.0;

			// clamping to 65504, the maximum representable value in float16
			destArray[ destOffset + 0 ] = DataUtils.toHalfFloat( Math.min( sourceArray[ sourceOffset + 0 ] * scale, 65504 ) );
			destArray[ destOffset + 1 ] = DataUtils.toHalfFloat( Math.min( sourceArray[ sourceOffset + 1 ] * scale, 65504 ) );
			destArray[ destOffset + 2 ] = DataUtils.toHalfFloat( Math.min( sourceArray[ sourceOffset + 2 ] * scale, 65504 ) );
			destArray[ destOffset + 3 ] = DataUtils.toHalfFloat( 1 );

		};

		const byteArray = new Uint8Array( buffer );
		byteArray.pos = 0;
		const rgbe_header_info = RGBE_ReadHeader( byteArray );

		const w = rgbe_header_info.width,
			h = rgbe_header_info.height,
			image_rgba_data = RGBE_ReadPixels_RLE( byteArray.subarray( byteArray.pos ), w, h );


		let data, type;
		let numElements;

		switch ( this.type ) {

			case FloatType:

				numElements = image_rgba_data.length / 4;
				const floatArray = new Float32Array( numElements * 4 );

				for ( let j = 0; j < numElements; j ++ ) {

					RGBEByteToRGBFloat( image_rgba_data, j * 4, floatArray, j * 4 );

				}

				data = floatArray;
				type = FloatType;
				break;

			case HalfFloatType:

				numElements = image_rgba_data.length / 4;
				const halfArray = new Uint16Array( numElements * 4 );

				for ( let j = 0; j < numElements; j ++ ) {

					RGBEByteToRGBHalf( image_rgba_data, j * 4, halfArray, j * 4 );

				}

				data = halfArray;
				type = HalfFloatType;
				break;

			default:

				throw new Error( 'THREE.RGBELoader: Unsupported type: ' + this.type );
				// removed by dead control flow


		}

		return {
			width: w, height: h,
			data: data,
			header: rgbe_header_info.string,
			gamma: rgbe_header_info.gamma,
			exposure: rgbe_header_info.exposure,
			type: type
		};

	}

	setDataType( value ) {

		this.type = value;
		return this;

	}

	load( url, onLoad, onProgress, onError ) {

		function onLoadCallback( texture, texData ) {

			switch ( texture.type ) {

				case FloatType:
				case HalfFloatType:

					texture.colorSpace = LinearSRGBColorSpace;
					texture.minFilter = LinearFilter;
					texture.magFilter = LinearFilter;
					texture.generateMipmaps = false;
					texture.flipY = true;

					break;

			}

			if ( onLoad ) onLoad( texture, texData );

		}

		return super.load( url, onLoadCallback, onProgress, onError );

	}

}

return RGBELoader;

}
function decodeHDR(buffer,THREE) {
  const Loader=loaderClass(THREE);
  return new Loader().parse(buffer);
}
function createEnvironmentLighting(options) {
  const {THREE,scene,renderer}=options;
  if (!THREE || !scene || !renderer) throw new Error('Environment lighting requires THREE, scene and renderer');
  const state={status:'loading',error:null,width:0,height:0,intensity:1,restorations:0,sourceBytes:0,linearRadianceFill:[.75,.70,.60]};
  const previous=scene.environment;
  const originals=new Map();
  // PMREM render targets have no CPU pixels to upload after context loss. Keep
  // only the bounded original HDR bytes, then recreate all temporary GPU work.
  const maxSourceBytes=16*1024*1024;
  let target=null, sourceBytes=null, sourceError=null, disposed=false, cancelPending=null;
  let contextLost=false, generation=0, targetGeneration=-1;
  const canvas=renderer.domElement;
  const abort=new AbortController();
  const fetchFile=options.fetch || root.fetch.bind(root);
  const timeoutMs=Number.isFinite(options.timeoutMs) && options.timeoutMs>0 ? options.timeoutMs : 15000;
  // Bound both response headers and body download. Abort alone is insufficient:
  // a stalled/custom fetch can ignore its signal and keep startup waiting forever.
  async function loadBytes() {
    let timer;
    const canceled=new Promise((resolve,reject)=>{
      cancelPending=reject;
      timer=setTimeout(()=>{
        reject(new Error('HDRI loading timed out; using studio lighting'));
        abort.abort();
      },timeoutMs);
    });
    const download=(async()=>{
      const response=await fetchFile(options.url || 'assets/studio_small_09_1k.hdr',{signal:abort.signal});
      if(abort.signal.aborted)throw new Error('HDRI loading canceled');
      if(!response.ok)throw new Error('HDRI HTTP '+response.status);
      const buffer=await response.arrayBuffer();
      if(abort.signal.aborted)throw new Error('HDRI loading canceled');
      return buffer;
    })();
    try {return await Promise.race([download,canceled]);}
    finally {clearTimeout(timer);cancelPending=null;}
  }
  function setIntensity(value) {
    if (disposed) return;
    const number=Number(value);
    if (!Number.isFinite(number)) return;
    state.intensity=Math.max(0,Math.min(4,number));
    if(options.manageMaterialIntensity===false)return;
    // THREE r158 has no Scene.environmentIntensity: preserve each authored multiplier.
    scene.traverse(object=>{
      if (!object.isMesh) return;
      const materials=Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (!material || typeof material.envMapIntensity!=='number') continue;
        if (!originals.has(material)) originals.set(material,material.envMapIntensity);
        material.envMapIntensity=originals.get(material)*state.intensity;
      }
    });
  }
  function ownsEnvironment() {
    return scene.environment===(target ? target.texture : previous);
  }
  function isContextLost() {
    if(contextLost)return true;
    const context=typeof renderer.getContext==='function' ? renderer.getContext() : null;
    return Boolean(context && typeof context.isContextLost==='function' && context.isContextLost());
  }
  function prefilterRadiance(parsed) {
    const width=parsed?.width ?? 64, height=parsed?.height ?? 32;
    const pixels=new Float32Array(width*height*4),fill=state.linearRadianceFill;
    for(let index=0;index<pixels.length;index++) {
      const radiance=!parsed ? 0 : parsed.type===THREE.HalfFloatType
        ? THREE.DataUtils.fromHalfFloat(parsed.data[index]) : parsed.data[index];
      pixels[index]=index%4===3 ? 1 : radiance+fill[index%4];
    }
    const texture=new THREE.DataTexture(pixels,width,height,THREE.RGBAFormat,THREE.FloatType);
    texture.mapping=THREE.EquirectangularReflectionMapping;
    texture.colorSpace=THREE.LinearSRGBColorSpace;
    texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;
    texture.generateMipmaps=false;texture.flipY=true;texture.needsUpdate=true;
    let generator;
    try {
      generator=new THREE.PMREMGenerator(renderer);
      generator.compileEquirectangularShader();
      return generator.fromEquirectangular(texture);
    } finally {
      generator?.dispose();
      texture.dispose();
    }
  }
  function buildEnvironment(ticket,restoring) {
    if(disposed || (!sourceBytes && !sourceError) || ticket!==generation || isContextLost() || targetGeneration===ticket)return;
    if(!ownsEnvironment()) {state.status='superseded';return;}
    let replacement=null;
    try {
      let parsed=null;
      if(sourceBytes) {
        try {
          parsed=decodeHDR(sourceBytes,THREE);
          replacement=prefilterRadiance(parsed);
        } catch(error) {
          if(disposed || ticket!==generation || isContextLost())return;
          sourceError=String(error?.message || error);
          sourceBytes=null;state.sourceBytes=0;
          parsed=null;
        }
      }
      // Keep diffuse and metallic surfaces readable if the authored HDR cannot load.
      if(!replacement)replacement=prefilterRadiance(null);
      // Loss/disposal can happen during GPU work. Never install that generation,
      // nor take the environment back from a different scene owner.
      if(disposed || ticket!==generation || isContextLost())return;
      if(!ownsEnvironment()) {state.status='superseded';return;}
      const oldTarget=target;
      target=replacement;replacement=null;targetGeneration=ticket;
      scene.environment=target.texture;
      if(oldTarget)oldTarget.dispose();
      state.width=parsed?.width ?? 64;state.height=parsed?.height ?? 32;
      // Garage owns its material multipliers after preload. A restored GPU
      // environment must not traverse/capture/apply those multipliers again.
      if(!restoring)setIntensity(state.intensity);
      else state.restorations++;
      state.status=sourceError ? 'fallback' : 'ready';state.error=sourceError;
    } catch(error) {
      if(!disposed && ticket===generation && !isContextLost()) {
        if(target && ownsEnvironment())scene.environment=previous;
        if(target) {target.dispose();target=null;}
        sourceBytes=null;state.sourceBytes=0;
        state.status='error';state.error=String(error && error.message || error);
        sourceError=sourceError || state.error;
      }
    } finally {
      if(replacement)replacement.dispose();
    }
  }
  function onContextLost() {
    if(disposed)return;
    contextLost=true;generation++;
    if(state.status!=='error' && state.status!=='superseded')state.status='context-lost';
  }
  function onContextRestored() {
    if(disposed || !contextLost)return;
    contextLost=false;
    const ticket=++generation;
    // THREE rebuilds its renderer internals in its own restore listener. Run
    // after the complete event dispatch, regardless of listener registration order.
    Promise.resolve().then(()=>{
      if(disposed || ticket!==generation || isContextLost())return;
      if(sourceBytes || sourceError)buildEnvironment(ticket,true);
      else if(state.status==='context-lost')state.status='loading';
    });
  }
  if(canvas && typeof canvas.addEventListener==='function') {
    canvas.addEventListener('webglcontextlost',onContextLost);
    canvas.addEventListener('webglcontextrestored',onContextRestored);
  }
  contextLost=isContextLost();
  const api={state,setIntensity,
    get intensity(){return state.intensity;},
    set intensity(value){setIntensity(value);},
    dispose(){
      if (disposed) return;
      disposed=true;generation++;
      if(canvas && typeof canvas.removeEventListener==='function') {
        canvas.removeEventListener('webglcontextlost',onContextLost);
        canvas.removeEventListener('webglcontextrestored',onContextRestored);
      }
      if(cancelPending)cancelPending(new Error('HDRI loading canceled'));
      abort.abort();
      if (target && scene.environment===target.texture) scene.environment=previous;
      if (target) {target.dispose();target=null;}
      sourceBytes=null;sourceError=null;state.sourceBytes=0;
      for (const [material,base] of originals) material.envMapIntensity=base;
      originals.clear();state.status='disposed';
    }
  };
  setIntensity(options.intensity===undefined ? .55 : options.intensity);
  api.ready=(async()=>{
    try {
      const buffer=await loadBytes();
      if (disposed) return state;
      if(buffer.byteLength>maxSourceBytes)throw new Error('HDRI exceeds the 16 MiB recovery source limit; using studio lighting');
      sourceBytes=buffer;state.sourceBytes=buffer.byteLength;
    } catch(error) {
      if (disposed) return state;
      sourceError=String(error?.message || error);
    }
    if(isContextLost())state.status='context-lost';
    else buildEnvironment(generation,false);
    return state;
  })();
  return api;
}
createEnvironmentLighting.decodeHDR=decodeHDR;
return createEnvironmentLighting;
})(typeof window!=='undefined' ? window : globalThis);

;// ../../../../../../../App/src/shared/load-wall.js
// The decoder belongs to A-Frame's shared glTF system, not to an individual request.
function disposeWallModel(model) {
  const geometries=new Set(),materials=new Set(),textures=new Set()
  model?.traverse(object=>{
    if(object.geometry)geometries.add(object.geometry)
    for(const material of (Array.isArray(object.material)?object.material:[object.material])){
      if(!material)continue
      materials.add(material)
      for(const value of Object.values(material))if(value?.isTexture)textures.add(value)
    }
  })
  geometries.forEach(value=>value.dispose());materials.forEach(value=>value.dispose());textures.forEach(value=>value.dispose())
  model?.removeFromParent()
}

function loadWallModel({THREE,sceneEl,url,signal,timeoutMs=60000,fetchFile=fetch,onProgress,expectedSha256,expectedBytes,prepareModel}) {
  return new Promise((resolve,reject)=>{
    let settled=false,delivered=null,reader=null,lastProgress=-Infinity,lastPhase=''
    function progress(phase,status,loadedBytes=null,totalBytes=null) {
      if(settled || typeof onProgress!=='function')return
      const time=Date.now(),key=phase+':'+status
      if(key===lastPhase && status==='loading' && time-lastProgress<200)return
      lastProgress=time;lastPhase=key
      try{onProgress({phase,status,loadedBytes,totalBytes})}catch(error){/* An observer never owns loading. */}
    }
    function cancelReader() {
      try{Promise.resolve(reader?.cancel()).catch(()=>{})}catch(error){}
    }
    const controller=new AbortController()
    const aborted=()=>{const error=new Error('Wall loading canceled');error.name='AbortError';return error}
    function finish(error,model) {
      if(settled){if(model && model!==delivered)disposeWallModel(model);return}
      settled=true;clearTimeout(timer);signal?.removeEventListener('abort',abort)
      if(error){controller.abort();cancelReader();if(model)disposeWallModel(model);reject(error)}
      else{delivered=model;resolve(model)}
    }
    function abort(){finish(aborted())}
    const timer=setTimeout(()=>finish(new Error('Wall model loading timed out')),timeoutMs)
    if(signal?.aborted){abort();return}
    signal?.addEventListener('abort',abort,{once:true})
    ;(async()=>{
      if(expectedBytes!==undefined && (!Number.isSafeInteger(expectedBytes) || expectedBytes<1)){
        throw new Error('Invalid pinned wall model size')
      }
      const loader=new THREE.GLTFLoader()
      const system=sceneEl.systems?.['gltf-model']
      if(!system?.getDRACOLoader)throw new Error('The A-Frame Draco decoder is unavailable')
      loader.setDRACOLoader(system.getDRACOLoader())
      progress('download','loading',0,null)
      const response=await fetchFile(url,{signal:controller.signal})
      if(!response.ok)throw new Error('Wall model HTTP '+response.status)
      if(settled)return
      const length=response.headers?.get?.('content-length'),encoding=response.headers?.get?.('content-encoding')
      let total=typeof length==='string' && /^[0-9]+$/.test(length) && Number.isSafeInteger(Number(length)) && Number(length)>0 && (!encoding || encoding==='identity')?Number(length):null
      let buffer,loaded=0
      if(typeof response.body?.getReader==='function'){
        // An exact file pin lets the stream fill its parse buffer directly.
        const pinned=expectedBytes===undefined?null:new Uint8Array(expectedBytes)
        const chunks=pinned?null:[]
        reader=response.body.getReader()
        try{
          while(!settled){
            const result=await reader.read()
            if(settled)return
            if(result.done)break
            const chunk=result.value
            if(!chunk || !Number.isSafeInteger(chunk.byteLength))throw new Error('Invalid wall download chunk')
            if(pinned){
              if(chunk.byteLength>pinned.byteLength-loaded)throw new Error('Wall model byte count mismatch')
              pinned.set(chunk,loaded)
            }else chunks.push(chunk)
            loaded+=chunk.byteLength
            if(total!==null && loaded>total)total=null
            progress('download','loading',loaded,total)
          }
          if(settled)return
          if(pinned)buffer=pinned.buffer
          else{
            const bytes=new Uint8Array(loaded);let offset=0
            for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength}
            buffer=bytes.buffer
          }
        }catch(error){cancelReader();throw error}
        finally{try{reader.releaseLock?.()}catch(error){}reader=null}
      }else{buffer=await response.arrayBuffer();loaded=buffer.byteLength}
      if(settled)return
      if(expectedBytes!==undefined && loaded!==expectedBytes)throw new Error('Wall model byte count mismatch')
      if(expectedSha256){
        const digest=await globalThis.crypto.subtle.digest('SHA-256',buffer)
        const actual=Array.from(new Uint8Array(digest),value=>value.toString(16).padStart(2,'0')).join('')
        if(actual!==expectedSha256)throw new Error('Wall model SHA-256 mismatch')
        if(settled)return
      }
      if(total!==loaded)total=null
      progress('download','complete',loaded,total)
      progress('decode','loading')
      const base=new URL('.',new URL(url,sceneEl.ownerDocument.baseURI)).href
      // Draco work can finish after cancellation; finish() releases that late model.
      const gltf=await loader.parseAsync(buffer,base)
      if(!gltf.scene)throw new Error('Wall model contains no scene')
      if(!settled && prepareModel){
        try{prepareModel({THREE,gltf,renderer:sceneEl.renderer})}
        catch(error){finish(error,gltf.scene);return}
      }
      progress('decode','complete')
      finish(null,gltf.scene)
    })().catch(error=>finish(error))
  })
}

// One tiny off-screen draw uploads geometry/textures and compiles materials before
// the first image-found event. The visible camera framebuffer is never rendered here.
function warmWallModel({THREE,sceneEl,object3D}) {
  const renderer=sceneEl.renderer,camera=sceneEl.camera
  if(!renderer?.render || !renderer.setRenderTarget || !camera || !THREE.WebGLRenderTarget)return false
  if(renderer.getContext?.()?.isContextLost?.())return false
  const target=new THREE.WebGLRenderTarget(4,4,{depthBuffer:true})
  const previousTarget=renderer.getRenderTarget(),visible=object3D.visible,parent=object3D.parent
  const scratch=new THREE.Scene();scratch.environment=sceneEl.object3D.environment
  const viewport=renderer.getViewport(new THREE.Vector4()),scissor=renderer.getScissor(new THREE.Vector4()),scissorTest=renderer.getScissorTest()
  try{
    scratch.add(object3D);object3D.visible=true
    renderer.setRenderTarget(target);renderer.setViewport(0,0,4,4);renderer.setScissorTest(false)
    renderer.render(scratch,camera)
    return !renderer.getContext?.()?.isContextLost?.()
  } finally {
    scratch.remove(object3D);if(parent)parent.add(object3D);object3D.visible=visible
    renderer.setRenderTarget(previousTarget);renderer.setViewport(viewport);renderer.setScissor(scissor);renderer.setScissorTest(scissorTest)
    target.dispose()
  }
}

;// ../../../../continuation-14/left-lamp-materials/lamp-contract.mjs
function validateLampContract(root,manifest,supported){
 const SOURCE='6879ac01468bc99eb052928d5a4f6f1f3d1cbadec66ce13b9bf9088ad08e4456',AUDIT='0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724';if(manifest.source_sha256!==SOURCE||manifest.C9_audit_sha256!==AUDIT||JSON.stringify(manifest.families)!==JSON.stringify({plastic:2640,Emission:1200,silver:621})||manifest.rows.length!==16||new Set(manifest.rows.map(r=>r.source)).size!==16||Array.from({length:16},(_,i)=>`Left bulb.${String(i+32).padStart(3,'0')}`).some(name=>!manifest.rows.some(r=>r.source===name)))throw Error('Unpinned source manifest');
 const values={plastic:{base:[.800000011920929,.800000011920929,.800000011920929,1],metal:0,rough:0,trans:0,emission:[1,1,1],strength:0},Emission:{base:[.800000011920929,.800000011920929,.800000011920929,1],metal:0,rough:0,trans:1,emission:[.5805548429489136,.22875744104385376,.008749574422836304],strength:20000},silver:{base:[1,1,1,1],metal:1,rough:.4000000059604645,trans:0,emission:[1,1,1],strength:0}};for(const [f,v]of Object.entries(values)){const c=manifest.materials[f]?.constants;if(!c||JSON.stringify(c['Base Color'])!==JSON.stringify(v.base)||c.Metallic!==v.metal||c.Roughness!==v.rough||c.IOR!==1.4500000476837158||c['Transmission Weight']!==v.trans||JSON.stringify(c['Emission Color'].slice(0,3))!==JSON.stringify(v.emission)||c['Emission Strength']!==v.strength||manifest.materials[f].doubleSided!==true)throw Error('Unpinned socket manifest')}
 const required=['KHR_materials_ior','KHR_materials_transmission','KHR_materials_emissive_strength'];if(required.some(x=>!supported.includes(x)))throw Error('Missing native extension');const meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push(o)});if(meshes.length!==48)throw Error('Wrong mesh count');const seen=new Set();const near=(a,b)=>Math.abs(a-b)<1e-6;const vec=(a,b)=>a.length===b.length&&a.every((x,i)=>near(x,b[i]));
 for(const o of meshes){const e=o.userData,f=e.source_family,c=manifest.materials[f]?.constants,m=o.material,key=f+':'+e.ar_source_component;if(!c||seen.has(key)||!manifest.rows.some(r=>r.source===e.ar_source_component)||e.ar_source_subset!=='historical_source_material:'+f||e.ar_source_sha256!==manifest.source_sha256||e.ar_source_audit_sha256!==AUDIT||e.ar_wall!=='05_GARAGE_L'||e.source_assigned_polygons!==manifest.families[f]||e.runtime_contract!=='C14_CONSTANT_SOURCE_SOCKETS_v1')throw Error('Wrong source family binding');seen.add(key);if(!m?.isMeshPhysicalMaterial||Array.isArray(m)||['clearcoat','sheen','iridescence','anisotropy','thickness','dispersion'].some(k=>m[k]!==undefined&&m[k]!==0)||m.specularIntensity!==undefined&&m.specularIntensity!==1||m.specularColor&&!vec(m.specularColor.toArray(),[1,1,1])||m.attenuationColor&&!vec(m.attenuationColor.toArray(),[1,1,1])||m.attenuationDistance!==undefined&&m.attenuationDistance!==Infinity||Object.keys(m).some(k=>k.endsWith('Map')&&k!=='envMap'&&!!m[k])||m.opacity!==1||m.transparent!==false||m.alphaTest!==0||m.side!==(manifest.materials[f].doubleSided?2:0)||['map','normalMap','bumpMap','displacementMap','alphaMap','roughnessMap','metalnessMap','emissiveMap','aoMap','transmissionMap','thicknessMap','specularIntensityMap','specularColorMap','clearcoatMap','clearcoatRoughnessMap','clearcoatNormalMap','sheenColorMap','sheenRoughnessMap','iridescenceMap','iridescenceThicknessMap','anisotropyMap'].some(k=>!!m[k])||m.userData.source_family!==f||!vec(m.color.toArray(),c['Base Color'].slice(0,3))||!near(m.metalness,c.Metallic)||!near(m.roughness,c.Roughness)||!near(m.ior,c.IOR)||!near(m.transmission,c['Transmission Weight'])||!vec(m.emissive.toArray(),c['Emission Color'].slice(0,3))||!near(m.emissiveIntensity,c['Emission Strength']))throw Error('Wrong final material sockets');}
 for(const f of Object.keys(manifest.families))for(const r of manifest.rows)if(!seen.has(f+':'+r.source))throw Error('Missing family/source');return {validated:48,scope:'Exact source family bindings and mapped active sockets; shadow flags untouched; no GI equivalence'};
}

;// ../../../../continuation-13/left-glass/glass-contract.mjs
function applyGlassContract(root, manifest, supportedExtensions) {
  if (manifest?.source_sha256 !== '6879ac01468bc99eb052928d5a4f6f1f3d1cbadec66ce13b9bf9088ad08e4456' || manifest.C9_audit_sha256 !== '0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724' || manifest.objects?.length !== 16)
    throw Error('Invalid glass source manifest');
  for (const ext of ['KHR_materials_transmission','KHR_materials_ior'])
    if (!supportedExtensions.includes(ext)) throw Error('Unsupported '+ext);
  const expected=new Set(manifest.objects.map(x=>x.source));
  if(expected.size!==16)throw Error('Duplicate source');
  for(let i=32;i<48;i++)if(!expected.has(`Left bulb.${String(i).padStart(3,'0')}`))throw Error('Unexpected glass source');
  const meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push(o)});if(meshes.length!==16)throw Error('Wrong glass mesh count');
  const seen=new Set();
  for(const o of meshes){const d=o.userData,m=o.material;
    if(!expected.has(d.ar_source_component)||seen.has(d.ar_source_component)||d.ar_source_subset!=='historical_source_material:glass'||d.ar_source_sha256!==manifest.source_sha256||d.ar_source_audit_sha256!==manifest.C9_audit_sha256||d.ar_wall!=='05_GARAGE_L'||d.source_assigned_polygons!==1088||d.ar_shadow_contract!=='source_glass_IsShadowRay_white_Transparent:castShadow=false'||d.ar_shadow_contract_version!==1)throw Error('Invalid assigned glass role');
    const forbiddenMaps=['map','normalMap','bumpMap','displacementMap','alphaMap','roughnessMap','metalnessMap','emissiveMap','aoMap','transmissionMap','thicknessMap','specularIntensityMap','specularColorMap','clearcoatMap','clearcoatRoughnessMap','clearcoatNormalMap','sheenColorMap','sheenRoughnessMap','iridescenceMap','iridescenceThicknessMap','anisotropyMap'];
    if(!m?.isMeshPhysicalMaterial||m.userData.source_family!=='glass'||m.transmission!==1||Math.abs(m.ior-1.3329999446868896)>1e-7||m.roughness!==0||m.metalness!==0||m.opacity!==1||m.transparent!==false||m.side!==2||m.alphaTest!==0||forbiddenMaps.some(key=>!!m[key])||['r','g','b'].some(k=>Math.abs(m.color[k]-.800000011920929)>1e-6))throw Error('Invalid final glass camera material');
    if (!m.emissive || ['r','g','b'].some(k=>!Number.isFinite(m.emissive[k]) || m.emissive[k]*m.emissiveIntensity!==0) || !Number.isFinite(m.emissiveIntensity) || ['clearcoat','sheen','iridescence','anisotropy','thickness','dispersion'].some(k=>m[k]!==undefined&&m[k]!==0) || m.specularIntensity!==undefined&&m.specularIntensity!==1 || m.specularColor&&['r','g','b'].some(k=>m.specularColor[k]!==1) || m.attenuationColor&&['r','g','b'].some(k=>m.attenuationColor[k]!==1) || m.attenuationDistance!==undefined&&m.attenuationDistance!==Infinity) throw Error('Unsupported active glass factors');
    seen.add(d.ar_source_component);
  }
  for(const o of meshes)o.castShadow=false;
  return {applied:meshes.length,uniqueGeometryObjects:new Set(meshes.map(o=>o.geometry.uuid)).size,scope:'Actual source-glass-only meshes. Constant camera-branch material mapping + white transparent shadow contract; no GI/solid-glass equivalence.'};
}

;// ../../../../../../../App/src/garage-ar/contracts/bulb-contract.js
const SOURCE_SHA256 = '6879ac01468bc99eb052928d5a4f6f1f3d1cbadec66ce13b9bf9088ad08e4456';
const CONTRACT = 'source_IsShadowRay_white_Transparent:castShadow=false';
const SOURCE_AUDIT_SHA256 = '0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724';
// Validate the complete expected assembly before mutating any mesh.
function applyBulbShadowContract(root, manifest, supportedExtensions) {
  if (!manifest || manifest.source_audit_sha256 !== SOURCE_AUDIT_SHA256 || !['05_GARAGE_L', '06_GARAGE_R'].includes(manifest.stem) || manifest.objects?.length !== 16)
    throw new Error('Invalid bulb assembly manifest');
  for (const ext of ['KHR_materials_transmission', 'KHR_materials_ior'])
    if (!supportedExtensions?.includes(ext)) throw new Error(`Unsupported ${ext}`);
  const expected = new Set(manifest.objects.map(x => x.source));
  if (expected.size !== 16) throw new Error('Duplicate manifest source');
  const first = manifest.stem === '05_GARAGE_L' ? 32 : 48;
  for (let i = first; i < first + 16; i++)
    if (!expected.has(`Left bulb.${String(i).padStart(3, '0')}`)) throw new Error('Unbacked bulb source');
  const meshes = [];
  root.traverse(o => { if (o.isMesh) meshes.push(o); });
  const targets = meshes.filter(o => expected.has(o.userData?.ar_source_component));
  if (targets.length !== 16) throw new Error('Missing or duplicate assigned bulb mesh');
  const seen = new Set();
  for (const o of targets) {
    const d = o.userData;
    if (seen.has(d.ar_source_component) || d.ar_source_sha256 !== SOURCE_SHA256 ||
        d.ar_wall !== manifest.stem || d.ar_shadow_contract !== CONTRACT || d.ar_shadow_contract_version !== 1 ||
        d.ar_source_subset !== 'historical_source_material:bulb' || d.ar_source_audit_sha256 !== SOURCE_AUDIT_SHA256)
      throw new Error('Invalid source-backed bulb metadata');
    seen.add(d.ar_source_component);
    const materials = Array.isArray(o.material) ? o.material : [o.material];
    if (materials.length !== 1 || !materials[0] || materials[0].transmission !== 1 ||
        !Number.isFinite(materials[0].ior) || Math.abs(materials[0].ior - 1.333) > 1e-5 || materials[0].roughness !== 0 || materials[0].metalness !== 0 ||
        materials[0].opacity !== 1 || materials[0].transparent !== false || materials[0].side !== 2 || materials[0].alphaTest !== 0 ||
        ['r','g','b'].some(k => !Number.isFinite(materials[0].color?.[k]) || Math.abs(materials[0].color[k] - 0.8) > 1e-5))
      throw new Error('Invalid native bulb material');
  }
  // Reject incorrectly tagged controls rather than silently modifying their shadows.
  if (meshes.some(o => o.userData?.ar_shadow_contract && !targets.includes(o)))
    throw new Error('Unexpected shadow contract mesh');
  for (const o of targets) o.castShadow = false;
  return { applied: targets.length, untouched: meshes.length - targets.length };
}

;// ../../../../continuation-14/left-lamp-materials/runtime-manifest.json
const runtime_manifest_namespaceObject = /*#__PURE__*/JSON.parse('{"source":"local capture archive","source_sha256":"6879ac01468bc99eb052928d5a4f6f1f3d1cbadec66ce13b9bf9088ad08e4456","C9_audit_sha256":"0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724","C12_repaired_capture":"local capture archive","C12_repaired_capture_sha256":"c751d11ad0b286a6af21f5095d80996a1c0c48ba18dcd6c417915dffcbe4ede5","status":"PLANNED_LEFT_EXACT_SOURCE_CONSTANT_SOCKET_SUBSETS","families":{"plastic":2640,"Emission":1200,"silver":621},"limits":["Native constant active socket mapping only; no complete Principled/radiance/lighting/GI equivalence","Emission source strength20000 is luminous surface only; standard native runtime does not indirectly light other objects","C11 failed empty-reference shadow guard remains FAILED unchanged"],"rows":[{"source":"Left bulb.032","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.15281140804290771],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.032-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.033","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.15281140804290771],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.033-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.034","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.05276846885681152],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.034-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.035","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.05276846885681152],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.035-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.036","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.3692234754562378],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.036-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.037","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.3692234754562378],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.037-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.038","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.272464394569397],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.038-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.039","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,-0.272464394569397],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.039-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.040","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.274914026260376],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.040-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.041","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.274914026260376],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.041-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.043","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.3720088005065918],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.043-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.044","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.05666613578796387],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.044-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.045","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.05666613578796387],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.045-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.046","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.15342509746551514],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.046-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.047","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.15342509746551514],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.234592467546463],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.03036351688206196],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.047-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15},{"source":"Left bulb.042","matrix":[[0.32778334617614746,1.352147421807004e-10,-3.8148123939234894e-17,0.37200498580932617],[-1.3521470054733697e-10,0.3277832269668579,1.1722443105099956e-7,0.17392465472221375],[8.650466248899901e-17,-1.1722443105099956e-7,0.3277832269668579,0.030363555997610092],[0,0,0,1]],"source_dump":"05_GARAGE_L-Left_bulb.042-fresh-source.npz","source_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","matrix_error":7.105427357601002e-15}],"materials":{"plastic":{"constants":{"Base Color":[0.800000011920929,0.800000011920929,0.800000011920929,1],"Metallic":0,"Roughness":0,"IOR":1.4500000476837158,"Alpha":1,"Thin Wall":false,"Normal":[0,0,0],"Weight":0,"Diffuse Roughness":0,"Subsurface Weight":0,"Subsurface Radius":[1,0.20000000298023224,0.10000000149011612],"Subsurface Scale":0.05000000074505806,"Subsurface IOR":1.399999976158142,"Subsurface Anisotropy":0,"Specular IOR Level":0.5,"Specular Tint":[1,1,1,1],"Anisotropic":0,"Anisotropic Rotation":0,"Tangent":[0,0,0],"Transmission Weight":0,"Coat Weight":0,"Coat Roughness":0.029999999329447746,"Coat IOR":1.5,"Coat Tint":[1,1,1,1],"Coat Normal":[0,0,0],"Sheen Weight":0,"Sheen Roughness":0.5,"Sheen Tint":[1,1,1,1],"Emission Color":[1,1,1,1],"Emission Strength":0,"Thin Film Thickness":0,"Thin Film IOR":1.3300000429153442},"doubleSided":true},"Emission":{"constants":{"Base Color":[0.800000011920929,0.800000011920929,0.800000011920929,1],"Metallic":0,"Roughness":0,"IOR":1.4500000476837158,"Alpha":1,"Thin Wall":false,"Normal":[0,0,0],"Weight":0,"Diffuse Roughness":0,"Subsurface Weight":0,"Subsurface Radius":[1,0.20000000298023224,0.10000000149011612],"Subsurface Scale":0.05000000074505806,"Subsurface IOR":1.399999976158142,"Subsurface Anisotropy":0,"Specular IOR Level":0.5,"Specular Tint":[1,1,1,1],"Anisotropic":0,"Anisotropic Rotation":0,"Tangent":[0,0,0],"Transmission Weight":1,"Coat Weight":0,"Coat Roughness":0.029999999329447746,"Coat IOR":1.5,"Coat Tint":[1,1,1,1],"Coat Normal":[0,0,0],"Sheen Weight":0,"Sheen Roughness":0.5,"Sheen Tint":[1,1,1,1],"Emission Color":[0.5805548429489136,0.22875744104385376,0.008749574422836304,1],"Emission Strength":20000,"Thin Film Thickness":0,"Thin Film IOR":1.3300000429153442},"doubleSided":true},"silver":{"constants":{"Base Color":[1,1,1,1],"Metallic":1,"Roughness":0.4000000059604645,"IOR":1.4500000476837158,"Alpha":1,"Thin Wall":false,"Normal":[0,0,0],"Weight":0,"Diffuse Roughness":0,"Subsurface Weight":0,"Subsurface Radius":[1,0.20000000298023224,0.10000000149011612],"Subsurface Scale":0.05000000074505806,"Subsurface IOR":1.399999976158142,"Subsurface Anisotropy":0,"Specular IOR Level":0.5,"Specular Tint":[1,1,1,1],"Anisotropic":0,"Anisotropic Rotation":0,"Tangent":[0,0,0],"Transmission Weight":0,"Coat Weight":0,"Coat Roughness":0.029999999329447746,"Coat IOR":1.5,"Coat Tint":[1,1,1,1],"Coat Normal":[0,0,0],"Sheen Weight":0,"Sheen Roughness":0.5,"Sheen Tint":[1,1,1,1],"Emission Color":[1,1,1,1],"Emission Strength":0,"Thin Film Thickness":0,"Thin Film IOR":1.3300000429153442},"doubleSided":true}}}');
;// ../../../../continuation-13/left-glass/PLAN.json
const PLAN_namespaceObject = /*#__PURE__*/JSON.parse('{"status":"CPU_PLAN_SOURCE_ASSIGNED_GLASS_CONSTANT_CAMERA_BRANCH","source":"local capture archive","source_sha256":"6879ac01468bc99eb052928d5a4f6f1f3d1cbadec66ce13b9bf9088ad08e4456","C9_audit_sha256":"0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724","C12_repaired_capture":"local capture archive","C12_repaired_capture_sha256":"c751d11ad0b286a6af21f5095d80996a1c0c48ba18dcd6c417915dffcbe4ede5","objects":[{"source":"Left bulb.032","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.033","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.034","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.035","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.036","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.037","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.038","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.039","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.040","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.041","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.043","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.044","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.045","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.046","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.047","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176},{"source":"Left bulb.042","source_geometry_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132","glass_assigned_polygons":1088,"glass_slot":5,"glass_polygon_ids":[1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300],"estimated_triangles":2176}],"glass_polygons_total":17408,"estimated_triangles_total":34816,"all16_full_source_geometry_dump_hashes_exact":true,"geometry_sharing_plan":"Allow one serialized mesh only after live C11 selected positions/UVs/corner normals/triangle face IDs prove exact across all16. No GPU memory reuse claim.","source_glass_graph":{"nodes":[{"name":"Material Output","type":"OUTPUT_MATERIAL","inputs":[{"name":"Surface","value":null,"unavailable":false,"enabled":true,"linked":true},{"name":"Volume","value":null,"unavailable":false,"enabled":true,"linked":false},{"name":"Displacement","value":[0,0,0],"unavailable":false,"enabled":true,"linked":false},{"name":"Thickness","value":0,"unavailable":false,"enabled":true,"linked":false}]},{"name":"Mix Shader","type":"MIX_SHADER","inputs":[{"name":"Factor","value":0.5,"unavailable":false,"enabled":true,"linked":true},{"name":"Shader","value":null,"unavailable":false,"enabled":true,"linked":true},{"name":"Shader","value":null,"unavailable":false,"enabled":true,"linked":true}]},{"name":"Light Path","type":"LIGHT_PATH","inputs":[]},{"name":"Principled BSDF","type":"BSDF_PRINCIPLED","inputs":[{"name":"Base Color","value":[0.800000011920929,0.800000011920929,0.800000011920929,1],"unavailable":false,"enabled":true,"linked":false},{"name":"Metallic","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Roughness","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"IOR","value":1.3329999446868896,"unavailable":false,"enabled":true,"linked":false},{"name":"Alpha","value":1,"unavailable":false,"enabled":true,"linked":false},{"name":"Thin Wall","value":false,"unavailable":false,"enabled":true,"linked":false},{"name":"Normal","value":[0,0,0],"unavailable":false,"enabled":true,"linked":false},{"name":"Weight","value":0,"unavailable":true,"enabled":false,"linked":false},{"name":"Diffuse Roughness","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Subsurface Weight","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Subsurface Radius","value":[1,0.20000000298023224,0.10000000149011612],"unavailable":false,"enabled":true,"linked":false},{"name":"Subsurface Scale","value":0.05000000074505806,"unavailable":false,"enabled":true,"linked":false},{"name":"Subsurface IOR","value":1.399999976158142,"unavailable":true,"enabled":false,"linked":false},{"name":"Subsurface Anisotropy","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Specular IOR Level","value":0.5,"unavailable":false,"enabled":true,"linked":false},{"name":"Specular Tint","value":[1,1,1,1],"unavailable":false,"enabled":true,"linked":false},{"name":"Anisotropic","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Anisotropic Rotation","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Tangent","value":[0,0,0],"unavailable":false,"enabled":true,"linked":false},{"name":"Transmission Weight","value":1,"unavailable":false,"enabled":true,"linked":false},{"name":"Coat Weight","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Coat Roughness","value":0.029999999329447746,"unavailable":false,"enabled":true,"linked":false},{"name":"Coat IOR","value":1.5,"unavailable":false,"enabled":true,"linked":false},{"name":"Coat Tint","value":[1,1,1,1],"unavailable":false,"enabled":true,"linked":false},{"name":"Coat Normal","value":[0,0,0],"unavailable":false,"enabled":true,"linked":false},{"name":"Sheen Weight","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Sheen Roughness","value":0.5,"unavailable":false,"enabled":true,"linked":false},{"name":"Sheen Tint","value":[1,1,1,1],"unavailable":false,"enabled":true,"linked":false},{"name":"Emission Color","value":[1,1,1,1],"unavailable":false,"enabled":true,"linked":false},{"name":"Emission Strength","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Thin Film Thickness","value":0,"unavailable":false,"enabled":true,"linked":false},{"name":"Thin Film IOR","value":1.3300000429153442,"unavailable":false,"enabled":true,"linked":false}]},{"name":"Transparent BSDF","type":"BSDF_TRANSPARENT","inputs":[{"name":"Color","value":[1,1,1,1],"unavailable":false,"enabled":true,"linked":false},{"name":"Weight","value":0,"unavailable":true,"enabled":false,"linked":false}]}],"links":[{"from_node":"Mix Shader","from_socket":"Shader","to_node":"Material Output","to_socket":"Surface"},{"from_node":"Principled BSDF","from_socket":"BSDF","to_node":"Mix Shader","to_socket":"Shader"},{"from_node":"Light Path","from_socket":"Is Shadow Ray","to_node":"Mix Shader","to_socket":"Factor"},{"from_node":"Transparent BSDF","from_socket":"BSDF","to_node":"Mix Shader","to_socket":"Shader"}]},"camera_branch_constants":{"Base Color":[0.800000011920929,0.800000011920929,0.800000011920929,1],"Metallic":0,"Roughness":0,"IOR":1.3329999446868896,"Alpha":1,"Transmission Weight":1,"Specular IOR Level":0.5,"Thin Wall":false,"Emission Strength":0},"shadow_branch":"LightPath IsShadowRay Mix -> white Transparent; actual duplicate Shader input indices require live graph gate.","runtime_contract":"Final used material maps camera-branch constant sockets through KHR_materials_transmission/ior; actual source-glass meshes only castShadow=false. No full glass/GI/source-equivalence claim.","no_bake_needed":true,"unavailable_Weight":"Stored zero; never assigned or forced","pending":["Root heavy slot","Live C11 source graph/indexed Mix route and all-only-glass extraction","Independent cyclic source geometry/UV/normal/material bindings and mutation controls","Matched one-lamp source/proxy camera view and scoped hardware browser if practical"],"limits":["C11 empty-shadow-reference guard remains FAILED; no threshold retune or GI approval","Source physical solid glass vs browser transmission/zero-volume behavior remains engine dependent","No App/Publishing/source/print/shared handover writes"]}');
;// ../../../../../../../App/src/garage-ar/contracts/bulb-manifest.json
const bulb_manifest_namespaceObject = /*#__PURE__*/JSON.parse('{"yv":[{"stem":"05_GARAGE_L","source_audit_sha256":"0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724","candidate":"05_GARAGE_L-source-bulb-subset.glb","sha256":"4178c24ac6de57cf16f1c214703ef82eed9a6e7bdefa267b9aaaafe305256b4d","bytes":3719244,"objects":[{"source":"Left bulb.032","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.032-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.033","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.033-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.034","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.034-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.035","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.035-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.036","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.036-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.037","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.037-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.038","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.038-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.039","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.039-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.040","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.040-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.041","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.041-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.043","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.043-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.044","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.044-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.045","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.045-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.046","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.046-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.047","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.047-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.042","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"05_GARAGE_L-Left_bulb.042-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"}],"assigned_polygons":9472,"triangles":18944,"original_corrected_binary_prefix_exact":true,"unused_original_attributes_retained_in_binary":true},{"stem":"06_GARAGE_R","source_audit_sha256":"0fd6fa2802c64f05acd50e0ae7dbd5018e8aef77a4041b6ca74b9a5458dec724","candidate":"06_GARAGE_R-source-bulb-subset.glb","sha256":"a03190355ffa693631994ca427a4bd9e5871c1025a7746eb44db754c7bdd98f1","bytes":3719256,"objects":[{"source":"Left bulb.048","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.048-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.049","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.049-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.050","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.050-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.051","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.051-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.052","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.052-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.053","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.053-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.054","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.054-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.055","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.055-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.056","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.056-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.057","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.057-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.058","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.058-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.059","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.059-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.060","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.060-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.061","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.061-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.062","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.062-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"},{"source":"Left bulb.063","source_assigned_bulb_polygons":592,"triangles":1184,"selected_original_triangle_indices":[1200,1201,1202,1203,1204,1205,1206,1207,1208,1209,1210,1211,1212,1213,1214,1215,1216,1217,1218,1219,1220,1221,1222,1223,1224,1225,1226,1227,1228,1229,1230,1231,1232,1233,1234,1235,1236,1237,1238,1239,1240,1241,1242,1243,1244,1245,1246,1247,1248,1249,1250,1251,1252,1253,1254,1255,1256,1257,1258,1259,1260,1261,1262,1263,1264,1265,1266,1267,1268,1269,1270,1271,1272,1273,1274,1275,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286,1287,1288,1289,1290,1291,1292,1293,1294,1295,1296,1297,1298,1299,1300,1301,1302,1303,1304,1305,1306,1307,1308,1309,1310,1311,1312,1313,1314,1315,1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326,1327,1328,1329,1330,1331,1332,1333,1334,1335,1336,1337,1338,1339,1340,1341,1342,1343,1344,1345,1346,1347,1348,1349,1350,1351,1352,1353,1354,1355,1356,1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367,1368,1369,1370,1371,1372,1373,1374,1375,1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387,1388,1389,1390,1391,1392,1393,1394,1395,1396,1397,1398,1399,1400,1401,1402,1403,1404,1405,1406,1407,1408,1409,1410,1411,1412,1413,1414,1415,1416,1417,1418,1419,1420,1421,1422,1423,1424,1425,1426,1427,1428,1429,1430,1431,1432,1433,1434,1435,1436,1437,1438,1439,1440,1441,1442,1443,1444,1445,1446,1447,1448,1449,1450,1451,1452,1453,1454,1455,1456,1457,1458,1459,1460,1461,1462,1463,1464,1465,1466,1467,1468,1469,1470,1471,1472,1473,1474,1475,1476,1477,1478,1479,1480,1481,1482,1483,1484,1485,1486,1487,1488,1489,1490,1491,1492,1493,1494,1495,1496,1497,1498,1499,1500,1501,1502,1503,1504,1505,1506,1507,1508,1509,1510,1511,1512,1513,1514,1515,1516,1517,1518,1519,1520,1521,1522,1523,1524,1525,1526,1527,1528,1529,1530,1531,1532,1533,1534,1535,1536,1537,1538,1539,1540,1541,1542,1543,1544,1545,1546,1547,1548,1549,1550,1551,1552,1553,1554,1555,1556,1557,1558,1559,1560,1561,1562,1563,1564,1565,1566,1567,1568,1569,1570,1571,1572,1573,1574,1575,1576,1577,1578,1579,1580,1581,1582,1583,1584,1585,1586,1587,1588,1589,1590,1591,1592,1593,1594,1595,1596,1597,1598,1599,1600,1601,1602,1603,1604,1605,1606,1607,1608,1609,1610,1611,1612,1613,1614,1615,1616,1617,1618,1619,1620,1621,1622,1623,1624,1625,1626,1627,1628,1629,1630,1631,1632,1633,1634,1635,1636,1637,1638,1639,1640,1641,1642,1643,1644,1645,1646,1647,1648,1649,1650,1651,1652,1653,1654,1655,1656,1657,1658,1659,1660,1661,1662,1663,1664,1665,1666,1667,1668,1669,1670,1671,1672,1673,1674,1675,1676,1677,1678,1679,1680,1681,1682,1683,1684,1685,1686,1687,1688,1689,1690,1691,1692,1693,1694,1695,1696,1697,1698,1699,1700,1701,1702,1703,1704,1705,1706,1707,1708,1709,1710,1711,1712,1713,1714,1715,1716,1717,1718,1719,1720,1721,1722,1723,1724,1725,1726,1727,1728,1729,1730,1731,1732,1733,1734,1735,1736,1737,1738,1739,1740,1741,1742,1743,1744,1745,1746,1747,1748,1749,1750,1751,1752,1753,1754,1755,1756,1757,1758,1759,1760,1761,1762,1763,1764,1765,1766,1767,1768,1769,1770,1771,1772,1773,1774,1775,1776,1777,1778,1779,1780,1781,1782,1783,1784,1785,1786,1787,1788,1789,1790,1791,1792,1793,1794,1795,1796,1797,1798,1799,1800,1801,1802,1803,1804,1805,1806,1807,1808,1809,1810,1811,1812,1813,1814,1815,1816,1817,1818,1819,1820,1821,1822,1823,1824,1825,1826,1827,1828,1829,1830,1831,1832,1833,1834,1835,1836,1837,1838,1839,1840,1841,1842,1843,1844,1845,1846,1847,1848,1849,1850,1851,1852,1853,1854,1855,1856,1857,1858,1859,1860,1861,1862,1863,1864,1865,1866,1867,1868,1869,1870,1871,1872,1873,1874,1875,1876,1877,1878,1879,1880,1881,1882,1883,1884,1885,1886,1887,1888,1889,1890,1891,1892,1893,1894,1895,1896,1897,1898,1899,1900,1901,1902,1903,1904,1905,1906,1907,1908,1909,1910,1911,1912,1913,1914,1915,1916,1917,1918,1919,1920,1921,1922,1923,1924,1925,1926,1927,1928,1929,1930,1931,1932,1933,1934,1935,1936,1937,1938,1939,1940,1941,1942,1943,1944,1945,1946,1947,1948,1949,1950,1951,1952,1953,1954,1955,1956,1957,1958,1959,1960,1961,1962,1963,1964,1965,1966,1967,1968,1969,1970,1971,1972,1973,1974,1975,1976,1977,1978,1979,1980,1981,1982,1983,1984,1985,1986,1987,1988,1989,1990,1991,1992,1993,1994,1995,1996,1997,1998,1999,2000,2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032,2033,2034,2035,2036,2037,2038,2039,2040,2041,2042,2043,2044,2045,2046,2047,2048,2049,2050,2051,2052,2053,2054,2055,2056,2057,2058,2059,2060,2061,2062,2063,2064,2065,2066,2067,2068,2069,2070,2071,2072,2073,2074,2075,2076,2077,2078,2079,2080,2081,2082,2083,2084,2085,2086,2087,2088,2089,2090,2091,2092,2093,2094,2095,2096,2097,2098,2099,2100,2101,2102,2103,2104,2105,2106,2107,2108,2109,2110,2111,2112,2113,2114,2115,2116,2117,2118,2119,2120,2121,2122,2123,2124,2125,2126,2127,2128,2129,2130,2131,2132,2133,2134,2135,2136,2137,2138,2139,2140,2141,2142,2143,2144,2145,2146,2147,2148,2149,2150,2151,2152,2153,2154,2155,2156,2157,2158,2159,2160,2161,2162,2163,2164,2165,2166,2167,2168,2169,2170,2171,2172,2173,2174,2175,2176,2177,2178,2179,2180,2181,2182,2183,2184,2185,2186,2187,2188,2189,2190,2191,2192,2193,2194,2195,2196,2197,2198,2199,2200,2201,2202,2203,2204,2205,2206,2207,2208,2209,2210,2211,2212,2213,2214,2215,2216,2217,2218,2219,2220,2221,2222,2223,2224,2225,2226,2227,2228,2229,2230,2231,2232,2233,2234,2235,2236,2237,2238,2239,2240,2241,2242,2243,2244,2245,2246,2247,2248,2249,2250,2251,2252,2253,2254,2255,2256,2257,2258,2259,2260,2261,2262,2263,2264,2265,2266,2267,2268,2269,2270,2271,2272,2273,2274,2275,2276,2277,2278,2279,2280,2281,2282,2283,2284,2285,2286,2287,2288,2289,2290,2291,2292,2293,2294,2295,2296,2297,2298,2299,2300,2301,2302,2303,2304,2305,2306,2307,2308,2309,2310,2311,2312,2313,2314,2315,2316,2317,2318,2319,2320,2321,2322,2323,2324,2325,2326,2327,2328,2329,2330,2331,2332,2333,2334,2335,2336,2337,2338,2339,2340,2341,2342,2343,2344,2345,2346,2347,2348,2349,2350,2351,2352,2353,2354,2355,2356,2357,2358,2359,2360,2361,2362,2363,2364,2365,2366,2367,2368,2369,2370,2371,2372,2373,2374,2375,2376,2377,2378,2379,2380,2381,2382,2383],"source_polygon_per_triangle":[621,621,622,622,623,623,624,624,625,625,626,626,627,627,628,628,629,629,630,630,631,631,632,632,633,633,634,634,635,635,636,636,637,637,638,638,639,639,640,640,641,641,642,642,643,643,644,644,645,645,646,646,647,647,648,648,649,649,650,650,651,651,652,652,653,653,654,654,655,655,656,656,657,657,658,658,659,659,660,660,661,661,662,662,663,663,664,664,665,665,666,666,667,667,668,668,669,669,670,670,671,671,672,672,673,673,674,674,675,675,676,676,677,677,678,678,679,679,680,680,681,681,682,682,683,683,684,684,685,685,686,686,687,687,688,688,689,689,690,690,691,691,692,692,693,693,694,694,695,695,696,696,697,697,698,698,699,699,700,700,701,701,702,702,703,703,704,704,705,705,706,706,707,707,708,708,709,709,710,710,711,711,712,712,713,713,714,714,715,715,716,716,717,717,718,718,719,719,720,720,721,721,722,722,723,723,724,724,725,725,726,726,727,727,728,728,729,729,730,730,731,731,732,732,733,733,734,734,735,735,736,736,737,737,738,738,739,739,740,740,741,741,742,742,743,743,744,744,745,745,746,746,747,747,748,748,749,749,750,750,751,751,752,752,753,753,754,754,755,755,756,756,757,757,758,758,759,759,760,760,761,761,762,762,763,763,764,764,765,765,766,766,767,767,768,768,769,769,770,770,771,771,772,772,773,773,774,774,775,775,776,776,777,777,778,778,779,779,780,780,781,781,782,782,783,783,784,784,785,785,786,786,787,787,788,788,789,789,790,790,791,791,792,792,793,793,794,794,795,795,796,796,797,797,798,798,799,799,800,800,801,801,802,802,803,803,804,804,805,805,806,806,807,807,808,808,809,809,810,810,811,811,812,812,813,813,814,814,815,815,816,816,817,817,818,818,819,819,820,820,821,821,822,822,823,823,824,824,825,825,826,826,827,827,828,828,829,829,830,830,831,831,832,832,833,833,834,834,835,835,836,836,837,837,838,838,839,839,840,840,841,841,842,842,843,843,844,844,845,845,846,846,847,847,848,848,849,849,850,850,851,851,852,852,853,853,854,854,855,855,856,856,857,857,858,858,859,859,860,860,861,861,862,862,863,863,864,864,865,865,866,866,867,867,868,868,869,869,870,870,871,871,872,872,873,873,874,874,875,875,876,876,877,877,878,878,879,879,880,880,881,881,882,882,883,883,884,884,885,885,886,886,887,887,888,888,889,889,890,890,891,891,892,892,893,893,894,894,895,895,896,896,897,897,898,898,899,899,900,900,901,901,902,902,903,903,904,904,905,905,906,906,907,907,908,908,909,909,910,910,911,911,912,912,913,913,914,914,915,915,916,916,917,917,918,918,919,919,920,920,921,921,922,922,923,923,924,924,925,925,926,926,927,927,928,928,929,929,930,930,931,931,932,932,933,933,934,934,935,935,936,936,937,937,938,938,939,939,940,940,941,941,942,942,943,943,944,944,945,945,946,946,947,947,948,948,949,949,950,950,951,951,952,952,953,953,954,954,955,955,956,956,957,957,958,958,959,959,960,960,961,961,962,962,963,963,964,964,965,965,966,966,967,967,968,968,969,969,970,970,971,971,972,972,973,973,974,974,975,975,976,976,977,977,978,978,979,979,980,980,981,981,982,982,983,983,984,984,985,985,986,986,987,987,988,988,989,989,990,990,991,991,992,992,993,993,994,994,995,995,996,996,997,997,998,998,999,999,1000,1000,1001,1001,1002,1002,1003,1003,1004,1004,1005,1005,1006,1006,1007,1007,1008,1008,1009,1009,1010,1010,1011,1011,1012,1012,1013,1013,1014,1014,1015,1015,1016,1016,1017,1017,1018,1018,1019,1019,1020,1020,1021,1021,1022,1022,1023,1023,1024,1024,1025,1025,1026,1026,1027,1027,1028,1028,1029,1029,1030,1030,1031,1031,1032,1032,1033,1033,1034,1034,1035,1035,1036,1036,1037,1037,1038,1038,1039,1039,1040,1040,1041,1041,1042,1042,1043,1043,1044,1044,1045,1045,1046,1046,1047,1047,1048,1048,1049,1049,1050,1050,1051,1051,1052,1052,1053,1053,1054,1054,1055,1055,1056,1056,1057,1057,1058,1058,1059,1059,1060,1060,1061,1061,1062,1062,1063,1063,1064,1064,1065,1065,1066,1066,1067,1067,1068,1068,1069,1069,1070,1070,1071,1071,1072,1072,1073,1073,1074,1074,1075,1075,1076,1076,1077,1077,1078,1078,1079,1079,1080,1080,1081,1081,1082,1082,1083,1083,1084,1084,1085,1085,1086,1086,1087,1087,1088,1088,1089,1089,1090,1090,1091,1091,1092,1092,1093,1093,1094,1094,1095,1095,1096,1096,1097,1097,1098,1098,1099,1099,1100,1100,1101,1101,1102,1102,1103,1103,1104,1104,1105,1105,1106,1106,1107,1107,1108,1108,1109,1109,1110,1110,1111,1111,1112,1112,1113,1113,1114,1114,1115,1115,1116,1116,1117,1117,1118,1118,1119,1119,1120,1120,1121,1121,1122,1122,1123,1123,1124,1124,1125,1125,1126,1126,1127,1127,1128,1128,1129,1129,1130,1130,1131,1131,1132,1132,1133,1133,1134,1134,1135,1135,1136,1136,1137,1137,1138,1138,1139,1139,1140,1140,1141,1141,1142,1142,1143,1143,1144,1144,1145,1145,1146,1146,1147,1147,1148,1148,1149,1149,1150,1150,1151,1151,1152,1152,1153,1153,1154,1154,1155,1155,1156,1156,1157,1157,1158,1158,1159,1159,1160,1160,1161,1161,1162,1162,1163,1163,1164,1164,1165,1165,1166,1166,1167,1167,1168,1168,1169,1169,1170,1170,1171,1171,1172,1172,1173,1173,1174,1174,1175,1175,1176,1176,1177,1177,1178,1178,1179,1179,1180,1180,1181,1181,1182,1182,1183,1183,1184,1184,1185,1185,1186,1186,1187,1187,1188,1188,1189,1189,1190,1190,1191,1191,1192,1192,1193,1193,1194,1194,1195,1195,1196,1196,1197,1197,1198,1198,1199,1199,1200,1200,1201,1201,1202,1202,1203,1203,1204,1204,1205,1205,1206,1206,1207,1207,1208,1208,1209,1209,1210,1210,1211,1211,1212,1212],"all_source_bulb_polygons_covered":true,"other_source_materials_excluded":true,"cyclic_source_polygon_winding_preserved":true,"source_geometry_dump":"06_GARAGE_R-Left_bulb.063-fresh-source.npz","source_geometry_dump_sha256":"69cebfff5ecd60b2d37512a2d59ac9cd791555427640e4792effff7148203132"}],"assigned_polygons":9472,"triangles":18944,"original_corrected_binary_prefix_exact":true,"unused_original_attributes_retained_in_binary":true}]}');
;// ./left-source-contracts.mjs







function validateGarageSourceContracts(model) {
  const extensions = model.userData.garageSourceExtensions;
  const view = roles => ({traverse: visit => model.traverse(mesh => {
    if (mesh.isMesh && roles.includes(mesh.userData.ar_source_subset?.split(':')[1])) visit(mesh);
  })});
  return {
    lamp: validateLampContract(view(['plastic', 'Emission', 'silver']), runtime_manifest_namespaceObject, extensions),
    glass: applyGlassContract(view(['glass']), PLAN_namespaceObject, extensions),
    bulb: applyBulbShadowContract(view(['bulb']),
      bulb_manifest_namespaceObject.yv.find(wall => wall.stem === '05_GARAGE_L'), extensions),
  };
}

;// ../../../../../../../App/src/garage-ar/baked-pane-contracts.js
/** Validate the compact window geometry before enabling the one-pass material. */
function validateBakedGarageWindows(model) {
  const panes=[]
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    const materials=Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    if(mesh.userData.ar_source_subset || materials.some(material=>material.transmission>0))
      throw Error('Baked Garage variant includes a source lamp or transmission material')
    if(materials.length===1 && materials[0].name==='Garage window source response')panes.push(mesh)
  })
  const [pane]=panes
  const finitePair=(data,max)=>Array.isArray(data) && data.length===2 && data.every(value=>Number.isFinite(value) && value>0 && value<=max)
  if(panes.length!==1 || pane.geometry.getAttribute('position')?.count!==64 || pane.geometry.index?.count!==96 ||
      pane.geometry.getAttribute('uv1')?.count!==64 || pane.material.emissiveMap?.channel!==1 ||
      !pane.material.normalMap || pane.material.transparent || pane.material.opacity!==1 ||
      !finitePair(pane.userData.garageBulbDepthRatio,2) || !finitePair(pane.userData.garageBulbAtlasSpan,1))
    throw Error('Invalid baked Garage pane geometry or material binding')
  return {representation:'baked-pane-v1',panes:16,windowTriangles:32,transmission:false}
}

function baked_pane_contracts_validateGarageSourceContracts() {
  throw Error('This Garage build requires the baked-pane model')
}

;// ../../../../../../../App/src/garage-ar/window-print-match.js
const WINDOW_PANES=16

function paneCoordinates(THREE,geometry) {
  const positions=geometry.getAttribute('position')
  const index=geometry.getIndex()
  if(positions.count!==WINDOW_PANES*4 || index?.count!==WINDOW_PANES*6)
    throw Error('Expected sixteen indexed Garage window panes')
  const seen=new Set(),panes=[]
  for(let i=0;i<index.count;i+=6){
    const corners=[...new Set(Array.from({length:6},(_,j)=>index.getX(i+j)))]
    if(corners.length!==4 || corners.some(vertex=>vertex>=positions.count || seen.has(vertex)))
      throw Error('Garage pane corners must be independent')
    corners.forEach(vertex=>seen.add(vertex))
    const x=corners.map(vertex=>positions.getX(vertex))
    const y=corners.map(vertex=>positions.getY(vertex))
    const x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(...y),y1=Math.max(...y)
    if(x1===x0 || y1===y0 || y0*y1<=0)throw Error('Unexpected Garage window bounds')
    panes.push({corners,x0,x1,y0,y1,row:Number(y1<0)})
  }
  panes.sort((a,b)=>a.row-b.row||a.x0-b.x0)
  if(panes.filter(pane=>pane.row===0).length!==8)throw Error('Expected two eight-pane Garage window rows')
  const coordinates=new Float32Array(positions.count*3)
  panes.forEach(({corners,x0,x1,y0,y1},id)=>{
    for(const vertex of corners)
      coordinates.set([(positions.getX(vertex)-x0)/(x1-x0),(y1-positions.getY(vertex))/(y1-y0),id],vertex*3)
  })
  return new THREE.BufferAttribute(coordinates,3)
}

function validateGlow(panes) {
  const ranges=[[.19,.81],[.17,.83],[.10,.73],[.12,.84],[2,20],...Array(9).fill([0,1.18])]
  if(!Array.isArray(panes) || panes.length!==WINDOW_PANES ||
    !panes.every(values=>Array.isArray(values) && values.length===ranges.length &&
      values.every((value,i)=>Number.isFinite(value)&&value>=ranges[i][0]&&value<=ranges[i][1])))
    throw Error('Invalid Garage window print profile')
}

function addBulbParallax(THREE,shader,{garageBulbDepthRatio,garageBulbAtlasSpan}) {
  shader.uniforms.garageBulbDepthRatio={value:new THREE.Vector2(...garageBulbDepthRatio)}
  shader.uniforms.garageBulbAtlasSpan={value:new THREE.Vector2(...garageBulbAtlasSpan)}
  shader.vertexShader=`
    varying vec3 garagePaneRight;
    varying vec3 garagePaneDown;
    ${shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      garagePaneRight = normalize(modelViewMatrix[0].xyz);
      garagePaneDown = -normalize(modelViewMatrix[1].xyz);
    `)}
  `
  shader.fragmentShader=`
    uniform vec2 garageBulbDepthRatio;
    uniform vec2 garageBulbAtlasSpan;
    varying vec3 garagePaneRight;
    varying vec3 garagePaneDown;
    ${shader.fragmentShader.replace('#include <emissivemap_fragment>', `
      vec3 eyeRay = isOrthographic ? vec3(0.0, 0.0, 1.0) : normalize(vViewPosition);
      vec3 paneNormal = normalize(cross(garagePaneRight, garagePaneDown));
      // The captured halo includes scattering through the pane. Refract the
      // view direction before shifting it so that the halo remains readable.
      float cosine = dot(eyeRay, paneNormal);
      const float eta = 1.0 / 1.5;
      float facing = sqrt(1.0 - eta * eta * (1.0 - cosine * cosine));
      vec2 tilt = eta * vec2(dot(eyeRay, garagePaneRight), dot(eyeRay, garagePaneDown)) / facing;
      vec2 surface = garagePaneVarying.xy;
      vec2 bulbPlane = surface - 0.65 * garageBulbDepthRatio * tilt;
      // The frame occludes rays that leave this pane. Sample within its atlas tile.
      vec2 throughPane = smoothstep(vec2(-0.11), vec2(0.02), bulbPlane)
        * (1.0 - smoothstep(vec2(0.98), vec2(1.11), bulbPlane));
      vec2 bulbUv = vEmissiveMapUv + (clamp(bulbPlane, 0.0, 1.0) - surface) * garageBulbAtlasSpan;
      vec3 paneScatter = texture2D(emissiveMap, vEmissiveMapUv).rgb;
      vec3 bulbRadiance = texture2D(emissiveMap, bulbUv).rgb * throughPane.x * throughPane.y;
      totalEmissiveRadiance *= mix(paneScatter, bulbRadiance, 0.75);
    `)}
  `
}

/** Apply the measured print halos in pane coordinates, after the original glass shading. */
function createWindowPrintMatch(THREE,model,isMatchEnabled) {
  const baked=model.userData.garageWindowRepresentation==='baked-pane-v1'
  let active=false
  let uniforms=null
  function install() {
    const windowMeshes=[]
    model.traverse(mesh=>{
      if(mesh.isMesh&&mesh.material.name==='Garage window source response')windowMeshes.push(mesh)
    })
    if(windowMeshes.length!==1)throw Error('Expected a single Garage window material binding')
    const mesh=windowMeshes[0]
    const vectors=Type=>Array.from({length:WINDOW_PANES},()=>new Type())
    uniforms={
      garageGlowEnabled:{value:0},
      ...(baked?{garageGlowParallax:{value:0}}:{}),
      garagePaneCenterScale:{value:vectors(THREE.Vector4)},
      garagePaneBasePower:{value:vectors(THREE.Vector4)},
      garagePaneHalo:{value:vectors(THREE.Vector3)},
      garagePaneCore:{value:vectors(THREE.Vector3)},
    }
    mesh.geometry.setAttribute('garagePaneCoords',paneCoordinates(THREE,mesh.geometry))
    mesh.onBeforeRender=renderer=>{
      uniforms.garageGlowEnabled.value=Number(active&&isMatchEnabled()&&renderer.getRenderTarget()===null)
    }
    mesh.material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,uniforms)
      shader.vertexShader=`
        attribute vec3 garagePaneCoords;
        varying vec3 garagePaneVarying;
        ${shader.vertexShader.replace('#include <begin_vertex>',`
          #include <begin_vertex>
          garagePaneVarying = garagePaneCoords;
        `)}
      `
      shader.fragmentShader=`
        varying vec3 garagePaneVarying;
        uniform float garageGlowEnabled;
        ${baked?'uniform float garageGlowParallax;':''}
        uniform vec4 garagePaneCenterScale[16];
        uniform vec4 garagePaneBasePower[16];
        uniform vec3 garagePaneHalo[16];
        uniform vec3 garagePaneCore[16];
        ${shader.fragmentShader.replace('#include <colorspace_fragment>',`
          #include <colorspace_fragment>
          if (garageGlowEnabled > 0.0) {
            int pane = int(garagePaneVarying.z + 0.5);
            vec4 shape = garagePaneCenterScale[pane];
            vec4 tint = garagePaneBasePower[pane];
            vec2 offset = (garagePaneVarying.xy - shape.xy) * shape.zw;
            ${baked?`
              if (garageGlowParallax > 0.0) {
                vec2 glowPosition = mix(garagePaneVarying.xy, bulbPlane, garageGlowParallax);
                offset = (glowPosition - shape.xy) * shape.zw;
              }
            `:''}
            float radius = -0.5 * dot(offset, offset);
            float halo = exp(radius);
            float core = exp(radius * tint.w);
            ${baked?`
              if (garageGlowParallax > 0.0) {
                float frameVisibility = mix(1.0, throughPane.x * throughPane.y, garageGlowParallax);
                halo *= frameVisibility;
                core *= frameVisibility;
              }
            `:''}
            vec3 printColor = (1.0 - halo) * tint.rgb
              + (halo - core) * garagePaneHalo[pane] + core * garagePaneCore[pane];
            gl_FragColor.rgb = clamp(mix(gl_FragColor.rgb, printColor, 0.80 + 0.18 * core), 0.0, 1.0);
          }
        `)}
      `
      if(baked)addBulbParallax(THREE,shader,mesh.userData)
    }
    mesh.material.needsUpdate=true
  }
  function setProfile(panes,parallax=0) {
    if(!Number.isFinite(parallax)||parallax<0||parallax>1||(parallax>0&&(!baked||panes===undefined)))
      throw Error('Invalid Garage window glow parallax')
    if(panes===undefined){
      active=false
      return
    }
    validateGlow(panes)
    if(!uniforms)install()
    if(baked)uniforms.garageGlowParallax.value=parallax
    panes.forEach(([x,y,sx,sy,power,r,g,b,hr,hg,hb,cr,cg,cb],i)=>{
      uniforms.garagePaneCenterScale.value[i].set(x,y,1/sx,1/sy)
      uniforms.garagePaneBasePower.value[i].set(r,g,b,power)
      uniforms.garagePaneHalo.value[i].set(hr,hg,hb)
      uniforms.garagePaneCore.value[i].set(cr,cg,cb)
    })
    active=true
  }
  if(baked)install()
  return {setProfile}
}

;// ../../../../../../../App/src/full-wall/runtime/machine-effects.js
/* Source-mounted effects. No timers, renderer, audio, global materials or DOM ownership. */
const createMachineEffects = (function (root) {
  'use strict';
  return function createMachineEffects(options) {
    const {THREE, model} = options;
    if (!THREE || !model) throw new Error('createMachineEffects requires THREE and model');
    const count = Math.max(8, Math.min(96, Math.floor(options.particleCount || 96)));
    const gauges = [], lamps = [], outlets = [], valves = [], overlays = [];
    const axis = new THREE.Vector3(0, 0, 1), turn = new THREE.Quaternion();
    const state = {disposed:false, activeParticles:0, pressure:0.48, simulatedSeconds:0, releasing:false};
    let steamEnabled=true, interactive=false;
    let haloTexture=null;
    function getHaloTexture(){
      if(haloTexture)return haloTexture;
      const edge=32,pixels=new Uint8Array(edge*edge*4);
      for(let y=0;y<edge;y++)for(let x=0;x<edge;x++){
        const r=Math.hypot((x+.5)/edge*2-1,(y+.5)/edge*2-1),i=(y*edge+x)*4;
        pixels[i]=255;pixels[i+1]=255;pixels[i+2]=255;pixels[i+3]=Math.round(255*Math.pow(Math.max(0,1-r),2));
      }
      haloTexture=new THREE.DataTexture(pixels,edge,edge,THREE.RGBAFormat);
      haloTexture.minFilter=THREE.LinearFilter;haloTexture.magFilter=THREE.LinearFilter;haloTexture.needsUpdate=true;return haloTexture;
    }
    // Source joints have different release characters. All reuse one small particle pool.
    const profiles=[
      {name:'fine hiss',period:3.7,duration:2.3,rate:17,speed:.060,life:1.25,size:.044,opacity:.22},
      {name:'rolling plume',period:5.3,duration:2.5,rate:20,speed:.045,life:2.25,size:.094,opacity:.26},
      {name:'double pulse',period:2.9,duration:1.0,rate:28,speed:.095,life:1.35,size:.060,opacity:.29},
      {name:'pressure release',period:6.7,duration:1.8,rate:24,speed:.080,life:1.8,size:.080,opacity:.27}
    ];
    let emittingOutlets=0;
    // Angles measured from the actual 0–30 artwork, not an assumed uniform sweep.
    const printedValues=[0,5,10,15,20,25,30];
    const printedAngles=[235.3142857143,192.4,142.9333333333,92.15,41,-9,-59.8];
    function addGauge(object,data) {
      const known=/Steam[ _]Pressure[ _]Gauge\.?03[345]_Needle/.test(object.name);
      const values=Array.isArray(data.gauge_tick_values)?data.gauge_tick_values:(known?printedValues:null);
      const angles=Array.isArray(data.gauge_tick_angles)?data.gauge_tick_angles:(known?printedAngles:null);
      const calibrated=!!(values && angles && values.length>=2 && values.length===angles.length && values.every(Number.isFinite) && angles.every(Number.isFinite) && values.every((v,i)=>!i || v>values[i-1]));
      const index=gauges.length;
      gauges.push({object,base:object.quaternion.clone(),index,values,angles,calibrated,
        sourceAngle:Number.isFinite(data.gauge_source_angle_degrees)?data.gauge_source_angle_degrees:-41.54468349,
        value:calibrated?values[values.length-1]:0,target:calibrated?values[values.length-1]:0,override:null,
        idle:Number.isFinite(data.gauge_idle_value)?data.gauge_idle_value:[12,15,18][index%3],
        boost:Number.isFinite(data.gauge_boost_value)?data.gauge_boost_value:[24,27,29][index%3],
        response:Number.isFinite(data.gauge_response_seconds)?Math.max(.1,data.gauge_response_seconds):[.9,1.2,1.5][index%3]});
    }
    function applyGauge(gauge) {
      if(!gauge.calibrated){gauge.object.quaternion.copy(gauge.base);return;}
      const last=gauge.values.length-1;
      const value=Math.max(gauge.values[0],Math.min(gauge.values[last],gauge.value));
      let i=0;while(i<last-1 && value>gauge.values[i+1])i++;
      const fraction=(value-gauge.values[i])/(gauge.values[i+1]-gauge.values[i]);
      gauge.angle=gauge.angles[i]+fraction*(gauge.angles[i+1]-gauge.angles[i]);
      turn.setFromAxisAngle(axis,(gauge.angle-gauge.sourceAngle)*Math.PI/180);
      gauge.object.quaternion.copy(gauge.base).multiply(turn);
    }
    model.updateWorldMatrix(true, true);
    const inverse = new THREE.Matrix4().copy(model.matrixWorld).invert();
    const bounds = new THREE.Box3(), box = new THREE.Box3(), matrix = new THREE.Matrix4();
    model.traverse(object => {
      if (!object.isMesh || !object.geometry || object.userData.wallAnimationEffect) return;
      if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
      matrix.multiplyMatrices(inverse, object.matrixWorld);
      bounds.union(box.copy(object.geometry.boundingBox).applyMatrix4(matrix));
    });
    const height = bounds.isEmpty() ? 1 : Math.max(.01, bounds.max.y - bounds.min.y);
    function mountOutlet(object, fallback) {
      const position = new THREE.Vector3();
      object.getWorldPosition(position).applyMatrix4(inverse);
      // Explicit outlets sit exactly at the source pipe opening. Legacy valve fallback
      // offsets toward its packing joint, avoiding a plume through the wheel centre.
      if (fallback) { position.x += height * .013; position.y -= height * .012; position.z += height * .006; }
      const raw = object.userData.steam_direction;
      const direction = Array.isArray(raw) && raw.length === 3 && raw.every(Number.isFinite)
        ? new THREE.Vector3(raw[0],raw[1],raw[2]) : new THREE.Vector3(fallback ? .7 : .3, 1, .25);
      if (direction.lengthSq() < 1e-8) direction.set(.3,1,.25);
      // Directions are expressed in the outlet's local coordinates.
      if (raw) direction.transformDirection(matrix.multiplyMatrices(inverse, object.matrixWorld));
      direction.normalize();
      const index=outlets.length;
      outlets.push({position, direction,index,profile:profiles[index%profiles.length],phase:index * 1.73,credit:0,explicit:!fallback});
    }
    model.traverse(object => {
      const data = object.userData || {}, role = data.animation_role;
      if (role === 'pressure_needle') addGauge(object,data);
      if (role === 'pressure_gauge' && data.gauge_needle_overlay === true && Number(data.gauge_radius) > 0) {
        // This opt-in is valid only for a clean dial with the original needle removed.
        const radius = data.gauge_radius;
        const needle = new THREE.Mesh(new THREE.ConeGeometry(radius*.035,radius*.7,5),
          new THREE.MeshStandardMaterial({color:0x391b13,roughness:.38,metalness:.6}));
        needle.position.set(0,radius*.30,radius*.012);
        const pivot = new THREE.Group(); pivot.name = 'CleanDial_PressureNeedle'; pivot.add(needle); object.add(pivot);
        overlays.push(pivot);
        addGauge(pivot,data);
      }
      if ((role === 'lamp' || data.lamp_role) && object.isMesh && object.material) {
        const original = object.material;
        const originals = Array.isArray(original) ? original : [original];
        const clones = originals.map(material => material.clone());
        object.material = Array.isArray(original) ? clones : clones[0];
        for (const material of clones) {
          if (material.emissive) material.emissive.set(data.lamp_color || 0xff9b36);
          // Explicitly isolated bulb/lens geometry can glow independently of a black atlas.
          if (data.lamp_emission_unmapped === true) material.emissiveMap = null;
          material.emissiveIntensity = Number.isFinite(data.lamp_intensity) ? data.lamp_intensity : 1.1;
        }
        if(!object.geometry.boundingBox)object.geometry.computeBoundingBox();
        const localBox=object.geometry.boundingBox,center=localBox.getCenter(new THREE.Vector3());
        const size=localBox.getSize(new THREE.Vector3()),radius=Math.max(size.x,size.y,size.z)*.5;
        const haloMaterial=new THREE.SpriteMaterial({map:getHaloTexture(),color:data.lamp_color || 0xffb45c,
          transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:true,toneMapped:false});
        const halo=new THREE.Sprite(haloMaterial);halo.name='MachineEffects_LampHalo';halo.userData.wallAnimationEffect=true;
        halo.position.copy(center);halo.position.z=localBox.max.z+radius*.08;
        halo.scale.setScalar(Math.max(.005,radius*4));halo.visible=false;object.add(halo);
        lamps.push({object,original,clones,index:lamps.length,halo,haloMaterial,center,radius,on:true,brightness:1});
      }
      if (role === 'steam_outlet') mountOutlet(object, false);
      if (role === 'valve_wheel') valves.push(object);
    });
    // No arbitrary floating outlets on models without source metadata.
    if (!outlets.length) for (const valve of valves) mountOutlet(valve, true);
    for(const gauge of gauges)applyGauge(gauge);

    const positions = new Float32Array(count*3), sizes = new Float32Array(count), alphas = new Float32Array(count);
    const ages = new Float32Array(count), lives = new Float32Array(count), velocities = new Float32Array(count*3);
    const seeds=new Float32Array(count), scales=new Float32Array(count), opacities=new Float32Array(count), lifeProgress=new Float32Array(count);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('puffSize',new THREE.BufferAttribute(sizes,1).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('puffAlpha',new THREE.BufferAttribute(alphas,1).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('puffSeed',new THREE.BufferAttribute(seeds,1).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute('puffAge',new THREE.BufferAttribute(lifeProgress,1).setUsage(THREE.DynamicDrawUsage));
    geometry.setDrawRange(0,0);
    const material = new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthTest:true,
      uniforms:{pixelScale:{value:Math.max(1,Number(options.pixelScale)||700)},steamColor:{value:new THREE.Color(.88,.91,.93)}},
      vertexShader:'attribute float puffSize; attribute float puffAlpha; attribute float puffSeed; attribute float puffAge; uniform float pixelScale; varying float vAlpha; varying float vSeed; varying float vAge; void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(puffSize*pixelScale/max(.05,-p.z),1.,96.);vAlpha=puffAlpha;vSeed=puffSeed*6.2831853;vAge=puffAge;}',
      // A stable per-puff seed keeps its lobed shape as it drifts, rather than swimming
      // through world-position noise. No texture fetches or additional draw calls.
      fragmentShader:'uniform vec3 steamColor; varying float vAlpha; varying float vSeed; varying float vAge; void main(){vec2 uv=(gl_PointCoord-vec2(.5))*2.;float c=cos(vSeed+vAge*.35),s=sin(vSeed+vAge*.35);uv=mat2(c,-s,s,c)*uv;uv.y*=.72+.22*sin(vSeed*2.);float a=atan(uv.y,uv.x);float r=length(uv)/(.82+.10*sin(a*3.+vSeed+vAge*.6)+.06*sin(a*5.-vSeed));if(r>=1.||vAlpha<.001)discard;float edge=1.-smoothstep(.0,1.,r);float cloud=.72+.18*sin(uv.x*8.+vSeed)*sin(uv.y*10.-vSeed)+.10*cos(uv.x*15.+uv.y*12.+vSeed);float rim=.86+.14*smoothstep(.1,.8,uv.y);gl_FragColor=vec4(steamColor*rim,pow(edge,1.5)*cloud*vAlpha);}'
    });
    const steam = new THREE.Points(geometry,material); steam.name = 'MachineEffects_Leaks';
    steam.userData.wallAnimationEffect = true; steam.frustumCulled = false; steam.visible = false; model.add(steam);
    let cursor=0, serial=0, pressureVelocity=0, wasBoost=false,wasRelease=false;
    const fract = value => value-Math.floor(value);
    function clearSteam() {
      lives.fill(0); sizes.fill(0); alphas.fill(0);lifeProgress.fill(0); state.activeParticles=0;
      emittingOutlets=0;
      geometry.setDrawRange(0,0); steam.visible=false;
      for (const outlet of outlets) outlet.credit=0;
    }
    function reset() {
      if (state.disposed) return;
      interactive=false;clearSteam(); state.pressure=.48; state.simulatedSeconds=0;state.releasing=false; pressureVelocity=0; wasBoost=false;wasRelease=false;cursor=0;serial=0;
      for (const gauge of gauges) {
        gauge.override=null;gauge.value=gauge.target=gauge.calibrated?gauge.values[gauge.values.length-1]:0;applyGauge(gauge);
      }
      for (const lamp of lamps) {
        lamp.on=true;lamp.brightness=1;lamp.halo.visible=false;lamp.haloMaterial.opacity=0;
        for (const clone of lamp.clones) clone.emissiveIntensity=Number.isFinite(lamp.object.userData.lamp_intensity) ? lamp.object.userData.lamp_intensity : 1.1;
      }
    }
    function emit(outlet, boost, strength) {
      // A deterministic pool makes regression checks repeatable, with no per-frame allocation.
      const slot=cursor, offset=slot*3; cursor=(cursor+1)%count; serial++;
      const variation=fract(serial*.61803398875), spread=(variation-.5)*height*.03;
      const detail=fract(serial*.41421356237),profile=outlet.profile;
      positions[offset]=outlet.position.x; positions[offset+1]=outlet.position.y; positions[offset+2]=outlet.position.z;
      const speed=height*profile.speed*(.68+detail*.7)*(boost?1.65:1)*strength;
      velocities[offset]=outlet.direction.x*speed+spread;
      velocities[offset+1]=outlet.direction.y*speed;
      velocities[offset+2]=outlet.direction.z*speed+(detail-.5)*height*.012;
      ages[slot]=0;lives[slot]=profile.life*(.7+variation*.65);
      seeds[slot]=detail;scales[slot]=height*profile.size*(.7+detail*.65);
      opacities[slot]=profile.opacity*(.7+variation*.4)*(boost?1.25:1);
      sizes[slot]=height*.006;alphas[slot]=0;lifeProgress[slot]=0;
    }
    function update(deltaMs, nowMs, animationState) {
      if (state.disposed) return;
      const input=animationState || {}, dt=Number.isFinite(deltaMs) ? Math.min(.1,Math.max(0,deltaMs/1000)) : 0;
      interactive=!!input.running && input.tracked!==false && !input.hidden && !input.reducedMotion;
      if (input.reducedMotion || input.tracked === false || input.hidden) { reset(); return; }
      if (!input.running) { if (!input.elapsed) reset(); else clearSteam(); return; }
      const starting=state.simulatedSeconds===0 && Number.isFinite(input.startup);
      state.simulatedSeconds+=dt;
      const t=state.simulatedSeconds, boost=!!input.overdrive,releasing=input.releaseRemaining>0;
      const startup=Number.isFinite(input.startup)?Math.max(0,Math.min(1,input.startup)):1;
      state.releasing=releasing;
      const target=releasing ? .22 : (boost ? .82 : .48)*(.4+.6*startup);
      // Critically damped regulator response; release follows the same pressure as gauges.
      pressureVelocity+=(20*(target-state.pressure)-9*pressureVelocity)*dt;
      state.pressure=Math.max(.12,Math.min(.94,state.pressure+pressureVelocity*dt));
      for (const gauge of gauges) {
        if(!gauge.calibrated)continue;
        if(starting && gauge.override===null)gauge.value=gauge.values[0];
        gauge.target=Math.max(gauge.values[0],Math.min(gauge.values[gauge.values.length-1],gauge.override===null?(boost?gauge.boost:gauge.idle + (Math.sin(t*.83+gauge.index*1.7)*1.65+Math.sin(t*.31+gauge.index*.9)*.65))*(releasing ? .35 : .35+.65*startup):gauge.override));
        gauge.value+=(gauge.target-gauge.value)*(1-Math.exp(-dt/gauge.response));
        applyGauge(gauge);
      }
      for (const lamp of lamps) {
        // Independently phased, irregular soft dips: no rapid flashes or shared strobe.
        const phase=t*(.59+lamp.index*.073)+lamp.index*2.399;
        const wave=.5+.5*Math.sin(phase+.65*Math.sin(phase*.43+lamp.index));
        const dip=Math.pow(wave,10);
        const desired=lamp.on ? (.95-.67*dip)*(boost?1.45:1) : 0;
        lamp.brightness+=(desired-lamp.brightness)*(1-Math.exp(-dt/.22));
        const base=Number.isFinite(lamp.object.userData.lamp_intensity) ? lamp.object.userData.lamp_intensity : 1.1;
        for (const clone of lamp.clones) clone.emissiveIntensity=base*lamp.brightness;
        lamp.halo.visible=lamp.on || lamp.brightness>.01;
        lamp.haloMaterial.opacity=Math.min(.42,.28*lamp.brightness);
      }
      emittingOutlets=0;
      const previousSerial=serial;
      if(steamEnabled) for (const outlet of outlets) {
        const profile=outlet.profile,cycle=Math.floor((t+outlet.phase)/profile.period);
        const within=(t+outlet.phase)%profile.period;
        const strength=.85+.25*Math.sin(cycle*2.399+outlet.index*1.9);
        const progress=within/profile.duration;
        // Two sharp chuffs, a long rolling release, or a soft steady hiss; each
        // cycle changes strength without introducing timers or random allocations.
        const envelope=outlet.index%4===2
          ? Math.pow(Math.sin(progress*Math.PI*2),2)
          : .35+.65*Math.sin(Math.min(1,progress)*Math.PI);
        const outletReleasing=boost || releasing || within<profile.duration;
        if (boost && !wasBoost) for(let i=0;i<5;i++) emit(outlet,true,strength);
        if(releasing && !wasRelease)for(let i=0;i<7;i++)emit(outlet,true,1.35);
        if (outletReleasing) {
          emittingOutlets++;
          outlet.credit+=dt*profile.rate*strength*(.55+.45*startup)*(releasing?2.1:(boost?1.5+.5*Math.sin(t*7+outlet.phase):envelope));
          while(outlet.credit>=1) { emit(outlet,boost,strength); outlet.credit--; }
        } else outlet.credit=0;
      }
      wasBoost=boost;wasRelease=releasing; let active=0;
      for(let i=0;i<count;i++) {
        if(lives[i]<=0) continue;
        ages[i]+=dt; const life=ages[i]/lives[i];
        lifeProgress[i]=Math.min(1,life);
        if(life>=1) {lives[i]=0;alphas[i]=0;sizes[i]=0;continue;}
        active++; const offset=i*3;
        const seed=seeds[i]*Math.PI*2,drag=Math.exp(-dt*.65);
        // Buoyant curls and a slow common breeze break up straight, repeated trails.
        velocities[offset]=velocities[offset]*drag+height*dt*(.018*Math.sin(ages[i]*3.1+seed)+.010*Math.sin(t*.7));
        velocities[offset+2]=velocities[offset+2]*drag+height*dt*.012*Math.cos(ages[i]*2.3+seed);
        positions[offset]+=velocities[offset]*dt;
        velocities[offset+1]+=height*.018*dt;
        positions[offset+1]+=velocities[offset+1]*dt;
        positions[offset+2]+=velocities[offset+2]*dt;
        sizes[i]=height*.006+scales[i]*Math.pow(life,.75);
        alphas[i]=opacities[i]*Math.sin(Math.PI*life)*Math.min(1,life*10);
      }
      state.activeParticles=active;
      geometry.attributes.position.needsUpdate=true;geometry.attributes.puffSize.needsUpdate=true;geometry.attributes.puffAlpha.needsUpdate=true;geometry.attributes.puffAge.needsUpdate=true;
      if(serial!==previousSerial)geometry.attributes.puffSeed.needsUpdate=true;
      geometry.setDrawRange(0,active ? count : 0); steam.visible=active>0;
    }
    return {steam,state,update,reset,
      interact(action,name) {
        if(state.disposed || !interactive || action!=='lamp')return false;
        const lamp=lamps.find(lamp=>!name || lamp.object.name===name);if(!lamp)return false;
        lamp.on=!lamp.on;return true;
      },
      getInteractionTargets() {return lamps.map(lamp=>({object:lamp.object,name:lamp.object.name,role:'lamp',action:'lamp',center:lamp.center.clone(),radius:Math.max(.004,lamp.radius)}));},
      setLighting(gain,color) {
        if(state.disposed || !Number.isFinite(gain) || !Array.isArray(color) || color.length!==3 || !color.every(Number.isFinite))return;
        const brightness=Math.max(.58,Math.min(1.12,Math.sqrt(Math.max(.1,gain))));
        material.uniforms.steamColor.value.setRGB(.88*color[0]*brightness,.91*color[1]*brightness,.93*color[2]*brightness);
      },
      setSteamEnabled(value) {if(state.disposed)return;steamEnabled=!!value;if(!steamEnabled)clearSteam();},
      setGaugeValue(name,value) {
        const gauge=gauges.find(g=>g.object.name===name);
        if(state.disposed || !gauge?.calibrated || !Number.isFinite(value))return false;
        gauge.override=Math.max(gauge.values[0],Math.min(gauge.values[gauge.values.length-1],value));return true;
      },
      getDiagnostics() {return {gaugeCount:gauges.length,lampCount:lamps.length,outletCount:outlets.length,
        fallbackOutlets:outlets.some(o=>!o.explicit),
        lampGlowMode:'localized-additive-halo',lamps:lamps.map(l=>({name:l.object.name,on:l.on,brightness:l.brightness,haloVisible:l.halo.visible})),idleGaugeMotion:'bounded-calibrated-pressure',steamProfiles:outlets.map(o=>o.profile.name),emittingOutlets,emittedParticles:serial,
        gauges:gauges.map(g=>({name:g.object.name,calibrated:g.calibrated,value:g.value,target:g.target,angleDegrees:g.angle,scale:g.calibrated?[g.values[0],g.values[g.values.length-1]]:null})),
        steamDensityPreset:'enhanced',particleCapacity:count,activeParticles:state.activeParticles,pressure:state.pressure,releasing:state.releasing,steamColor:material.uniforms.steamColor.value.toArray(),disposed:state.disposed};},
      dispose() {
        if(state.disposed)return;reset();state.disposed=true;
        steam.removeFromParent();geometry.dispose();material.dispose();
        if(haloTexture)haloTexture.dispose();
        for(const lamp of lamps){lamp.halo.removeFromParent();lamp.haloMaterial.dispose();lamp.object.material=lamp.original;for(const clone of lamp.clones)clone.dispose();}
        for(const pivot of overlays){pivot.traverse(child=>{if(child.isMesh){child.geometry.dispose();child.material.dispose();}});pivot.removeFromParent();}
      }
    };
  };
})(typeof window!=='undefined' ? window : globalThis);

;// ../../../../../../../App/src/garage-ar/motion.js


const ROTATION_ROLES = new Set(['clock_hand', 'gear', 'valve_wheel', 'control_handle'])
const BUILTIN_GAUGE_NAME = /Steam[ _]Pressure[ _]Gauge\.?03[345]_Needle/
const BUILTIN_GAUGE_VALUES = [0, 5, 10, 15, 20, 25, 30]
const BUILTIN_GAUGE_ANGLES = [235.3142857143, 192.4, 142.9333333333, 92.15, 41, -9, -59.8]
const TAU = 2 * Math.PI
const isVector = value => Array.isArray(value) && value.length === 3 && value.every(Number.isFinite) &&
  Math.hypot(...value) > 0
const validGaugeMapping = (name, data) => {
  const known = BUILTIN_GAUGE_NAME.test(name)
  const customMapping = data.gauge_tick_values !== undefined || data.gauge_tick_angles !== undefined
  const values = Array.isArray(data.gauge_tick_values) ? data.gauge_tick_values : known ? BUILTIN_GAUGE_VALUES : null
  const angles = Array.isArray(data.gauge_tick_angles) ? data.gauge_tick_angles : known ? BUILTIN_GAUGE_ANGLES : null
  return !!(values && angles && values.length >= 2 && values.length === angles.length &&
    values.every(Number.isFinite) && values.every((value, index) => !index || value > values[index - 1]) &&
    angles.every(Number.isFinite) &&
    (known && !customMapping || Number.isFinite(data.gauge_source_angle_degrees)))
}

/** Play only components with source-provided pivots, axes and rates. */
function createGarageMotion({THREE, model, compact = false}) {
  const rotating = []
  const needles = []
  let outletCount = 0
  model.traverse(object => {
    const data = object.userData
    const role = data.animation_role
    if (role === 'pressure_needle') {
      if (!validGaugeMapping(object.name, data))
        throw Error(`Garage pressure needle is missing a valid source tick mapping: ${object.name}`)
      needles.push({object, base:object.quaternion.clone()})
    }
    if (role === 'steam_outlet') {
      if (!isVector(data.steam_direction)) throw Error('Garage steam outlet is missing its source direction')
      outletCount++
    }
    if (!ROTATION_ROLES.has(role)) return
    const axis = data.garage_motion_axis
    const rate = data.garage_motion_rate
    const amplitude = data.garage_motion_amplitude
    // Older source variants may carry roles without an authored Garage drive.
    if (axis === undefined && rate === undefined && amplitude === undefined) return
    if (!isVector(axis) || !Number.isFinite(rate) || rate === 0 ||
        (amplitude !== undefined && (!Number.isFinite(amplitude) || amplitude <= 0)))
      throw Error(`Invalid Garage motion parameters for ${object.name}`)
    rotating.push({object, role, axis:new THREE.Vector3(...axis).normalize(), base:object.quaternion.clone(), rate, amplitude})
  })
  if (!rotating.length && !needles.length && !outletCount) return null

  const particleCapacity = outletCount ? (compact ? 24 : 48) : 0
  const machine = outletCount || needles.length
    ? createMachineEffects({THREE, model, particleCount:particleCapacity || 8})
    : null
  machine?.setSteamEnabled(outletCount > 0)
  const rotation = new THREE.Quaternion()
  const updateHz = compact ? 30 : 60
  const interval = 1000 / updateHz
  let elapsed = 0
  let pending = 0
  let updateCount = 0

  function reset() {
    elapsed = pending = 0
    machine?.reset()
    for (const part of rotating) part.object.quaternion.copy(part.base)
    for (const needle of needles) needle.object.quaternion.copy(needle.base)
  }

  reset()
  return {
    reset,
    update(deltaMs, nowMs) {
      if (!Number.isFinite(deltaMs) || deltaMs <= 0) return false
      pending += Math.min(deltaMs, 100)
      if (pending + .25 < interval) return false
      const step = pending
      pending = 0
      elapsed += step / 1000
      updateCount++
      for (const part of rotating) {
        const phase = (elapsed * part.rate) % TAU
        const angle = part.amplitude === undefined ? phase : Math.sin(phase) * part.amplitude
        rotation.setFromAxisAngle(part.axis, angle)
        part.object.quaternion.copy(part.base).multiply(rotation)
      }
      machine?.update(step, nowMs, {running:true, tracked:true, startup:Math.min(1, elapsed / 2.4)})
      return true
    },
    getDiagnostics() {
      const machineState = machine?.getDiagnostics()
      return {updateHz, elapsed, updateCount, outletCount, particleCapacity,
        activeParticles:machineState?.activeParticles ?? 0,
        emittedParticles:machineState?.emittedParticles ?? 0, gauges:machineState?.gauges ?? [],
        parts:rotating.map(({object, role}) => ({name:object.name, role, rotation:object.quaternion.toArray()}))}
    },
    dispose() { machine?.dispose() }
  }
}

;// ../../../../../../../App/src/garage-ar/rail-placement.js
/** Place the printed reference at the front surface of the model's steel rails. */
function mountGarageRailToTarget(THREE, model) {
  const tolerance = 1e-5
  const rails = new THREE.Box3()
  const railMeshes = []
  model.updateWorldMatrix(true, true)
  model.traverse(node => {
    if (node.isMesh && node.material?.name === 'Garage tiled steel rails') {
      rails.expandByObject(node, true)
      railMeshes.push(node)
    }
  })

  if (rails.isEmpty() || !Number.isFinite(rails.min.z) || !Number.isFinite(rails.max.z)) return null
  let railDepth = (rails.min.z + rails.max.z) / 2
  if (rails.max.z - rails.min.z > tolerance) {
    // A short return may extend behind the rails. Require all four original
    // front quads at the forward plane before using that plane as the anchor.
    let frontTriangles = 0
    const point = new THREE.Vector3()
    for (const mesh of railMeshes) {
      const {index, attributes: {position}} = mesh.geometry
      const count = index?.count ?? position.count
      const depthAt = corner => {
        mesh.getVertexPosition(index ? index.getX(corner) : corner, point)
        return point.applyMatrix4(mesh.matrixWorld).z
      }
      for (let corner = 0; corner + 2 < count; corner += 3) {
        if (Math.abs(depthAt(corner) - rails.max.z) <= tolerance &&
            Math.abs(depthAt(corner + 1) - rails.max.z) <= tolerance &&
            Math.abs(depthAt(corner + 2) - rails.max.z) <= tolerance) frontTriangles++
      }
    }
    if (frontTriangles !== 8) return null
    railDepth = rails.max.z
  }
  if (railDepth <= tolerance) return null

  // The model is under a fresh, untransformed effects group at setup. The
  // tracker and its raw reference keep their original coordinate frames.
  model.position.z -= railDepth
  model.updateMatrix()
  return {railDepthDoorWidths: railDepth, offsetDoorWidths: -railDepth}
}

;// ../../../../../../../App/src/garage-ar/effects.js









const ROLES=['bulb','glass','plastic','Emission','silver'].map(name=>'historical_source_material:'+name)
const meshTriangles=mesh=>(mesh.geometry.index?.count ?? mesh.geometry.attributes.position.count)/3*(mesh.isInstancedMesh?mesh.count:1)

function sharePackedMaterialSamples(T,material){
  const detail=material.specularIntensityMap
  const orm=material.roughnessMap
  const chunks=T.ShaderChunk
  const physical=chunks?.lights_physical_fragment
  const metalness=chunks?.metalnessmap_fragment
  const detailReads=[
    'texture2D( specularIntensityMap, vSpecularIntensityMapUv )',
    'texture2D( clearcoatMap, vClearcoatMapUv )',
    'texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv )',
  ]
  const metalnessRead='texture2D( metalnessMap, vMetalnessMapUv )'
  const roughnessRead='vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );'
  // Object identity keeps the image, UV channel, transform and filtering in sync.
  const shareDetail=Boolean(detail && detail===material.clearcoatMap && detail===material.clearcoatRoughnessMap &&
    physical && detailReads.every(read=>physical.split(read).length===2))
  const shareOrm=Boolean(orm && orm===material.metalnessMap &&
    chunks?.roughnessmap_fragment?.includes(roughnessRead) && metalness?.split(metalnessRead).length===2)
  if(!shareDetail && !shareOrm)return null
  const detailSource=shareDetail ? `
#if defined( USE_SPECULAR_INTENSITYMAP ) && defined( USE_CLEARCOATMAP ) && defined( USE_CLEARCOAT_ROUGHNESSMAP )
vec4 garageDetailSample = ${detailReads[0]};
${detailReads.reduce((source,read)=>source.replace(read,'garageDetailSample'),physical)}
#else
${physical}
#endif
` : ''
  const ormSource=shareOrm ? `
#if defined( USE_ROUGHNESSMAP ) && defined( USE_METALNESSMAP )
${metalness.replace(metalnessRead,'texelRoughness')}
#else
${metalness}
#endif
` : ''
  const priorKey=material.customProgramCacheKey
  material.customProgramCacheKey=function(){
    return `${priorKey.call(this)}|garage-packed-maps:${shareDetail}:${shareOrm}`
  }
  return fragment=>{
    if(shareDetail)fragment=fragment.replace('#include <lights_physical_fragment>',detailSource)
    const roughnessInclude=fragment.indexOf('#include <roughnessmap_fragment>')
    if(shareOrm && roughnessInclude>=0 && roughnessInclude<fragment.indexOf('#include <metalnessmap_fragment>'))
      fragment=fragment.replace('#include <metalnessmap_fragment>',ormSource)
    return fragment
  }
}

function batchSourceLamps(T,model){
  model.updateWorldMatrix(true,true)
  const lamps=[]
  model.traverse(mesh=>{if(mesh.isMesh && ROLES.includes(mesh.userData.ar_source_subset))lamps.push(mesh)})
  const sourceGroups=new Map()
  for(const mesh of lamps){
    const source=mesh.userData.ar_source_component
    if(!source)throw Error('Garage lamp source identity missing')
    if(!sourceGroups.has(source))sourceGroups.set(source,[])
    sourceGroups.get(source).push(mesh)
  }
  if(lamps.length!==80 || sourceGroups.size!==16 || lamps.reduce((n,m)=>n+meshTriangles(m),0)!==193920)
    throw Error('Garage requires the complete validated 16-lamp / 80-subset assembly')
  for(const family of sourceGroups.values()){
    if(family.length!==5 || new Set(family.map(m=>m.userData.ar_source_subset)).size!==5)
      throw Error('Garage source lamp material coverage mismatch')
    if(family.some(m=>Array.isArray(m.material)))throw Error('Garage lamp material array is unsupported')
  }
  // Preserve each validated source transform before removing its original node.
  const staging=new T.Group(),inverse=model.matrixWorld.clone().invert()
  for(const source of lamps){
    const copy=source.clone(false)
    copy.matrixAutoUpdate=false
    copy.matrix.copy(inverse.clone().multiply(source.matrixWorld))
    staging.add(copy)
  }
  const batched=batchStaticMeshes(T,staging)
  if(batched.stats.batches!==5 || batched.stats.sourceTriangles!==193920)
    throw Error('Garage lamp batch contracts require exactly five draw groups')
  lamps.forEach(mesh=>mesh.removeFromParent())
  model.add(batched.group)
  // Three's opaque transmission prepass needs an emitted surface behind panes.
  const emitter=batched.group.children.find(mesh=>mesh.userData.sources?.some(source=>
    source.ar_source_subset==='historical_source_material:Emission'))
  if(!emitter)throw Error('Garage emitted lamp subset missing')
  const sourceMaterial=emitter.material
  const proxyMaterial=new T.MeshStandardMaterial({color:0x000000,
    emissive:sourceMaterial.emissive.clone(),emissiveIntensity:sourceMaterial.emissiveIntensity,
    roughness:1,side:sourceMaterial.side,colorWrite:false,depthWrite:false})
  const proxy=emitter.isInstancedMesh
    ?new T.InstancedMesh(emitter.geometry,proxyMaterial,emitter.count)
    :new T.Mesh(emitter.geometry,proxyMaterial)
  if(proxy.isInstancedMesh){proxy.instanceMatrix.copy(emitter.instanceMatrix);proxy.instanceMatrix.needsUpdate=true}
  proxy.name='Garage lamp emission for transmission';proxy.frustumCulled=false
  proxy.userData.transmissionProxy=true
  proxy.onBeforeRender=renderer=>{
    proxyMaterial.colorWrite=renderer.getRenderTarget()!==null
    proxyMaterial.depthWrite=proxyMaterial.colorWrite
  }
  emitter.add(proxy)
  return batched.stats
}

/** Lighting and print matching shared by source and baked-pane Right Garage variants. */
function createGarageEffects({THREE:T,model,sceneEl,environmentUrl,compactMotion=false,mountAtRail=false}) {
  const bakedWindows=model.userData.garageWindowRepresentation==='baked-pane-v1'
  const sourceContracts=bakedWindows ? validateBakedGarageWindows(model) : validateGarageSourceContracts(model)
  const lampBatch=bakedWindows ? null : batchSourceLamps(T,model)
  const motion=createGarageMotion({THREE:T,model,compact:compactMotion})
  const object3D=new T.Group();object3D.name='GarageRightSourceAssembly';object3D.add(model);object3D.visible=false
  const targetPlacement=mountAtRail ? mountGarageRailToTarget(T,model) : null
  const lights=new T.Group();lights.name='GarageLighting'
  const fill=new T.HemisphereLight(0xffe2b7,0x565f69,.45)
  const key=new T.DirectionalLight(0xffd49b,2);key.position.set(-.8,1.7,1.5)
  lights.add(fill,key,key.target);object3D.add(lights)
  const environment=createEnvironmentLighting({THREE:T,scene:sceneEl.object3D,renderer:sceneEl.renderer,
    url:environmentUrl,intensity:.8,manageMaterialIntensity:false})
  const baseline=new Map()
  model.traverse(mesh=>{if(mesh.isMesh)for(const material of[mesh.material].flat())if(material&&!baseline.has(material))
    baseline.set(material,{color:material.color?.clone(),environment:material.envMapIntensity ?? 1})})
  const correction=new T.Color(1,1,1)
  const outputPower={value:new T.Vector3(1,1,1)},applyDisplayCorrection={value:0}
  const topOffset={value:new T.Vector3()},bottomOffset={value:new T.Vector3()}
  const useHeightOffsets={value:0}
  const warmMetalGain={value:new T.Vector3()}
  const displayLumaLift={value:0}
  // Use the display-space fit only on the baked body, after its PBR shading.
  // Keep the linear transmission prepass, camera feed, clock and lamps intact.
  let panelVertical, panelHeight=0
  model.traverse(mesh=>{
    if(!mesh.isMesh || mesh.material.name!=='Unified source PBR atlas')return
    mesh.geometry.computeBoundingBox()
    // The baked body's local +Z runs down the panel before the assembly's AR rotation.
    const {min,max}=mesh.geometry.boundingBox
    const height=max.z-min.z
    // Detached needles can reuse the body atlas. The full panel still defines the fit.
    if(Number.isFinite(height) && height>panelHeight){
      panelHeight=height
      panelVertical={value:new T.Vector2(min.z,1/height)}
    }
  })
  const printMaterials=new Set()
  model.traverse(mesh=>{
    if(!mesh.isMesh || !['Unified source PBR atlas','Garage tiled steel rails'].includes(mesh.material.name))return
    if(!panelVertical)throw Error('Garage print fit requires a whole-panel reference')
    mesh.onBeforeRender=renderer=>{applyDisplayCorrection.value=Number(matchEnabled && renderer.getRenderTarget()===null)}
    const material=mesh.material
    if(printMaterials.has(material))return
    printMaterials.add(material)
    const shareSamples=sharePackedMaterialSamples(T,material)
    material.onBeforeCompile=shader=>{
      shader.uniforms.garageOutputPower=outputPower
      shader.uniforms.garageDisplayCorrection=applyDisplayCorrection
      shader.uniforms.garageTopOffset=topOffset
      shader.uniforms.garageBottomOffset=bottomOffset
      shader.uniforms.garageUseHeightOffsets=useHeightOffsets
      shader.uniforms.garagePanelVertical=panelVertical
      shader.uniforms.garageWarmMetalGain=warmMetalGain
      shader.uniforms.garageDisplayLumaLift=displayLumaLift
      shader.vertexShader=`
        uniform vec2 garagePanelVertical;
        varying float garagePanelV;
        ${shader.vertexShader.replace('#include <begin_vertex>', `
          #include <begin_vertex>
          garagePanelV = (position.z - garagePanelVertical.x) * garagePanelVertical.y;
        `)}
      `
      const fragment=shareSamples ? shareSamples(shader.fragmentShader) : shader.fragmentShader
      shader.fragmentShader=`
        uniform vec3 garageOutputPower;
        uniform float garageDisplayCorrection;
        uniform vec3 garageTopOffset;
        uniform vec3 garageBottomOffset;
        uniform float garageUseHeightOffsets;
        uniform vec3 garageWarmMetalGain;
        uniform float garageDisplayLumaLift;
        varying float garagePanelV;
        ${fragment.replace('#include <colorspace_fragment>', `
          #include <colorspace_fragment>
          if (garageDisplayCorrection > 0.0) {
            vec3 rendered = clamp(gl_FragColor.rgb, 0.0, 1.0);
            float chroma = max(max(rendered.r, rendered.g), rendered.b) - min(min(rendered.r, rendered.g), rendered.b);
            if (any(lessThan(garageOutputPower, vec3(0.999999)))) {
              float strength = 1.0 - smoothstep(0.16, 0.56, chroma);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, pow(rendered, garageOutputPower), strength);
            }
            if (garageUseHeightOffsets > 0.0) {
              float peak = max(max(gl_FragColor.r, gl_FragColor.g), gl_FragColor.b);
              float weight = smoothstep(0.035, 0.14, peak) * (1.0 - smoothstep(0.48, 0.78, peak));
              weight *= 1.0 - smoothstep(0.20, 0.55, chroma);
              vec3 offset = mix(garageTopOffset, garageBottomOffset, smoothstep(0.10, 0.91, garagePanelV));
              gl_FragColor.rgb = clamp(gl_FragColor.rgb + offset * weight, 0.0, 1.0);
            }
            if (any(greaterThan(garageWarmMetalGain, vec3(0.0)))) {
              // Studio response selects warm metal highlights while protecting steel shadows and red paint.
              float weight = smoothstep(0.29, 0.52, rendered.r);
              weight *= smoothstep(0.16, 0.33, rendered.r - rendered.b);
              weight *= smoothstep(0.055, 0.16, rendered.g - rendered.b);
              weight *= 1.0 - smoothstep(0.26, 0.50, rendered.r - rendered.g);
              gl_FragColor.rgb = clamp(gl_FragColor.rgb + (1.0 - gl_FragColor.rgb) * garageWarmMetalGain * weight, 0.0, 1.0);
            }
            if (garageDisplayLumaLift > 0.0) {
              float peak = max(max(rendered.r, rendered.g), rendered.b);
              float weight = smoothstep(0.0, 0.07, peak) * (1.0 - smoothstep(0.75, 0.97, peak));
              gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(garageDisplayLumaLift * weight), 0.0, 1.0);
            }
          }
        `)}
      `
    }
    material.needsUpdate=true
  })
  let tracked=false,matchEnabled=true,disposed=false,motionEnabled=true,reducedMotion=false
  let profile={gain:1,color:[1,1,1],displayPower:[1,1,1],displayLumaLift:0}
  const windowMatch=createWindowPrintMatch(T,model,()=>matchEnabled)
  function applyProfileLighting(){
    const applied=matchEnabled?profile.gain:1
    fill.intensity=.45*applied;key.intensity=2*applied
    correction.setRGB(1,1,1)
    fill.color.set(0xffe2b7).multiply(correction);key.color.set(0xffd49b).multiply(correction)
    correction.setRGB(...(matchEnabled?profile.color:[1,1,1]))
    for(const[material,base]of baseline){
      if(base.color)material.color.copy(base.color).multiply(correction)
      if('envMapIntensity'in material)material.envMapIntensity=base.environment*.8*applied
    }
  }
  function setColorProfile(next){
    if(!next || !Number.isFinite(next.gain) || !Array.isArray(next.color) || next.color.length!==3 || !next.color.every(value=>Number.isFinite(value)&&value>0))
      throw Error('Invalid Garage colour profile')
    const power=next.displayPower??[1,1,1]
    if(!Array.isArray(power) || power.length!==3 || !power.every(value=>Number.isFinite(value)&&value>=.34&&value<=1))
      throw Error('Invalid Garage colour curve')
    const offsets=next.displayHeightOffsets
    const validOffset=values=>Array.isArray(values)&&values.length===3&&values.every(value=>Number.isFinite(value)&&Math.abs(value)<=.27)
    if(offsets&&(!validOffset(offsets.top)||!validOffset(offsets.bottom)))throw Error('Invalid Garage height correction')
    const warmMetal=next.warmMetalGain
    if(warmMetal!==undefined&&(!Array.isArray(warmMetal)||warmMetal.length!==3||
      !warmMetal.every(value=>Number.isFinite(value)&&value>=0&&value<=.82)))
      throw Error('Invalid Garage warm metal correction')
    const lift=next.displayLumaLift===undefined?0:next.displayLumaLift
    if(!Number.isFinite(lift)||lift<0||lift>.10)throw Error('Invalid Garage display luma lift')
    windowMatch.setProfile(next.windowGlow,next.windowGlowParallax)
    profile={gain:Math.max(.25,Math.min(4,next.gain)),color:next.color.map(value=>Math.max(.25,Math.min(4,value))),displayPower:power.slice(),displayLumaLift:lift}
    if(offsets)profile.displayHeightOffsets={top:offsets.top.slice(),bottom:offsets.bottom.slice()}
    if(next.windowGlow)profile.windowGlow=next.windowGlow.map(values=>values.slice())
    if(next.windowGlowParallax!==undefined)profile.windowGlowParallax=next.windowGlowParallax
    if(warmMetal)profile.warmMetalGain=warmMetal.slice()
    outputPower.value.fromArray(profile.displayPower)
    topOffset.value.fromArray(offsets?.top??[0,0,0])
    bottomOffset.value.fromArray(offsets?.bottom??[0,0,0])
    useHeightOffsets.value=Number(!!offsets)
    warmMetalGain.value.fromArray(warmMetal??[0,0,0])
    displayLumaLift.value=lift
    applyProfileLighting()
  }
  function setTracked(value){
    if(tracked===!!value)return
    tracked=!!value;object3D.visible=tracked
    if(!tracked)motion?.reset()
  }
  function isAnimating(){return !!motion&&tracked&&motionEnabled&&!reducedMotion&&!disposed}
  function setMotionEnabled(value){
    if(motionEnabled===!!value)return
    motionEnabled=!!value
    if(!motionEnabled)motion?.reset()
  }
  function setReducedMotion(value){
    if(reducedMotion===!!value)return
    reducedMotion=!!value
    if(reducedMotion)motion?.reset()
  }
  applyProfileLighting()
  return {object3D,model,ready:environment.ready,setTracked,setColorProfile,
    hasMotion:!!motion,isAnimating,setMotionEnabled,setReducedMotion,
    update(deltaMs,time){return isAnimating()&&motion.update(deltaMs,time)},
    getMotionDiagnostics(){return {enabled:motionEnabled,reducedMotion,active:isAnimating(),...motion?.getDiagnostics()}},
    setMatchEnabled(value){if(matchEnabled!==!!value){matchEnabled=!!value;applyProfileLighting()}},
    getDiagnostics(){return {tracked,matchEnabled,lampBatch,sourceContracts,profile,targetPlacement,environment:{...environment.state},motion:this.getMotionDiagnostics(),
      triangles:(()=>{let total=0;model.traverse(mesh=>{if(mesh.isMesh&&!mesh.userData.transmissionProxy)total+=meshTriangles(mesh)});return total})()}},
    dispose(){if(disposed)return;disposed=true;motion?.dispose();environment.dispose();disposeWallModel(object3D)}}
}

;// ../../../../../../../App/src/garage-ar/camera-bridge.js
const SAMPLE_INTERVAL_MS=170
const MAX_PAIR_AGE_MS=125

/** Native frame correspondence for Garage appearance checks and calibration. No pixels are retained. */
function createGarageCameraBridge({THREE:T,sceneEl,tracker,manifest,pixelModule,appearancePixelModule,
  isAppearanceCapture,getCaptureToken,onCameraFrame,now=()=>performance.now()}) {
  let previous=null,generation=0,nextSampleAt=-Infinity,processed=false,captureToken=null
  let pipelineFrames=0,gpuPasses=0,readbacks=0,deliveredFrames=0,callbackErrors=0
  let activeModule=appearancePixelModule ?? pixelModule
  let attachArgs=null
  function reset(){previous=null;nextSampleAt=-Infinity;processed=false;captureToken=null;generation++}
  function eligibleCapture(){
    const token=getCaptureToken()
    return token && tracker.alignmentReady?.()!==false ? token : null
  }
  function stable(a,b){
    for(const[x,y]of[[0,0],[-.4,-a.panelAspect*.4],[.4,-a.panelAspect*.4],[-.4,a.panelAspect*.4],[.4,a.panelAspect*.4]]){
      const project=context=>{
        const point=new T.Vector4(x,y,0,1).applyMatrix4(new T.Matrix4().fromArray(context.panelMatrix))
        point.applyMatrix4(new T.Matrix4().fromArray(context.viewProjectionMatrix))
        return point.w>0 ? point.multiplyScalar(1/point.w) : null
      }
      const p=project(a),q=project(b)
      if(!p||!q||![p.x,p.y,p.z,q.x,q.y,q.z].every(Number.isFinite)||Math.hypot(p.x-q.x,p.y-q.y)>.03)return false
    }
    return true
  }
  function snapshot({frameStartResult={},processCpuResult,processGpuResult}){
    if(tracker.alignmentReady?.()===false)return null
    const diagnostics=tracker.getDiagnostics(),reality=processCpuResult?.reality
    if(!diagnostics.active || diagnostics.state!=='tracked' || !diagnostics.targetFound || !diagnostics.geometryApplied ||
      diagnostics.activeTarget!==manifest.compiledTargetName || !reality?.intrinsics || reality.intrinsics.length!==16 || !reality.position || !reality.rotation)return null
    const raw=sceneEl.object3D.getObjectByName('raw-panel-reference-'+manifest.candidateId)
    const width=sceneEl.canvas?.width,height=sceneEl.canvas?.height,sourceWidth=frameStartResult.textureWidth,sourceHeight=frameStartResult.textureHeight
    if(!raw || !(width>0&&height>0&&sourceWidth>0&&sourceHeight>0))return null
    const viewport=processGpuResult?.gltexturerenderer?.viewport || window.XR8?.GlTextureRenderer?.fillTextureViewport?.(sourceWidth,sourceHeight,width,height)
    if(!viewport || !['offsetX','offsetY','width','height'].every(key=>Number.isFinite(viewport[key])) || viewport.width<=0 || viewport.height<=0)return null
    const p=reality.position,q=reality.rotation
    const cameraWorld=new T.Matrix4().compose(new T.Vector3(p.x,p.y,p.z),new T.Quaternion(q.x,q.y,q.z,q.w),new T.Vector3(1,1,1))
    sceneEl.object3D.updateWorldMatrix(true,false);cameraWorld.premultiply(sceneEl.object3D.matrixWorld)
    const viewProjection=new T.Matrix4().fromArray(reality.intrinsics).multiply(cameraWorld.invert())
    raw.updateWorldMatrix(true,false)
    const panelMatrix=raw.matrixWorld.elements.slice(),viewProjectionMatrix=viewProjection.elements.slice()
    if(!panelMatrix.every(Number.isFinite)||!viewProjectionMatrix.every(Number.isFinite))return null
    return {candidateId:manifest.candidateId,wallId:manifest.wallId,targetName:manifest.compiledTargetName,
      generation,panelAspect:manifest.panelImagePx[1]/manifest.panelImagePx[0],panelMatrix,viewProjectionMatrix,
      viewport:{...viewport},canvasWidth:width,canvasHeight:height,sourceWidth,sourceHeight,time:now()}
  }
  return {...pixelModule,
    onAttach(args){reset();attachArgs=args;activeModule=appearancePixelModule ?? pixelModule;activeModule.onAttach?.(args)},
    onDetach(args){reset();attachArgs=null;activeModule.onDetach?.(args)},
    onCanvasSizeChange(args){reset();activeModule.onCanvasSizeChange?.(args)},
    onVideoSizeChange(args){reset();activeModule.onVideoSizeChange?.(args)},
    onDeviceOrientationChange(args){reset();activeModule.onDeviceOrientationChange?.(args)},
    onPaused(args){reset();activeModule.onPaused?.(args)},
    getDiagnostics:()=>({generation,pipelineFrames,gpuPasses,readbacks,deliveredFrames,callbackErrors,hasPreviousPose:!!previous}),
    onProcessGpu(args){
      pipelineFrames++
      processed=false
      const token=eligibleCapture()
      if(token!==captureToken){reset();captureToken=token}
      if(!token)return
      if(!args.frameStartResult?.computeTexture || args.frameStartResult.repeatFrame)return
      const requestedModule=appearancePixelModule && isAppearanceCapture(token) ? appearancePixelModule : pixelModule
      if(requestedModule!==activeModule){
        // XR8 grants one pixel-module name and one texture provider. Switch the
        // inner sampler in order and prime a new FBO-pose pair at the new size.
        activeModule.onDetach?.()
        activeModule=requestedModule
        const {textureWidth:videoWidth,textureHeight:videoHeight}=args.frameStartResult
        activeModule.onAttach?.({...attachArgs,videoWidth,videoHeight})
      }
      const time=now()
      if(previous && time-previous.time>MAX_PAIR_AGE_MS)previous=null
      if(!previous){
        if(time<nextSampleAt)return
        nextSampleAt=time+SAMPLE_INTERVAL_MS
      }
      // The native module reads the previous FBO before drawing this frame.
      // Run it twice per sample, and discard the old pixels from the first pass.
      const result=activeModule.onProcessGpu(args)
      gpuPasses++
      if(result?.pixels)readbacks++
      processed=!!result
      if(!processed)previous=null
      if(previous)return result
    },
    onUpdate(args={}){
      if(!processed)return
      processed=false
      if(eligibleCapture()!==captureToken){reset();return}
      const prior=previous,current=snapshot(args)
      previous=prior?null:current
      const frame=args.processGpuResult?.[pixelModule.name]
      const same=prior&&current&&prior.targetName===current.targetName&&prior.generation===current.generation&&
        ['canvasWidth','canvasHeight','sourceWidth','sourceHeight'].every(key=>prior[key]===current[key])&&
        ['offsetX','offsetY','width','height'].every(key=>prior.viewport[key]===current.viewport[key])
      if(!frame?.pixels || !same)return
      try{
        onCameraFrame({frame,...prior,captureToken,frameAligned:true,poseStable:stable(prior,current),currentTrackingFrame:current})
        deliveredFrames++
      }catch(error){callbackErrors++;console.error('Garage camera frame callback failed',error)}
    }}
}

;// ../../../../../../../App/src/garage-ar/left-private-prewarm.mjs
const MODEL_TEXTURE_ROLES = [
  'map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap', 'alphaMap',
  'specularIntensityMap', 'specularColorMap', 'clearcoatMap', 'clearcoatRoughnessMap', 'clearcoatNormalMap',
  'transmissionMap', 'thicknessMap', 'bumpMap', 'displacementMap', 'lightMap', 'anisotropyMap',
  'sheenColorMap', 'sheenRoughnessMap', 'iridescenceMap', 'iridescenceThicknessMap',
];

function wantsLeftPrivatePrewarm(buildEnabled, search) {
  if (!buildEnabled) return false;
  const query = new URLSearchParams(search);
  return query.getAll('wall').join() === 'garage-left' && query.getAll('prewarm').join() === 'v10';
}

function rendererState(renderer, gl) {
  return [
    renderer.getRenderTarget(), renderer.getActiveCubeFace(), renderer.getActiveMipmapLevel(),
    renderer.outputColorSpace, renderer.toneMapping, renderer.info.render.calls,
    gl.getParameter(gl.FRAMEBUFFER_BINDING), gl.getParameter(gl.READ_FRAMEBUFFER_BINDING),
    gl.getParameter(gl.CURRENT_PROGRAM), gl.getParameter(gl.ACTIVE_TEXTURE), gl.getParameter(gl.TEXTURE_BINDING_2D),
    ...gl.getParameter(gl.VIEWPORT), ...gl.getParameter(gl.SCISSOR_BOX), gl.isEnabled(gl.SCISSOR_TEST),
  ];
}

class PrewarmRestoreError extends Error {}

function withRendererState(renderer, gl, run) {
  const before = rendererState(renderer, gl);
  const active = gl.getParameter(gl.ACTIVE_TEXTURE);
  renderer.state.activeTexture(gl.TEXTURE0);
  const slot0 = gl.getParameter(gl.TEXTURE_BINDING_2D);
  renderer.state.activeTexture(active);
  try {
    return run();
  } finally {
    renderer.state.activeTexture(gl.TEXTURE0);
    if (slot0) renderer.state.bindTexture(gl.TEXTURE_2D, slot0);
    else if (gl.getParameter(gl.TEXTURE_BINDING_2D) !== null) renderer.state.unbindTexture();
    renderer.state.activeTexture(active);
    const after = rendererState(renderer, gl);
    if (before.some((value, index) => value !== after[index]))
      throw new PrewarmRestoreError('Garage Left preparation could not restore renderer state.');
  }
}

function currentProgram(renderer, material) {
  const entry = renderer.properties.get(material);
  const program = entry.currentProgram;
  if (!program?.program || entry.programs?.get(program.cacheKey) !== program)
    throw Error('Compiled program cache identity changed');
  return program;
}

function preparePrograms({T, renderer, gl, scene, camera, clone, meshes, checkDeadline}) {
  const authored = new Map(meshes.map(mesh => [mesh, mesh.material]));
  const originalSide = new Map([...authored.values()].map(material => [material, material.side]));
  const originalVersion = new Map([...originalSide.keys()].map(material => [material, material.version]));
  const opaque = meshes.filter(({material}) => !(material.transmission > 0) && !material.transparent);
  const transmittedBack = meshes.filter(({material}) => material.transmission > 0 &&
    material.side === T.DoubleSide && !material.transparent);
  const screenBack = meshes.filter(({material}) => material.transparent && material.side === T.DoubleSide &&
    !(material.transmission > 0) && !material.forceSinglePass);
  if (opaque.length !== 5 || transmittedBack.length !== 4 || screenBack.length !== 1)
    throw Error('Private Left runtime material cohort differs from the verified build');

  const variants = new Map();
  const restoreMaterials = () => {
    for (const [mesh, material] of authored) mesh.material = material;
    for (const [material, side] of originalSide) material.side = side;
  };
  function compileSlice(meshesForPass, label, useBackSide) {
    checkDeadline();
    const selected = new Set(meshesForPass);
    for (const [mesh, material] of authored) {
      mesh.material = selected.has(mesh) ? material : null;
      if (mesh.material && useBackSide) material.side = T.BackSide;
    }
    const compiled = renderer.compile(clone, camera, scene);
    if (compiled.size !== new Set(meshesForPass.map(mesh => mesh.material)).size)
      throw Error('Unexpected material selected by renderer.compile');
    for (const material of compiled) variants.set(currentProgram(renderer, material), label);
    restoreMaterials();
  }

  withRendererState(renderer, gl, () => {
    // A plain target selects Three's transmission shader branch. This target receives no draws.
    const offscreen = new T.WebGLRenderTarget(1, 1);
    const face = renderer.getActiveCubeFace();
    const mip = renderer.getActiveMipmapLevel();
    try {
      renderer.setRenderTarget(offscreen);
      compileSlice(opaque, 'transmission-opaque', false);
      compileSlice(transmittedBack, 'transmission-backside', true);
      renderer.setRenderTarget(null, face, mip);
      compileSlice(screenBack, 'screen-transparent-backside', true);
    } finally {
      restoreMaterials();
      renderer.setRenderTarget(null, face, mip);
      offscreen.dispose();
    }
  });
  if (variants.size !== 7 || [...originalVersion].some(([material, version]) => material.version !== version))
    throw Error('Prospective pass variants or authored material versions changed');

  checkDeadline();
  const main = withRendererState(renderer, gl, () => {
    try {
      return renderer.compile(clone, camera, scene);
    } finally {
      restoreMaterials();
    }
  });
  const programs = new Map([...main].map(material => [currentProgram(renderer, material), 'main']));
  if (programs.size !== 7) throw Error('Private Left main program cohort changed');
  for (const [program, pass] of variants) programs.set(program, pass);
  if (programs.size !== 14) throw Error('Private Left prospective program identities changed');
  for (const [material, side] of originalSide) {
    // Stock r158 compile toggles BackSide and FrontSide for double-pass transparency.
    const delta = material.transparent && side === T.DoubleSide && !material.forceSinglePass ? 2 : 0;
    if (material.side !== side || material.version !== originalVersion.get(material) + delta)
      throw new PrewarmRestoreError('Garage Left preparation changed authored material state.');
  }
  return programs;
}

function texturePrewarm(renderer, meshes) {
  const textures = new Map();
  for (const {material} of meshes) {
    for (const role of MODEL_TEXTURE_ROLES) {
      const texture = material[role];
      if (!texture) continue;
      const {width, height} = texture.image || {};
      if (!texture.isTexture || texture.isVideoTexture || texture.isCubeTexture || texture.isRenderTargetTexture ||
          !Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 4096 || height > 4096)
        throw Error('Private Left static texture cohort changed');
      const bindings = textures.get(texture) || [];
      bindings.push({material, role});
      textures.set(texture, bindings);
    }
  }
  if (textures.size !== 11) throw Error('Private Left static texture count changed');
  return textures;
}

async function preparePrivateLeftRender({T, sceneEl, effects, signal, device = globalThis.navigator,
  isHidden = () => document.hidden, now = () => performance.now(), budgetMs = 2300}) {
  signal?.throwIfAborted();
  const {renderer, object3D: scene, camera} = sceneEl;
  const root = effects.object3D;
  if ((device?.deviceMemory > 0 && device.deviceMemory < 4) ||
      (device?.hardwareConcurrency > 0 && device.hardwareConcurrency < 4))
    return {status:'skipped', reason:'low-device-capacity'};
  if (T.REVISION !== '158' || !renderer?.capabilities?.isWebGL2 || !renderer.debug?.checkShaderErrors ||
      typeof renderer.compile !== 'function' || typeof renderer.initTexture !== 'function' ||
      renderer.getRenderTarget() !== null || renderer.xr?.isPresenting || root.parent || root.visible ||
      !scene?.isScene || !camera?.isCamera || isHidden())
    return {status:'skipped', reason:'runtime-precondition'};
  const gl = renderer.getContext();
  if (gl.isContextLost()) return {status:'skipped', reason:'context-lost'};
  const start = now();
  const checkDeadline = () => {
    signal?.throwIfAborted();
    if (isHidden() || gl.isContextLost() || renderer.getRenderTarget()?.isXRRenderTarget || sceneEl.camera !== camera)
      throw Error('Display context changed during private Left preparation');
    if (now() - start > budgetMs) throw Error('Private Left preparation exceeded its startup budget');
  };
  const clone = root.clone(true);
  clone.visible = true;
  clone.updateMatrixWorld(true);
  try {
    const meshes = [];
    clone.traverse(mesh => {if (mesh.isMesh) meshes.push(mesh);});
    if (meshes.length !== 10 || meshes.some(mesh => !mesh.material || Array.isArray(mesh.material)))
      throw Error('Private Left runtime mesh cohort changed');
    const textures = texturePrewarm(renderer, meshes);
    const programs = preparePrograms({T, renderer, gl, scene, camera, clone, meshes, checkDeadline});
    const compileMs = now() - start;
    do {
      checkDeadline();
      if ([...programs.keys()].every(program => program.isReady())) break;
      await new Promise(resolve => setTimeout(resolve, 10));
    } while (true);
    const readyMs = now() - start;
    withRendererState(renderer, gl, () => {
      for (const program of programs.keys()) {
        checkDeadline();
        if (!Array.isArray(program.getUniforms()?.seq) || !program.getAttributes() || program.diagnostics?.runnable === false)
          throw Error('Stock Garage Left program diagnostics failed');
      }
    });
    const reflectionMs = now() - start - readyMs;
    const uploadStart = now();
    withRendererState(renderer, gl, () => {
      for (const [texture, bindings] of textures) {
        checkDeadline();
        const version = texture.version;
        const source = texture.source;
        const sourceVersion = source.version;
        renderer.initTexture(texture);
        if (texture.version !== version || texture.source !== source || source.version !== sourceVersion ||
            bindings.some(({material, role}) => material[role] !== texture))
          throw new PrewarmRestoreError('Garage Left preparation changed authored texture state.');
      }
    });
    checkDeadline();
    return {status:'ready', elapsedMs:now() - start, compileMs, readyMs, reflectionMs,
      textureMs:now() - uploadStart, textureCount:textures.size,
      programs:[...programs].map(([program, pass]) => ({id:program.id, pass}))};
  } catch (error) {
    signal?.throwIfAborted();
    if (error instanceof PrewarmRestoreError) throw error;
    return {status:'fallback', elapsedMs:now() - start, reason:error.message};
  } finally {
    clone.clear();
  }
}

;// ../../../../../../../App/src/garage-ar/appearance-gate.js
const MAX_CHECK_MS = 2400
const MAX_SAMPLES = 8
const CONFIRMATIONS = 2

/** Limit camera verification to two agreeing samples within a native lock. */
function createGarageAppearanceGate({score, onChange, now = () => performance.now()}) {
  let status = 'idle', token = null, startedAt = 0, elapsedMs = 0
  let attempts = 0, acceptedEpisodes = 0, rejectedEpisodes = 0, unconfirmedEpisodes = 0
  let samples = 0, qualifyingFrames = 0, lastScore = null
  let lastTime = -Infinity, generation = null, previousDecision = null, streak = 0

  function change(next) {
    if (status === next) return
    if (status === 'checking') elapsedMs = now() - startedAt
    if (next !== 'checking') token = null
    status = next
    if (status === 'accepted') acceptedEpisodes++
    if (status === 'rejected') rejectedEpisodes++
    if (status === 'unconfirmed') unconfirmedEpisodes++
    onChange?.(status)
  }

  function begin() {
    if (token) return token
    token = {}
    startedAt = now()
    elapsedMs = samples = qualifyingFrames = streak = 0
    generation = previousDecision = lastScore = null
    lastTime = -Infinity
    attempts++
    change('checking')
    return token
  }

  function update() {
    if (token && now() - startedAt >= MAX_CHECK_MS) change('unconfirmed')
  }

  function onCameraFrame(frame) {
    update()
    if (!token || frame.captureToken !== token || frame.frameAligned !== true ||
        !Number.isFinite(frame.time) || frame.time <= lastTime) return
    lastTime = frame.time
    if (frame.generation !== generation) {
      generation = frame.generation
      previousDecision = null
      streak = 0
    }

    if (frame.poseStable !== true) {
      previousDecision = null
      streak = 0
      return
    }

    const result = score(frame)
    lastScore = result
    samples++
    const {decision} = result
    if (decision === 'match' || decision === 'mismatch') {
      qualifyingFrames++
      streak = previousDecision === decision ? streak + 1 : 1
      previousDecision = decision
      if (streak === CONFIRMATIONS) {
        change(decision === 'match' ? 'accepted' : 'rejected')
        return
      }
    } else {
      previousDecision = null
      streak = 0
    }
    if (samples >= MAX_SAMPLES) change('unconfirmed')
  }

  return {
    begin, update, onCameraFrame,
    reset: () => change('idle'),
    unavailable: () => change('unavailable'),
    captureToken: () => token,
    accepted: () => status === 'accepted',
    getDiagnostics: () => ({status, attempts, acceptedEpisodes, rejectedEpisodes, unconfirmedEpisodes,
      samples, qualifyingFrames, elapsedMs: token ? now() - startedAt : elapsedMs, lastScore}),
  }
}

;// ../../../../../../../App/src/garage-ar/camera-projection.js
/** Project canonical panel UVs into the frame-aligned, uncomposited camera. */
function projectGarageCameraPoint(frame, u, v, requireCanvasVisible = true) {
  const x = u - .5
  const y = (.5 - v) * frame.panelAspect
  const panel = frame.panelMatrix
  const vp = frame.viewProjectionMatrix
  const world = [0, 1, 2, 3].map(i => panel[i] * x + panel[i + 4] * y + panel[i + 12])
  const clip = [0, 1, 2, 3].map(i =>
    vp[i] * world[0] + vp[i + 4] * world[1] + vp[i + 8] * world[2] + vp[i + 12] * world[3])
  if (!clip.every(Number.isFinite) || clip[3] <= 1e-6) return null
  const {viewport, canvasWidth, canvasHeight} = frame
  const nx = clip[0] / clip[3]
  const ny = clip[1] / clip[3]
  if ((requireCanvasVisible && (Math.abs(nx) >= 1 || Math.abs(ny) >= 1)) || Math.abs(clip[2] / clip[3]) > 1) return null
  return [
    ((nx + 1) * canvasWidth / 2 - viewport.offsetX) / viewport.width,
    1 - ((ny + 1) * canvasHeight / 2 - viewport.offsetY) / viewport.height,
  ]
}

;// ./replay-preflight/left-landmark-js-v1/verify-left.mjs
const referenceSha256 = 'd9da2d6bbf5f8df98a59ba7a0e0205f88dd6ef8c54df071239ea864619730923';
const minimumSimilarity = 0.65;
const canonicalWidth = 480;
const canonicalHeight = 360;
const regions = {
  lower_left_pressure_dial: [35, 315, 86, 355],
  upper_left_valve: [84, 173, 135, 241],
  lower_right_valve: [398, 266, 456, 335],
};
const gaussian = [0.0544886845, 0.244201342, 0.402619947, 0.244201342, 0.0544886845];
const radius = 3; // Gaussian radius two plus Sobel radius one.

function patchGradients(read, [x0, y0, x1, y1]) {
  const width = x1 - x0 + 2 * radius, height = y1 - y0 + 2 * radius;
  const sampled = new Float32Array(width * height);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const value = read(x0 + x - radius, y0 + y - radius);
    if (!Number.isFinite(value)) return null;
    sampled[y * width + x] = value;
  }
  const horizontal = new Float32Array(sampled.length);
  const smooth = new Float32Array(sampled.length);
  for (let y = 0; y < height; y++) for (let x = 2; x < width - 2; x++) {
    const offset = y * width + x;
    for (let tap = -2; tap <= 2; tap++) horizontal[offset] += sampled[offset + tap] * gaussian[tap + 2];
  }
  for (let y = 2; y < height - 2; y++) for (let x = 2; x < width - 2; x++) {
    const offset = y * width + x;
    for (let tap = -2; tap <= 2; tap++) smooth[offset] += horizontal[offset + tap * width] * gaussian[tap + 2];
  }
  const gradients = new Float32Array((x1 - x0) * (y1 - y0) * 2);
  let index = 0, norm = 0;
  for (let y = radius; y < height - radius; y++) for (let x = radius; x < width - radius; x++) {
    const center = y * width + x;
    const top = center - width, bottom = center + width;
    const dx = smooth[top + 1] + 2 * smooth[center + 1] + smooth[bottom + 1] -
      smooth[top - 1] - 2 * smooth[center - 1] - smooth[bottom - 1];
    const dy = smooth[bottom - 1] + 2 * smooth[bottom] + smooth[bottom + 1] -
      smooth[top - 1] - 2 * smooth[top] - smooth[top + 1];
    gradients[index++] = dx;
    gradients[index++] = dy;
    norm += dx * dx + dy * dy;
  }
  return {gradients, norm:Math.sqrt(norm)};
}

function makeCameraSampler(frame) {
  if (!frame) return null;
  const {data, width, height, format = 'gray8'} = frame;
  const bytesPerPixel = format === 'gray8' ? 1 : format === 'rgba8' ? 4 : 0;
  const stride = frame.stride ?? width * bytesPerPixel;
  if (!(data instanceof Uint8Array || data instanceof Uint8ClampedArray) || !bytesPerPixel ||
      !Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 2 || height < 2 ||
      !Number.isSafeInteger(stride) || stride < width * bytesPerPixel ||
      (height - 1) * stride + width * bytesPerPixel > data.byteLength) return null;
  const at = bytesPerPixel === 1 ? (x,y) => data[y * stride + x] : (x,y) => {
    const offset = y * stride + x * 4;
    return .299 * data[offset] + .587 * data[offset + 1] + .114 * data[offset + 2];
  };
  return (x,y) => {
    if (!(x >= 0 && y >= 0 && x < width - 1 && y < height - 1)) return NaN;
    const left = Math.floor(x), top = Math.floor(y);
    const fx = x - left, fy = y - top;
    return (1 - fy) * ((1 - fx) * at(left,top) + fx * at(left + 1,top)) +
      fy * ((1 - fx) * at(left,top + 1) + fx * at(left + 1,top + 1));
  };
}

// Fit the projective map from the canonical unit rectangle to TL, TR, BR, BL.
function projectiveMap(corners) {
  if (!Array.isArray(corners) || corners.length !== 4 ||
      !corners.every(point => Array.isArray(point) && point.length === 2 && point.every(Number.isFinite))) return null;
  for (let i = 0; i < 4; i++) {
    const [ax,ay] = corners[i], [bx,by] = corners[(i + 1) % 4], [cx,cy] = corners[(i + 2) % 4];
    if ((bx - ax) * (cy - by) - (by - ay) * (cx - bx) <= 1) return null;
  }
  const source = [[0,0],[1,0],[1,1],[0,1]];
  const rows = source.flatMap(([u,v], index) => {
    const [x,y] = corners[index];
    return [[u,v,1,0,0,0,-u*x,-v*x,x], [0,0,0,u,v,1,-u*y,-v*y,y]];
  });
  for (let column = 0; column < 8; column++) {
    let pivot = column;
    for (let row = column + 1; row < 8; row++)
      if (Math.abs(rows[row][column]) > Math.abs(rows[pivot][column])) pivot = row;
    if (Math.abs(rows[pivot][column]) < 1e-10) return null;
    [rows[column], rows[pivot]] = [rows[pivot], rows[column]];
    const divisor = rows[column][column];
    for (let k = column; k < 9; k++) rows[column][k] /= divisor;
    for (let row = 0; row < 8; row++) {
      if (row === column) continue;
      const factor = rows[row][column];
      for (let k = column; k < 9; k++) rows[row][k] -= factor * rows[column][k];
    }
  }
  const [a,b,c,d,e,f,g,h] = rows.map(row => row[8]);
  if (![1, 1 + g, 1 + h, 1 + g + h].every(value => Number.isFinite(value) && value > 1e-6)) return null;
  return (x,y,read) => {
    const u = x / (canonicalWidth - 1), v = y / (canonicalHeight - 1);
    const w = g*u + h*v + 1;
    return read((a*u + b*v + c) / w, (d*u + e*v + f) / w);
  };
}

const held = (reason, scores = {}) => ({status:'HOLD_LANDMARK_EVIDENCE', reason, scores});

async function createLeftLandmarkVerifier(grayReference) {
  if (!(grayReference instanceof Uint8Array) || grayReference.byteLength !== canonicalWidth * canonicalHeight)
    throw Error('Expected a 480 × 360 gray8 landmark reference.');
  const referenceBytes = new Uint8Array(grayReference);
  const hash = await crypto.subtle.digest('SHA-256', referenceBytes);
  const hex = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
  if (hex !== referenceSha256) throw Error('Garage Left landmark reference hash mismatch.');
  function reflect101(index, length) {
    return index < 0 ? -index : index >= length ? 2 * length - index - 2 : index;
  }
  const readReference = (x,y) => referenceBytes[reflect101(y,canonicalHeight) * canonicalWidth +
    reflect101(x,canonicalWidth)];
  const references = Object.entries(regions).map(([name, bounds]) =>
    ({name, bounds, ...patchGradients(readReference, bounds)}));
  return function verify({frame, corners} = {}) {
    const sample = makeCameraSampler(frame);
    if (!sample) return held('INVALID_FRAME');
    const project = projectiveMap(corners);
    if (!project) return held('INVALID_CORNER_PROJECTION');
    const scores = {};
    let clipped = false;
    for (const reference of references) {
      const candidate = patchGradients((x,y) => project(x,y,sample), reference.bounds);
      if (!candidate) {scores[reference.name] = null; clipped = true; continue;}
      let dot = 0;
      for (let i = 0; i < candidate.gradients.length; i++)
        dot += candidate.gradients[i] * reference.gradients[i];
      const denom = candidate.norm * reference.norm;
      scores[reference.name] = denom > 1e-8 ? Math.max(-1, Math.min(1, dot / denom)) : 0;
    }
    if (clipped) return held('LANDMARK_OUTSIDE_FRAME', scores);
    if (Object.values(scores).some(score => score < minimumSimilarity)) return held('WEAK_LANDMARK', scores);
    return {status:'LEFT_LANDMARK_CONCORDANCE', scores};
  };
}

;// ./appearance.mjs




const captureSize = 480;
const cropCorners = [[0,0], [1,0], [1,1], [0,1]];

async function createLeftAppearance({manifest, reference, onChange}) {
  const verify = await createLeftLandmarkVerifier(reference);
  const [panelWidth, panelHeight] = manifest.panelImagePx;
  const [left, top, width, height] = manifest.sourceCropPx;
  const panelCorners = cropCorners.map(([u,v]) =>
    [(left + u * width) / panelWidth, (top + v * height) / panelHeight]);

  return createGarageAppearanceGate({onChange, score(aligned) {
    const {cols, rows, rowBytes, pixels} = aligned.frame ?? {};
    const corners = panelCorners.map(([u,v]) => {
      const point = projectGarageCameraPoint(aligned, u, v, false);
      return point && [point[0] * cols - .5, point[1] * rows - .5];
    });
    const result = verify({corners, frame:{
      width:cols, height:rows, stride:rowBytes, data:pixels, format:'rgba8',
    }});
    const decision = result.status === 'LEFT_LANDMARK_CONCORDANCE' ? 'match' :
      result.reason === 'WEAK_LANDMARK' ? 'mismatch' : 'inconclusive';
    return {...result, decision};
  }});
}

;// ./session.mjs










const glOneTapAuthor=(()=>{
  'use strict';
  const {createGarageLeftC44Wheel,C44_WHEEL}=(()=>{
// Garage Left C44 only. Detached integration candidate, not imported by the public scanner.
const C44_WHEEL = Object.freeze({
  wallId:'garage-left', targetId:'steampunk-garage-wide', manifestWall:5,
  assetSHA:'889f80d1f2817a29d3ea01ad9395379fd5833890bc1d2f1598ba57154bc7ffb9', assetBytes:43745404,
  historicalR38SHA:'1a0eed4ea649ea99fe7091a13f42a11737d1657d9b8525c3bace186801746206',
  originalCurveSHA:'fe6167723ee0cb9125533cdd437fc18324f663d7c0299ff984f363debb52ca82',
  targetManifestSHA:'d187c7c6f783bd8c48fb3fbb698fb5300162c9637216d1f18d53533458907f40',
  compiledTargetSHA:'759442ca453cdb5997d4b70bd9e687e473b2b65f87f75bbb9988ade728e4bbb4',
  sourceIndexSHA:'88c527c17b5dae56bcff74896323a0179819bca9c88cc3e5c329c7493faf4ae3',
  stationaryIndexSHA:'c35d8e0410251988af20d0c05793b9823cc3860cd5880618e51571e050620780',
  handwheelIndexSHA:'0250541ec4389c0c6226966bad8c1517ffa44f4a921710e3efbec6448a6bd090',
  positionSHA:'93fb361f7eb34460a6bcdc9be2d418f637272208abd4a58c8a120023698db2d1',
  normalSHA:'8eb2e5ddbd6a0e2319b50f674d5fe2a1378badc7de9e2de394a4268cdae1a39d',
  uvSHA:'a8c44fa0bd636b4742ebeef83a693a78e0d7f17639d15be585d5db9fc8bd5ba6',
  parent:83,node:84,mesh:8,primitive:0,material:8,stationaryTriangles:53854,handwheelTriangles:26952,
});
const FACE_RUNS=[[2586,25650],[76522,76538],[76546,77746],[78114,78482],[78502,80806]];
const LOCAL84=[
  .4144219160079956,1.0936927134383458e-16,1.7095418136658935e-10,0,
  -1.0969651256818246e-23,-.41442176699638367,2.651295858413505e-7,0,
  1.7095423687774058e-10,-2.651295858413505e-7,-.41442176699638367,0,
  .38079824582249067,.15941373090015099,.2529508962534477,1,
];
const OWNERS=new WeakMap();
const diag=(ok, code)=>Object.freeze({ok,code});
const cancelled=()=>diag(false,'stale_or_cancelled');
const insist=(yes,code)=>{if(!yes)throw Object.assign(new Error(code),{code});};
const view=a=>new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
const bytes=a=>a instanceof ArrayBuffer?new Uint8Array(a):
  ArrayBuffer.isView(a)&&a.buffer instanceof ArrayBuffer?view(a):null;
const sameMat=(a,b,e=1e-8)=>a?.elements?.every((x,i)=>Number.isFinite(x)&&Math.abs(x-b[i])<=e);
async function digest(a){
 const d=await globalThis.crypto.subtle.digest('SHA-256',a);
 return Array.from(new Uint8Array(d),x=>x.toString(16).padStart(2,'0')).join('');
}
function freshCurve(){
 let A=-Infinity,E=3.4,turns=0,time=0,angle=0;
 return {
  step(u){
   time=u;
   if(u>=E){if(u-A>5){A=u;turns++;}E=u+9.4;}
   const n=(u-A)/2.4, a=.36*Math.sin(u*1.45)+.08*Math.sin(.73*u);
   const o=n>=0&&n<1?Math.pow(Math.sin(n*Math.PI),2):0;
   angle=a*(1-o)+Math.PI*.56*o;
   return {time,angle,turns};
  },
  trigger(u){if(!(u-A>2.4))return false;A=u;turns++;return true;},
 };
}

async function validate(T, packet, isFresh){
 const k=C44_WHEEL;
 const alive=()=>insist(isFresh(),'stale_or_cancelled');
 alive();
 insist(packet.wallId===k.wallId&&packet.targetId===k.targetId,'wrong_model_target');
 insist(packet.targetManifestSHA===k.targetManifestSHA&&packet.compiledTargetSHA===k.compiledTargetSHA,'wrong_target_pins');
 const b=bytes(packet.modelBytes);
 insist(b?.byteLength===k.assetBytes,'wrong_asset_bytes');
 insist(globalThis.isSecureContext!==false&&globalThis.crypto?.subtle,'secure_digest_unavailable');
 const pinned=async(a,expected,what)=>{alive();const h=await digest(a);alive();insist(h===expected,what);};
 await pinned(b,k.assetSHA,'wrong_asset_hash');
 const root=packet.gltf?.scene, lookup=packet.gltf?.parser?.associations;
 insist(root?.isObject3D&&typeof lookup?.get==='function','unproven_loader_associations');
 const source=[], parents=[];
 root.traverse(a=>{
  const link=lookup.get(a);
  if(link?.nodes===k.node)source.push(a);
  if(link?.nodes===k.parent)parents.push(a);
 });
 insist(source.length===1&&parents.length===1,'duplicate_or_missing_node');
 const src=source[0],parent=parents[0], link=lookup.get(src);
 insist(src.isMesh&&!src.isSkinnedMesh&&!src.isInstancedMesh&&src.children.length===0&&
   link?.meshes===k.mesh&&link?.primitives===k.primitive&&src.parent===parent&&parent.parent===root,'wrong_n84_m8_p0_or_n83_parent');
 const parsedNodes=packet.gltf.parser.json?.nodes;
 insist(parsedNodes?.[84]?.name==='capture_Valve.003'&&parsedNodes?.[83]?.name==='Garage left AR orientation','wrong_node_metadata');
 const g=src.geometry, m=src.material;
 insist(!Array.isArray(m)&&m?.name==='Valve.003 baked PBR'&&lookup.get(m)?.materials===k.material,'wrong_material_owner');
 insist(g?.isBufferGeometry&&g.index?.array instanceof Uint32Array&&g.index?.itemSize===1&&
  g.index.count===242418&&g.groups.length===0&&Object.keys(g.morphAttributes).length===0&&
  g.drawRange.start===0&&(g.drawRange.count===Infinity||g.drawRange.count===242418),'wrong_index_layout');
 const specs=[['position',3,k.positionSHA],['normal',3,k.normalSHA],['uv',2,k.uvSHA]];
 insist(Object.keys(g.attributes).sort().join(',')==='normal,position,uv','wrong_attribute_set');
 for(const [name,size,h] of specs){
  const a=g.getAttribute(name);
  insist(a?.count===75346&&a.itemSize===size&&a.normalized===false&&a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute,'wrong_'+name+'_layout');
  await pinned(view(a.array),h,'wrong_'+name+'_hash');
 }
 const si=g.index.array;
 await pinned(view(si),k.sourceIndexSHA,'wrong_ordered_index_hash');
 const selected=new Uint8Array(80806);
 for(const [a,z] of FACE_RUNS){for(let i=a;i<z;i++){insist(!selected[i],'duplicate_face');selected[i]=1;}}
 insist(selected.reduce((a,b)=>a+b,0)===k.handwheelTriangles,'bad_partition');
 const shards=[new Uint32Array(k.stationaryTriangles*3),new Uint32Array(k.handwheelTriangles*3)], off=[0,0];
 for(let i=0;i<selected.length;i++){const q=selected[i];shards[q].set(si.subarray(i*3,i*3+3),off[q]);off[q]+=3;}
 await pinned(view(shards[0]),k.stationaryIndexSHA,'wrong_stationary_partition');
 await pinned(view(shards[1]),k.handwheelIndexSHA,'wrong_rotary_partition');
 alive();
 insist(src.parent===parent&&parent.parent===root&&src.geometry===g&&src.material===m&&g.index.array===si,'stock_changed_during_load');
 if(src.matrixAutoUpdate)src.updateMatrix();
 if(parent.matrixAutoUpdate)parent.updateMatrix();
 insist(sameMat(src.matrix,LOCAL84)&&sameMat(parent.matrix,new T.Matrix4().makeRotationX(Math.PI/2).elements),'wrong_authored_local_pose');
 const rest=src.matrix.clone(), pivot=new T.Vector3().setFromMatrixPosition(rest);
 const axis=new T.Vector3(0,-1,0).transformDirection(rest); // native -Y, expressed in parent n83 space
 const signedModelAxis=axis.clone().transformDirection(parent.matrix);
 insist(signedModelAxis.dot(new T.Vector3(0,0,1))>.999999&&axis.y>.999999,'wrong_signed_axis');
 insist(!OWNERS.has(src),'leaf_already_owned');
 const token={};OWNERS.set(src,token);
 let forks=[], active=false, disposed=false, originalVisible;
 try{
  for(let i=0;i<shards.length;i++){
   const g1=new T.BufferGeometry();
   for(const [name,a] of Object.entries(g.attributes))g1.setAttribute(name,a);
   g1.setIndex(new T.BufferAttribute(shards[i],1));
   g1.boundingBox=g.boundingBox?.clone()??null;g1.boundingSphere=g.boundingSphere?.clone()??null;
   const o=new T.Mesh(g1,m);
   o.name=i===0?'C44 stationary Valve.003 geometry':'C44 independent Valve.003 handwheel';
   o.matrixAutoUpdate=false;o.matrix.copy(rest);
   o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;o.renderOrder=src.renderOrder;
   o.layers.mask=src.layers.mask;o.frustumCulled=src.frustumCulled;
   forks.push(o);
  }
 }catch(err){if(OWNERS.get(src)===token)OWNERS.delete(src);for(const o of forks){for(const n in o.geometry.attributes)o.geometry.deleteAttribute(n);o.geometry.dispose();}throw err;}
 const P=new T.Matrix4().makeTranslation(pivot.x,pivot.y,pivot.z);
 const Pneg=new T.Matrix4().makeTranslation(-pivot.x,-pivot.y,-pivot.z);
 const R=new T.Matrix4();
 function owns(){
  if(src.matrixAutoUpdate)src.updateMatrix();
  return !disposed&&OWNERS.get(src)===token&&src.parent===parent&&parent.parent===root&&
    src.geometry===g&&src.material===m&&sameMat(src.matrix,rest.elements);
 }
 function deactivate(){
  if(!active)return;
  active=false; for(const o of forks)o.removeFromParent();
  // Restore the actual stock visibility that this binding took ownership of on acquisition.
  src.visible=originalVisible;
 }
 return {
  activate(){
   if(active||!owns()||src.visible!==true||forks.some(o=>o.parent))return false;
   originalVisible=src.visible;
   active=true;
   try{
    for(const o of forks){o.matrix.copy(rest);o.matrixWorldNeedsUpdate=true;parent.add(o);}
    src.visible=false;return true;
   }catch(e){deactivate();throw e;}
  },
  step(angle){
   if(!active||!owns()||src.visible!==false||forks.some(o=>o.parent!==parent))return false;
   // All transforms here are relative to n83. Never cache/cancel any outer tracking world pose.
   R.makeRotationAxis(axis,angle);
   forks[1].matrix.copy(P).multiply(R).multiply(Pneg).multiply(rest);
   forks[1].matrixWorldNeedsUpdate=true;
   return true;
  },
  deactivate,
  dispose(){
   if(disposed)return;deactivate();disposed=true;
   for(const o of forks){
    // Attributes still belong to the original geometry; avoid disposing their WebGL buffers.
    for(const name of Object.keys(o.geometry.attributes))o.geometry.deleteAttribute(name);
    o.geometry.dispose();
   }
   if(OWNERS.get(src)===token)OWNERS.delete(src);
   forks=[];
  },
  state:()=>({active,stockVisible:src.visible,pivotParent:pivot.toArray(),axisParent:axis.toArray(),signedModelAxis:signedModelAxis.toArray()}),
 };
}

/**
 * Host must supply bytes it hash-verified and parsed into its actual pinned gltf.scene.
 * Lifecycle is deliberately separate from tracking detection and camera permissions.
 */
function createGarageLeftC44Wheel({THREE:T, visibility=globalThis.document,
  reducedMotion=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)'),
  page=globalThis.window}={}){
 insist(T?.Matrix4&&T?.Vector3&&T?.Mesh&&T?.BufferGeometry&&T?.BufferAttribute,'three_required');
 let selected=null,run=null,lock=null,curve=null,serial=0,runSerial=0,disposed=false,why='no_model',frame=null;
 const allowed=()=>visibility?.hidden===false&&reducedMotion?.matches===false;
 const unsub=[];
 const event=(target,type,fn)=>{if(typeof target?.addEventListener==='function'&&typeof target?.removeEventListener==='function'){target.addEventListener(type,fn);unsub.push(()=>target.removeEventListener(type,fn));}};
 function lose(reason){
  selected?.binding?.deactivate();lock=null;curve=null;frame=null;why=reason;
 }
 function stop(reason='stopped'){
  lose(reason);run=null;
  if(selected?.phase==='pending'){selected.abort.abort();selected.phase='cancelled';}
 }
 event(visibility,'visibilitychange',()=>{if(!allowed())stop('background_or_reduced_motion');});
 event(reducedMotion,'change',()=>{if(!allowed())stop('background_or_reduced_motion');});
 event(page,'pagehide',()=>stop('page_hidden'));
 function release(reason){
  stop(reason);
  const old=selected;selected=null;
  if(old){old.abort.abort();old.binding?.dispose();}
 }
 return Object.freeze({
  selectModel(packet={}){
   release('model_switched');
   const token=Object.freeze({epoch:++serial});
   if(disposed)return {token,ready:Promise.resolve(diag(false,'disposed'))};
   const state={token,phase:'pending',binding:null,abort:new AbortController()};
   selected=state; why='validating';
   const fresh=()=>!disposed&&selected===state&&!state.abort.signal.aborted;
   const ready=validate(T,packet,fresh).then(binding=>{
    if(!fresh()){binding.dispose();return cancelled();}
    state.binding=binding;state.phase='ready';why='waiting_for_start';return diag(true,'verified_off');
   },err=>{
    if(!fresh())return cancelled();
    state.phase='rejected';why=err.code??'validation_failed';return diag(false,why);
   });
   return Object.freeze({token,ready});
  },
  start(modelToken){
   if(disposed||!selected||selected.token!==modelToken||selected.phase!=='ready'||!allowed())return null;
   if(run!==null){stop('duplicate_start');return null;}
   run={token:Object.freeze({epoch:modelToken.epoch,start:++runSerial}),lastId:0};
   why='waiting_for_fresh_target';return run.token;
  },
  targetFound(runToken,{targetId,lockId}={}){
   if(disposed||!run||run.token!==runToken)return null; // Stale events cannot disturb a new model/run.
   if(!allowed()){stop('background_or_reduced_motion');return null;}
   if(targetId!==C44_WHEEL.targetId){stop('wrong_target');return null;}
   if(lock||!Number.isSafeInteger(lockId)||lockId<=run.lastId){stop('duplicate_or_stale_target');return null;}
   try{
    if(!selected?.binding?.activate()){stop('stock_not_available');return null;}
   }catch{stop('activation_failed');return null;}
   run.lastId=lockId;
   lock={token:Object.freeze({run:runToken.start,lockId}),startTime:null,lastTime:null};
   curve=freshCurve();frame=curve.step(0);why='tracking';return lock.token;
  },
  targetLost(lockToken){
   if(!lock||lock.token!==lockToken)return false;
   lose('target_lost');return true; // A new acquisition ID may resume this same explicitly started run.
  },
  update(lockToken,nowMs){
   if(!lock||lock.token!==lockToken)return null;
   if(!allowed()){stop('background_or_reduced_motion');return null;}
   if(!Number.isFinite(nowMs)||nowMs<0||(lock.lastTime!==null&&nowMs<lock.lastTime)){stop('invalid_frame_clock');return null;}
   lock.startTime??=nowMs;lock.lastTime=nowMs;
   frame=curve.step((nowMs-lock.startTime)/1000);
   try{if(!selected.binding.step(frame.angle)){stop('stock_changed_or_detached');return null;}}
   catch{stop('pose_update_failed');return null;}
   return {...frame};
  },
  triggerRight(lockToken,nowMs){
   if(!lock||lock.token!==lockToken||lock.lastTime===null)return false;
   if(!allowed()){stop('background_or_reduced_motion');return false;}
   if(!Number.isFinite(nowMs)||nowMs<lock.lastTime)return false;
   lock.lastTime=nowMs;
   return curve.trigger((nowMs-lock.startTime)/1000);
  },
  stop(){stop();},
  dispose(){if(disposed)return;disposed=true;release('disposed');for(const f of unsub.splice(0))f();},
  state(){return {phase:selected?.phase??(disposed?'disposed':'no_model'),started:!!run,tracking:!!lock,reason:why,
    frame:frame&&{...frame},binding:selected?.binding?.state()??null};},
 });
}


return {createGarageLeftC44Wheel,C44_WHEEL};
  })();
// Detached V10 host bridge only. It does not start the camera or consume raw SDK events.


const K=C44_WHEEL;
const freshToken=()=>Object.freeze(Object.create(null));
const outcome=(ok,code)=>Object.freeze({ok,code});
const decoder=new TextDecoder();
const bytes=v=>v instanceof ArrayBuffer ? new Uint8Array(v) :
  ArrayBuffer.isView(v) && v.buffer instanceof ArrayBuffer ?
    new Uint8Array(v.buffer,v.byteOffset,v.byteLength) : null;
const sha=async v=>Array.from(new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256',v)),x=>x.toString(16).padStart(2,'0')).join('');
const sameJSON=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function contains(ancestor,object){
  for(let p=object; p; p=p.parent) if(p===ancestor) return true;
  return false;
}

/**
 * One real Start AR click per stock Garage Left V10 operation. The only
 * integration authority is the existing entry/prepare/present/update path.
 */
function installGarageLeftOneClick({THREE,startButton,
  visibility=startButton?.ownerDocument,
  page=startButton?.ownerDocument?.defaultView,
  reducedMotion=page?.matchMedia?.('(prefers-reduced-motion: reduce)'),
}={}){
  const NativeEvent=startButton?.ownerDocument?.defaultView?.Event;
  if(!NativeEvent || startButton?.id!=='garage-start' || startButton?.localName!=='button'){
    throw new TypeError('expected_original_garage_start_button');
  }
  let current=null, dead=false, reason='off';
  const allowed=()=>visibility?.hidden===false&&reducedMotion?.matches===false;
  const unsub=[];
  function listen(target,name,fn){
    target?.addEventListener?.(name,fn);unsub.push(()=>target?.removeEventListener?.(name,fn));
  }
  function close(r, why){
    if(r!==current || !r) return false;
    // Unpublish ownership first, so reentrant or asynchronous callbacks fail closed.
    current=null;reason=why;
    r.signal?.removeEventListener('abort',r.onAbort);
    try{r.wheel.dispose();}catch{} // Do not interrupt camera teardown.
    r.model=r.view=r.wheelRun=null;
    return true;
  }
  function get(token){
    const r=current;
    if(!r || r.token!==token || dead) return null;
    if(r.signal?.aborted || !allowed()){close(r,'start_revoked');return null;}
    return r;
  }
  function authenticClick(e){
    // Read the native, [LegacyUnforgeable] slot. Synthetic dispatch and .click() both fail.
    const own=e instanceof NativeEvent && Object.getOwnPropertyDescriptor(e,'isTrusted');
    return own?.configurable===false && e.isTrusted===true && e.type==='click' && e.currentTarget===startButton;
  }
  function openView(r){
    if(!r.wheelRun || !r.view || r.view.lock) return;
    if(r.model.effectsRoot.visible!==true){clearView(r);return;}
    if(r.view.model!==r.model || !contains(r.view.root,r.model.effectsRoot) ||
       !contains(r.model.effectsRoot,r.model.gltf.scene)){
      close(r,'detached_tracking_root');return;
    }
    const lock=r.wheel.targetFound(r.wheelRun,{targetId:K.targetId,lockId:++r.id});
    if(!lock){close(r,'wheel_lock_rejected');return;}
    r.view.lock=lock;reason='visible_tracking';
  }
  function maybeStart(r){
    if(get(r.token)!==r || !r.ready || !r.camera || r.consumed) return;
    r.consumed=true;
    try{
      r.wheelRun=r.wheel.start(r.modelToken);
      if(!r.wheelRun){close(r,'wheel_start_rejected');return;}
      reason='armed_waiting_for_visible_target';
      openView(r);
    }catch{close(r,'wheel_start_failed');}
  }
  function clearView(r){
    const v=r.view;r.view=null;
    if(v?.lock) r.wheel.targetLost(v.lock);
    reason=r.wheelRun?'armed_waiting_for_visible_target':'waiting_for_verified_model_and_camera';
  }
  listen(visibility,'visibilitychange',()=>{if(!allowed())close(current,'page_hidden');});
  listen(reducedMotion,'change',()=>{if(!allowed())close(current,'reduced_motion');});
  listen(page,'pagehide',()=>close(current,'page_hidden'));

  return Object.freeze({
    // Synchronously inside the existing accepted handler's listener, before any await.
    captureStart(e, signal){
      if(dead || !authenticClick(e)) return null;
      if(current){close(current,'duplicate_start');return null;}
      if(startButton.disabled || startButton.hidden || !allowed() || !signal?.addEventListener || signal.aborted) return null;
      let wheel;
      try{wheel=createGarageLeftC44Wheel({THREE,visibility,page,reducedMotion});}
      catch{reason='adapter_unavailable';return null;}
      const r={token:freshToken(),signal,wheel,model:null,modelToken:null,view:null,
        ready:false,camera:false,consumed:false,wheelRun:null,id:0};
      r.onAbort=()=>close(r,'operation_aborted');
      signal.addEventListener('abort',r.onAbort,{once:true});
      current=r;reason='waiting_for_verified_model_and_camera';
      return r.token;
    },
    // Only for the original guarded busy branch, AFTER the 'Check door again' branch.
    rejectDuplicate(e){
      if(!dead && authenticClick(e) && current) return close(current,'duplicate_start');
      return false;
    },
    // Use raw bytes already pinned by the host, plus its own objects and parsed model.
    // This is initiated in parallel with stock initialization, never awaited on camera startup.
    async prepare(token,{manifestBytes,descriptorBytes,manifest,compiled,gltf,modelBytes,effectsRoot}={}){
      const r=get(token);
      if(!r) return outcome(false,'stale_intent');
      if(r.model){close(r,'duplicate_model');return outcome(false,'duplicate_model');}
      try{
        const mb=bytes(manifestBytes),db=bytes(descriptorBytes);
        if(!mb || !db || !gltf?.scene?.isObject3D || !effectsRoot?.isObject3D ||
           !contains(effectsRoot,gltf.scene)) throw Error('missing_verified_host_model');
        // Take independent immutable copies of the two small descriptors across WebCrypto waits.
        const m=new Uint8Array(mb),d=new Uint8Array(db);
        const rawManifest=JSON.parse(decoder.decode(m)),rawDescriptor=JSON.parse(decoder.decode(d));
        if(rawManifest.wallId!==K.manifestWall || rawManifest.compiledTargetName!==K.targetId ||
           rawDescriptor.name!==K.targetId || !sameJSON(rawManifest,manifest) || !sameJSON(rawDescriptor,compiled))
          throw Error('wrong_target_metadata');
        const env={manifest,gltf,effectsRoot};r.model=env;
        const hashes=await Promise.all([sha(m),sha(d)]);
        if(get(token)!==r) return outcome(false,'stale_intent');
        if(hashes[0]!==K.targetManifestSHA || hashes[1]!==K.compiledTargetSHA)
          throw Error('wrong_target_bytes');
        const model=r.wheel.selectModel({wallId:K.wallId,targetId:K.targetId,
          targetManifestSHA:hashes[0], compiledTargetSHA:hashes[1],gltf,modelBytes});
        const verified=await model.ready;
        if(get(token)!==r) return outcome(false,'stale_intent');
        if(!verified.ok){close(r,verified.code);return verified;}
        r.modelToken=model.token;r.ready=true;
        maybeStart(r);
        return current===r?outcome(true,'verified'):outcome(false,reason);
      }catch(e){
        if(get(token)!==r) return outcome(false,'stale_intent');
        close(r,e?.message || 'verification_failed');return outcome(false,reason);
      }
    },
    cameraStarted(token){
      const r=get(token);
      if(!r || r.camera) return false;
      r.camera=true;maybeStart(r);return current===r;
    },
    // Invoke by the accepted V10 appearance presenter after it attaches effectsRoot;
    // do not install a raw SDK/browser target listener for this bridge.
    acceptVisible(token,event){
      const r=get(token);
      if(!r || !r.model || event?.state!=='tracked' || r.model.effectsRoot.visible!==true) return null;
      if(event.manifest!==r.model.manifest || event.manifest.wallId!==K.manifestWall ||
         event.manifest.compiledTargetName!==K.targetId || !event.root?.isObject3D ||
         r.model.effectsRoot.parent!==event.root || !contains(r.model.effectsRoot,r.model.gltf.scene)){
        close(r,'wrong_visible_target_or_root');return null;
      }
      if(r.view?.root===event.root) return r.view.token; // accepted pose updates, not new acquisition edges
      try{
        if(r.view) clearView(r);
        const v={token:freshToken(),root:event.root,model:r.model,lock:null};r.view=v;
        openView(r);return current===r?v.token:null;
      }catch{close(r,'visible_lock_failed');return null;}
    },
    loseVisible(token,viewToken){
      const r=get(token);
      if(!r || !r.view || r.view.token!==viewToken) return false;
      try{clearView(r);return true;}catch{close(r,'visible_reset_failed');return false;}
    },
    frame(token,viewToken,nowMs){
      const r=get(token),v=r?.view;
      if(!v?.lock || v.token!==viewToken) return null;
      if(r.model.effectsRoot.visible!==true){clearView(r);return null;}
      if(r.model.effectsRoot.parent!==v.root || !contains(r.model.effectsRoot,r.model.gltf.scene)){
        close(r,'detached_tracking_root');return null;
      }
      try{
        const f=r.wheel.update(v.lock,nowMs);
        if(!f)close(r,'wheel_frame_rejected');
        return f;
      }catch{close(r,'wheel_frame_failed');return null;}
    },
    end(token,why='stopped'){
      return current?.token===token && close(current,why);
    },
    destroy(){
      if(dead)return;
      dead=true;close(current,'destroyed');for(const f of unsub.splice(0))f();
    },
    state(){
      return Object.freeze({reason,intent:!!current,ready:!!current?.ready,camera:!!current?.camera,
        armed:!!current?.wheelRun,visible:!!current?.view,tracking:!!current?.view?.lock});
    },
  });
}

return {installGarageLeftOneClick};
})();
function glInstallOneTap(T,startButton) {
  const flags=new URLSearchParams(location.search), on=flags.getAll('garage-left-valve-test');
  if (!isSecureContext || location.origin!=='https://shayan-kazeyami.github.io' ||
      !['/steampunk-wall-ar/walls/garage-left/','/steampunk-wall-ar/walls/garage-left/index.html'].includes(location.pathname) ||
      on.length!==1 || on[0]!=='1' || (flags.has('garage-left-valve-motion')||flags.has('garage-left-one-tap-private'))) return null;
  try {return glOneTapAuthor.installGarageLeftOneClick({THREE:T,startButton});}
  catch {return null;}
}

const glSharedDraft=isSecureContext===true&&location.origin==="https://shayan-kazeyami.github.io"&&["/steampunk-wall-ar/walls/garage-left/","/steampunk-wall-ar/walls/garage-left/index.html"].includes(location.pathname)&&location.hash===""&&location.search==="?wall=garage-left&prewarm=v10&garage-left-valve-test=1&ar-draft-fx=1";
async function prepareLeftSession({
  search, sceneEl, T, pins, signal, onState, onError, onObservation, oneTap, valveIntent, makeTracker = createTrackingAdapter,
}) {
  selectLeftRoute(search);
  if (!globalThis.isSecureContext) throw Error('Garage Left camera requires a trusted HTTPS origin or localhost.');
  if (T.REVISION !== '158') throw Error('Garage Left requires the pinned A-Frame Three r158 loader.');
  const resource = (path, pin) => pinnedResponse(path + '?v=' + pin, pin, {signal});
  const asJson = bytes => JSON.parse(new TextDecoder().decode(bytes));
  const [manifestBytes, descriptorBytes] = await Promise.all([
    resource('assets/target-manifest.json', pins.manifest),
    resource('image-targets/' + targetName + '.json', pins.target),
    resource(trackingImage, pins.luminance),
  ]);
  const [manifest, compiled] = [asJson(manifestBytes), asJson(descriptorBytes)];
  const target = verifyLeftTarget(manifest, compiled);
  signal?.throwIfAborted();
  const [modelBytes, hdrBytes] = await Promise.all([
    resource('assets/garage-left-c44-pbr-v2.glb', pins.model),
    resource('assets/studio.hdr', pins.environment),
  ]);
  signal?.throwIfAborted();
  const {scene:model, parser} = await new T.GLTFLoader().parseAsync(modelBytes, '');
  let effects, tracker, bridge, nativeEvent;
  let valveView, valveFrame;

  // Host-owned camera FX, only after original protected pose/appearance acceptance.
  let glFX=null,glFXRoot=null,glFXEpoch=0,glFXPending=null,glFXAccepted=false;
  const glFxReduced=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches===true;
  const glFxLive=()=>glSharedDraft && !signal?.aborted && !document.hidden && !glFxReduced()
    && glFXAccepted && !!valveIntent && nativeEvent?.state==='tracked' && nativeEvent.manifest===manifest
    && manifest.wallId===5 && manifest.compiledTargetName==='steampunk-garage-wide'
    && effects?.object3D?.parent===nativeEvent.root && effects.object3D.visible===true
    && model?.isObject3D;
  function clearSharedFX(){++glFXEpoch;glFXPending=null;glFXRoot=null;glFX?.dispose();glFX=null;}
  function updateSharedFX(ms){
    if(!glSharedDraft)return;
    if(!glFxLive()){if(glFX||glFXPending!==null)clearSharedFX();return;}
    const root=nativeEvent.root;
    if(glFXRoot&&glFXRoot!==root)clearSharedFX();
    if(glFX){try{glFX.tick(ms);}catch{clearSharedFX();}return;}
    if(glFXPending!==null)return;
    const generation=glFXEpoch;glFXPending=generation;glFXRoot=root;
    (async()=>{
      const body=modelBytes;
      const hash='889f80d1f2817a29d3ea01ad9395379fd5833890bc1d2f1598ba57154bc7ffb9';
      if(pins.model!==hash||body.byteLength!==43745404)return;
      const d=await crypto.subtle.digest('SHA-256',body);
      if(Array.from(new Uint8Array(d),b=>b.toString(16).padStart(2,'0')).join('')!==hash)return;
      if(generation!==glFXEpoch||!glFxLive()||nativeEvent.root!==root)return;
      const [shared,kit]=await Promise.all([import('../../scene-runtime/wall-scene-definition-v1.mjs'),import('../../scene-runtime/r38-wall-effects-v1.mjs')]);
      if(generation!==glFXEpoch||!glFxLive()||nativeEvent.root!==root)return;
      const rows=shared.wallSceneDefinition('garage-left',hash).rows.filter(r=>r.wallId==='garage-left'&&r.assetHash===hash&&r.space==='model-root-local');
      if(!rows.length)return;
      const layer=kit.mountR38DraftEffects({THREE:T,modelRoot:model,rows,assetHash:hash,wallId:'garage-left'});
      if(!layer.count){layer.dispose();return;}
      glFX=layer;
    })().catch(err=>console.warn('Optional Garage Left shared FX held; stock scanner unchanged.',err))
       .finally(()=>{if(glFXPending===generation)glFXPending=null;});
  }
  function clearValveView(){
    glFXAccepted=false; if(glFX||glFXPending!==null)clearSharedFX();
    if (valveView) oneTap?.loseVisible(valveIntent,valveView);
    valveView = null; valveFrame = null;
  }
  let captureAvailable = null;
  const nativeInput = {freshComputeFrames:0, repeatedFrames:0, finiteIntrinsicsFrames:0};
  const hdrUrl = URL.createObjectURL(new Blob([hdrBytes], {type:'application/octet-stream'}));
  const cancelEnvironment = () => effects?.dispose();
  try {
    signal?.throwIfAborted();
    model.userData.garageSourceExtensions = parser.json.extensionsUsed;
    effects = createGarageEffects({THREE:T, model, sceneEl, environmentUrl:hdrUrl});
    if (valveIntent) void oneTap.prepare(valveIntent,{manifestBytes,descriptorBytes,manifest,compiled,
      gltf:{scene:model,parser},modelBytes,effectsRoot:effects.object3D});
    signal?.addEventListener('abort', cancelEnvironment, {once:true});
    await effects.ready;
    signal?.throwIfAborted();
    const diagnostics = effects.getDiagnostics();
    if (diagnostics.environment.status !== 'ready' || diagnostics.lampBatch?.batches !== 5 ||
        diagnostics.triangles !== 571005)
      throw Error('Garage Left baseline environment or effects verification failed.');
    effects.setMatchEnabled(false);
    const reference = await resource('assets/left-witness-gray480x360.bin', pins.witness);
    const appearance = await createLeftAppearance({manifest, reference:new Uint8Array(reference), onChange:present});
    signal?.throwIfAborted();
    function present(status) {
      if (!nativeEvent || document.hidden || status === 'idle') {clearValveView();return;}
      const visible = status === 'accepted';
      glFXAccepted=visible;
      if (visible && effects.object3D.parent !== nativeEvent.root) nativeEvent.root.add(effects.object3D);
      effects.setTracked(visible);
      if (visible && valveIntent) {
        valveView = oneTap.acceptVisible(valveIntent,nativeEvent);
        if (!valveView) valveFrame = null;
      } else clearValveView();
      onState(visible ? nativeEvent : {...nativeEvent, state:'verifying', appearanceStatus:status});
    }
    function verifyPose() {
      clearValveView();
      effects.setTracked(false);
      appearance.reset();
      if (captureAvailable === false) appearance.unavailable();
      else appearance.begin();
    }
    function clear() {
      clearValveView();
      nativeEvent = null;
      appearance.reset();
      effects.setTracked(false);
    }
    tracker = makeTracker({
      sceneEl, manifest, compiledTarget:compiled, worldTracking:false, transientLossMs:150,
      nativePlanarPose:createNativePlanarPoseGuard({aspect:target.aspect,
        onPoseSuspect() {if (appearance.accepted()) present('pose-checking');},
        onPoseRecovered() {if (appearance.accepted()) present('accepted');},
        onRelocalized() {if (nativeEvent && !document.hidden) verifyPose();},
      }),
      onState(event) {
        if (event.state === 'tracked' && event.manifest === manifest && event.root && !document.hidden) {
          const sameLock = nativeEvent?.root === event.root;
          nativeEvent = event;
          if (!sameLock) verifyPose();
          return;
        }
        clear();
        onState(event.state === 'tracked' ? {...event, state:'searching'} : event);
      },
      onError(error) {clear(); onError(error);},
      onObservation,
    });
    let disposed = false;
    const usePrivatePrewarm = wantsLeftPrivatePrewarm(true, search);
    let renderPreparation = {status:usePrivatePrewarm ? 'pending' : 'inactive'};
    let prewarmTask;
    return {
      tracker, effects,
      async start() {
        if (disposed || signal?.aborted) return;
        if (usePrivatePrewarm) {
          if (!prewarmTask) {
            renderPreparation = {status:'preparing'};
            prewarmTask = preparePrivateLeftRender({T, sceneEl, effects, signal});
          }
          renderPreparation = await prewarmTask;
        }
        if (disposed || signal?.aborted) return;
        await tracker.start();
        if (disposed || signal?.aborted) return;
        const engine = window.XR8;
        const pixelModule = engine?.CameraPixelArray?.pipelineModule?.({luminance:false, maxDimension:captureSize});
        if (pixelModule?.onProcessGpu && engine.addCameraPipelineModule && engine.removeCameraPipelineModule) {
          bridge = createGarageCameraBridge({THREE:T, sceneEl, tracker, manifest, pixelModule,
            getCaptureToken:() => document.hidden ? null : appearance.captureToken(), onCameraFrame:appearance.onCameraFrame});
          const {onProcessGpu, onUpdate} = bridge;
          bridge.onProcessGpu = args => {
            const frame = args.frameStartResult;
            if (frame?.repeatFrame) nativeInput.repeatedFrames++;
            else if (frame?.computeTexture) nativeInput.freshComputeFrames++;
            return onProcessGpu(args);
          };
          bridge.onUpdate = args => {
            const intrinsics = args.processCpuResult?.reality?.intrinsics;
            if (intrinsics?.length === 16 && intrinsics[0] && intrinsics[5] && intrinsics.every(Number.isFinite))
              nativeInput.finiteIntrinsicsFrames++;
            return onUpdate(args);
          };
          engine.addCameraPipelineModule(bridge);
        }
        captureAvailable = !!bridge;
        if (!captureAvailable && nativeEvent) appearance.unavailable();
      },
      update(time, delta) {
        tracker.update(time, delta);
        appearance.update();
        updateSharedFX(performance.now());
        if (valveView) valveFrame = oneTap.frame(valveIntent,valveView,performance.now());
        else valveFrame = null;
      },
      recheck() {
        if (nativeEvent && bridge && !document.hidden) verifyPose();
      },
      diagnostics: () => ({wall:leftWall, wallId:5, target:targetName, assets:pins,
        verifiedInstalledCalibration:false, cameraColourCalibration:'held pending Left print profile',
        widthConvention:target.widthStatus,
        nominalPanel:panelCropTransform(manifest.panelImagePx, manifest.sourceCropPx),
        ...(usePrivatePrewarm ? {renderPreparation} : {}),
        runtime:tracker.getDiagnostics(), effects:effects.getDiagnostics(),
        ...(oneTap ? {privateOneTap:{...oneTap.state(), frame:valveFrame}} : {}),
        appearanceCheck:appearance.getDiagnostics(), cameraCapture:bridge?.getDiagnostics(), nativeInput:{...nativeInput}}),
      dispose() {
        if (disposed) return;
        disposed = true;
        oneTap?.end(valveIntent,'session-disposed');
        clear();
        if (bridge) window.XR8?.removeCameraPipelineModule?.(bridge.name);
        bridge = null;
        effects.dispose();
        return tracker.dispose();
      },
    };
  } catch (error) {
    clearSharedFX();
    oneTap?.end(valveIntent,'setup-failed');
    if (effects) effects.dispose();
    else disposeWallModel(model);
    await tracker?.dispose();
    throw error;
  } finally {
    signal?.removeEventListener('abort', cancelEnvironment);
    URL.revokeObjectURL(hdrUrl);
  }
}

;// ./entry.mjs






const A = window.AFRAME;
let tick = () => {}, tock = () => {};
A.registerComponent('garage-left-coordinator', {tick(t, d) {tick(t, d);}, tock() {tock();}});

async function boot() {
  const status = document.querySelector('#garage-status');
  selectLeftRoute(location.search);
  const scene = document.querySelector('a-scene');
  if (!scene.hasLoaded) await new Promise(resolve => scene.addEventListener('loaded', resolve, {once:true}));
  const start = document.querySelector('#garage-start');
  const stop = document.querySelector('#garage-stop');
  const download = document.querySelector('#garage-export');
  const cover = document.querySelector('#garage-cover');
  const T = A.THREE, renderer = scene.renderer;
  const oneTap = glInstallOneTap(T,start);
  let currentValveIntent;
  const field = createFieldSession({build:__webpack_require__.h(), wall:'garage-left', context:'GARAGE_LEFT_PRIVATE_NATIVE',
    maxSamples:600, performance});
  let session, controller, pendingDisposal, operation = 0, mode = 'idle', peakDraws = 0, lastFrame = null, lastSample = 0;
  const observations = [];
  const setState = (next, message, appearanceStatus) => {
    mode = next;
    const running = ['loading', 'searching', 'verifying', 'tracked', 'lost'].includes(next);
    const retry = next === 'verifying' && ['rejected', 'unconfirmed'].includes(appearanceStatus);
    start.hidden = running && !retry; stop.hidden = !running;
    start.textContent = retry ? 'Check door again' : 'Start AR';
    field.setActive(next === 'tracked' && !document.hidden);
    cover.hidden = ['searching', 'verifying', 'tracked', 'lost'].includes(next);
    status.textContent = message;
  };
  const originalRatio = renderer.setPixelRatio;
  function boundedRatio(requested) {
    const width = scene.clientWidth, height = scene.clientHeight;
    return originalRatio.call(this, Math.min(requested || 1, 1.5,
      width > 0 ? 1536 / width : Infinity, height > 0 ? 1536 / height : Infinity));
  }
  renderer.setPixelRatio = boundedRatio;
  function resize() {
    if (!scene.clientWidth || !scene.clientHeight) return;
    renderer.setPixelRatio(devicePixelRatio);
    renderer.setSize(scene.clientWidth, scene.clientHeight, false);
  }
  resize();
  scene.addEventListener('rendererresize', resize);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.outputColorSpace = T.SRGBColorSpace;
  renderer.info.autoReset = false;

  async function disposeSession() {
    operation++;
    oneTap?.end(currentValveIntent,'native-stop'); currentValveIntent = null;
    controller?.abort(); controller = null;
    const previous = session; session = null;
    field.stop();
    pendingDisposal ??= Promise.resolve(previous?.dispose());
    start.disabled = true;
    try {await pendingDisposal;}
    finally {pendingDisposal = null; start.disabled = false;}
  }
  async function begin(event) {
    if (mode === 'verifying' && session) {session.recheck(); return;}
    if (controller || session || pendingDisposal) {oneTap?.rejectDuplicate(event);return;}
    const id = ++operation;
    controller = new AbortController();
    const {signal} = controller;
    const valveIntent = oneTap?.captureStart(event,signal); currentValveIntent = valveIntent;
    const current = () => id === operation && !signal.aborted;
    observations.length = 0; peakDraws = lastSample = 0; lastFrame = null;
    field.start({timeOrigin:performance.timeOrigin, startedAtPerformanceMs:performance.now()}).setActive(false);
    setState('loading', 'Checking the private Garage Left artwork and model…');
    try {
      const next = await prepareLeftSession({search:location.search, sceneEl:scene, T, oneTap, valveIntent, pins:{"witness":"d9da2d6bbf5f8df98a59ba7a0e0205f88dd6ef8c54df071239ea864619730923","model":"889f80d1f2817a29d3ea01ad9395379fd5833890bc1d2f1598ba57154bc7ffb9","environment":"e7cfda5f4e98e623db12b8bfd0184e048488e4855d9c83e2751fb44a32e80c45","manifest":"d187c7c6f783bd8c48fb3fbb698fb5300162c9637216d1f18d53533458907f40","target":"759442ca453cdb5997d4b70bd9e687e473b2b65f87f75bbb9988ade728e4bbb4","luminance":"5b5289852dd9d0f5584253776710f6868369d709d26d47ef21325446e44fadf8"}, signal,
        onState(event) {
          if (!current()) return;
          const messages = {loading:'Opening camera…', searching:'Point the camera at the Garage Left artwork.',
            tracked:'Garage Left found. Alignment is provisional.', lost:'Bring the Garage Left artwork back into view.'};
          const verification = {checking:'Checking the Garage Left artwork…', 'pose-checking':'Checking tracking…',
            rejected:'Point the camera at Garage Left.', unconfirmed:'Frame the Garage Left artwork and check again.',
            unavailable:'This camera could not verify the Garage Left artwork.'};
          if (event.state === 'verifying') setState(event.state, verification[event.appearanceStatus], event.appearanceStatus);
          else if (messages[event.state]) setState(event.state, messages[event.state]);
        },
        onError(error) {
          if (!current()) return;
          setState('error', error.message || 'Garage Left camera could not start.');
          void disposeSession();
        },
        onObservation(event) {
          if (!current()) return;
          observations.push({time:performance.now(), ...event});
          if (observations.length > 1000) observations.shift();
        },
      });
      if (!current()) {await next.dispose(); return;}
      session = next;
      await session.start();
      if (current()) oneTap?.cameraStarted(valveIntent);
    } catch (error) {
      if (!current()) return;
      setState('error', error.message);
      await disposeSession();
    }
  }
  tick = (time, delta) => {renderer.info.reset(); session?.update(time, delta);};
  tock = () => {
    if (mode !== 'tracked' || document.hidden || !session?.effects.object3D.visible) return;
    const now = performance.now(), {calls, triangles} = renderer.info.render;
    peakDraws = Math.max(peakDraws, calls);
    lastFrame = {calls, triangles, width:renderer.domElement.width, height:renderer.domElement.height};
    field.frame(now);
    if (now - lastSample >= 500) {
      lastSample = now;
      document.querySelector('#garage-performance').textContent = calls + ' draw calls · peak ' + peakDraws;
      field.sampleMemory();
    }
  };
  function snapshot() {
    return {build:__webpack_require__.h(), wall:'garage-left', mode, session:session?.diagnostics(),
      peakDraws, lastFrame, timings:field.snapshot(), observations:observations.slice()};
  }
  async function pause() {
    setState('paused', 'Ready to start again.');
    await disposeSession();
  }
  start.addEventListener('click', event => {void begin(event);});
  stop.addEventListener('click', () => {void pause();});
  download.addEventListener('click', () => {
    const renderState = session ? collectGarageRenderState({AFRAME:A, scene, model:session.effects.model, candidateId:'garage-wide'}) : null;
    const url = URL.createObjectURL(new Blob([JSON.stringify({...snapshot(), renderState}, null, 2)], {type:'application/json'}));
    const link = document.createElement('a'); link.href = url; link.download = 'garage-left-private-measurements.json';
    link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.addEventListener('visibilitychange', () => {if (document.hidden && controller) void pause();});
  addEventListener('pagehide', () => {void disposeSession(); oneTap?.destroy();});
  window.__garageLeftPrivate = {snapshot};
  setState('idle', 'Private test. Use the Garage Left artwork.');
}

document.addEventListener('DOMContentLoaded', () => {
  boot().catch(error => {document.querySelector('#garage-status').textContent = error.message;});
}, {once:true});

/******/ })()
;