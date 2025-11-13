/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
self["webpackHotUpdate_N_E"]("pages/index",{

/***/ "./components/MovieRow.tsx":
/*!*********************************!*\
  !*** ./components/MovieRow.tsx ***!
  \*********************************/
/***/ (function(module, __unused_webpack_exports, __webpack_require__) {



;
    // Wrapped in an IIFE to avoid polluting the global scope
    ;
    (function () {
        var _a, _b;
        // Legacy CSS implementations will `eval` browser code in a Node.js context
        // to extract CSS. For backwards compatibility, we need to check we're in a
        // browser context before continuing.
        if (typeof self !== 'undefined' &&
            // AMP / No-JS mode does not inject these helpers:
            '$RefreshHelpers$' in self) {
            // @ts-ignore __webpack_module__ is global
            var currentExports = module.exports;
            // @ts-ignore __webpack_module__ is global
            var prevSignature = (_b = (_a = module.hot.data) === null || _a === void 0 ? void 0 : _a.prevSignature) !== null && _b !== void 0 ? _b : null;
            // This cannot happen in MainTemplate because the exports mismatch between
            // templating and execution.
            self.$RefreshHelpers$.registerExportsForReactRefresh(currentExports, module.id);
            // A module can be accepted automatically based on its exports, e.g. when
            // it is a Refresh Boundary.
            if (self.$RefreshHelpers$.isReactRefreshBoundary(currentExports)) {
                // Save the previous exports signature on update so we can compare the boundary
                // signatures. We avoid saving exports themselves since it causes memory leaks (https://github.com/vercel/next.js/pull/53797)
                module.hot.dispose(function (data) {
                    data.prevSignature =
                        self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports);
                });
                // Unconditionally accept an update to this module, we'll check if it's
                // still a Refresh Boundary later.
                // @ts-ignore importMeta is replaced in the loader
                module.hot.accept();
                // This field is set when the previous version of this module was a
                // Refresh Boundary, letting us know we need to check for invalidation or
                // enqueue an update.
                if (prevSignature !== null) {
                    // A boundary can become ineligible if its exports are incompatible
                    // with the previous exports.
                    //
                    // For example, if you add/remove/change exports, we'll want to
                    // re-execute the importing modules, and force those components to
                    // re-render. Similarly, if you convert a class component to a
                    // function, we want to invalidate the boundary.
                    if (self.$RefreshHelpers$.shouldInvalidateReactRefreshBoundary(prevSignature, self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports))) {
                        module.hot.invalidate();
                    }
                    else {
                        self.$RefreshHelpers$.scheduleUpdate();
                    }
                }
            }
            else {
                // Since we just executed the code for the module, it's possible that the
                // new exports made it ineligible for being a boundary.
                // We only care about the case when we were _previously_ a boundary,
                // because we already accepted this update (accidental side effect).
                var isNoLongerABoundary = prevSignature !== null;
                if (isNoLongerABoundary) {
                    module.hot.invalidate();
                }
            }
        }
    })();


/***/ }),

/***/ "./pages/index.tsx":
/*!*************************!*\
  !*** ./pages/index.tsx ***!
  \*************************/
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval(__webpack_require__.ts("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": function() { return /* binding */ HomePage; }\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"./node_modules/react/jsx-dev-runtime.js\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"./node_modules/react/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _utils_tmdb__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/tmdb */ \"./utils/tmdb.ts\");\n/* harmony import */ var _components_MovieRow__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/MovieRow */ \"./components/MovieRow.tsx\");\n/* harmony import */ var _components_MovieRow__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_components_MovieRow__WEBPACK_IMPORTED_MODULE_3__);\n\nvar _s = $RefreshSig$();\n\n\n\nfunction HomePage() {\n    _s();\n    const [popular, setPopular] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);\n    const [topRated, setTopRated] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);\n    const [upcoming, setUpcoming] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);\n    const [nowPlaying, setNowPlaying] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)([]);\n    const [loading, setLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true);\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        async function load() {\n            try {\n                const [p, t, u, n] = await Promise.all([\n                    (0,_utils_tmdb__WEBPACK_IMPORTED_MODULE_2__.fetchPopular)(),\n                    (0,_utils_tmdb__WEBPACK_IMPORTED_MODULE_2__.fetchTopRated)(),\n                    (0,_utils_tmdb__WEBPACK_IMPORTED_MODULE_2__.fetchUpcoming)(),\n                    (0,_utils_tmdb__WEBPACK_IMPORTED_MODULE_2__.fetchNowPlaying)()\n                ]);\n                setPopular(p.results || []);\n                setTopRated(t.results || []);\n                setUpcoming(u.results || []);\n                setNowPlaying(n.results || []);\n            } finally{\n                setLoading(false);\n            }\n        }\n        load();\n    }, []);\n    if (loading) return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"div\", {\n        className: \"p-10\",\n        children: \"Loading...\"\n    }, void 0, false, {\n        fileName: \"D:\\\\movie-studio\\\\pages\\\\index.tsx\",\n        lineNumber: 39,\n        columnNumber: 23\n    }, this);\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"div\", {\n        className: \"px-6 py-8\",\n        children: [\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)((_components_MovieRow__WEBPACK_IMPORTED_MODULE_3___default()), {\n                title: \"Trending\",\n                movies: popular\n            }, void 0, false, {\n                fileName: \"D:\\\\movie-studio\\\\pages\\\\index.tsx\",\n                lineNumber: 47,\n                columnNumber: 7\n            }, this),\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)((_components_MovieRow__WEBPACK_IMPORTED_MODULE_3___default()), {\n                title: \"Top Rated\",\n                movies: topRated\n            }, void 0, false, {\n                fileName: \"D:\\\\movie-studio\\\\pages\\\\index.tsx\",\n                lineNumber: 48,\n                columnNumber: 7\n            }, this),\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)((_components_MovieRow__WEBPACK_IMPORTED_MODULE_3___default()), {\n                title: \"Upcoming\",\n                movies: upcoming\n            }, void 0, false, {\n                fileName: \"D:\\\\movie-studio\\\\pages\\\\index.tsx\",\n                lineNumber: 49,\n                columnNumber: 7\n            }, this),\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)((_components_MovieRow__WEBPACK_IMPORTED_MODULE_3___default()), {\n                title: \"Now Playing\",\n                movies: nowPlaying\n            }, void 0, false, {\n                fileName: \"D:\\\\movie-studio\\\\pages\\\\index.tsx\",\n                lineNumber: 50,\n                columnNumber: 7\n            }, this)\n        ]\n    }, void 0, true, {\n        fileName: \"D:\\\\movie-studio\\\\pages\\\\index.tsx\",\n        lineNumber: 42,\n        columnNumber: 5\n    }, this);\n}\n_s(HomePage, \"OXZhO5cb/r8DCwJtAeZgL+38Yx4=\");\n_c = HomePage;\nvar _c;\n$RefreshReg$(_c, \"HomePage\");\n\n\n;\n    // Wrapped in an IIFE to avoid polluting the global scope\n    ;\n    (function () {\n        var _a, _b;\n        // Legacy CSS implementations will `eval` browser code in a Node.js context\n        // to extract CSS. For backwards compatibility, we need to check we're in a\n        // browser context before continuing.\n        if (typeof self !== 'undefined' &&\n            // AMP / No-JS mode does not inject these helpers:\n            '$RefreshHelpers$' in self) {\n            // @ts-ignore __webpack_module__ is global\n            var currentExports = module.exports;\n            // @ts-ignore __webpack_module__ is global\n            var prevSignature = (_b = (_a = module.hot.data) === null || _a === void 0 ? void 0 : _a.prevSignature) !== null && _b !== void 0 ? _b : null;\n            // This cannot happen in MainTemplate because the exports mismatch between\n            // templating and execution.\n            self.$RefreshHelpers$.registerExportsForReactRefresh(currentExports, module.id);\n            // A module can be accepted automatically based on its exports, e.g. when\n            // it is a Refresh Boundary.\n            if (self.$RefreshHelpers$.isReactRefreshBoundary(currentExports)) {\n                // Save the previous exports signature on update so we can compare the boundary\n                // signatures. We avoid saving exports themselves since it causes memory leaks (https://github.com/vercel/next.js/pull/53797)\n                module.hot.dispose(function (data) {\n                    data.prevSignature =\n                        self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports);\n                });\n                // Unconditionally accept an update to this module, we'll check if it's\n                // still a Refresh Boundary later.\n                // @ts-ignore importMeta is replaced in the loader\n                module.hot.accept();\n                // This field is set when the previous version of this module was a\n                // Refresh Boundary, letting us know we need to check for invalidation or\n                // enqueue an update.\n                if (prevSignature !== null) {\n                    // A boundary can become ineligible if its exports are incompatible\n                    // with the previous exports.\n                    //\n                    // For example, if you add/remove/change exports, we'll want to\n                    // re-execute the importing modules, and force those components to\n                    // re-render. Similarly, if you convert a class component to a\n                    // function, we want to invalidate the boundary.\n                    if (self.$RefreshHelpers$.shouldInvalidateReactRefreshBoundary(prevSignature, self.$RefreshHelpers$.getRefreshBoundarySignature(currentExports))) {\n                        module.hot.invalidate();\n                    }\n                    else {\n                        self.$RefreshHelpers$.scheduleUpdate();\n                    }\n                }\n            }\n            else {\n                // Since we just executed the code for the module, it's possible that the\n                // new exports made it ineligible for being a boundary.\n                // We only care about the case when we were _previously_ a boundary,\n                // because we already accepted this update (accidental side effect).\n                var isNoLongerABoundary = prevSignature !== null;\n                if (isNoLongerABoundary) {\n                    module.hot.invalidate();\n                }\n            }\n        }\n    })();\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9pbmRleC50c3giLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7OztBQUE0QztBQU1yQjtBQUN1QjtBQUUvQixTQUFTTzs7SUFDdEIsTUFBTSxDQUFDQyxTQUFTQyxXQUFXLEdBQUdSLCtDQUFRQSxDQUFRLEVBQUU7SUFDaEQsTUFBTSxDQUFDUyxVQUFVQyxZQUFZLEdBQUdWLCtDQUFRQSxDQUFRLEVBQUU7SUFDbEQsTUFBTSxDQUFDVyxVQUFVQyxZQUFZLEdBQUdaLCtDQUFRQSxDQUFRLEVBQUU7SUFDbEQsTUFBTSxDQUFDYSxZQUFZQyxjQUFjLEdBQUdkLCtDQUFRQSxDQUFRLEVBQUU7SUFDdEQsTUFBTSxDQUFDZSxTQUFTQyxXQUFXLEdBQUdoQiwrQ0FBUUEsQ0FBQztJQUV2Q0QsZ0RBQVNBLENBQUM7UUFDUixlQUFla0I7WUFDYixJQUFJO2dCQUNGLE1BQU0sQ0FBQ0MsR0FBR0MsR0FBR0MsR0FBR0MsRUFBRSxHQUFHLE1BQU1DLFFBQVFDLEdBQUcsQ0FBQztvQkFDckN0Qix5REFBWUE7b0JBQ1pDLDBEQUFhQTtvQkFDYkMsMERBQWFBO29CQUNiQyw0REFBZUE7aUJBQ2hCO2dCQUVESSxXQUFXVSxFQUFFTSxPQUFPLElBQUksRUFBRTtnQkFDMUJkLFlBQVlTLEVBQUVLLE9BQU8sSUFBSSxFQUFFO2dCQUMzQlosWUFBWVEsRUFBRUksT0FBTyxJQUFJLEVBQUU7Z0JBQzNCVixjQUFjTyxFQUFFRyxPQUFPLElBQUksRUFBRTtZQUMvQixTQUFVO2dCQUNSUixXQUFXO1lBQ2I7UUFDRjtRQUVBQztJQUNGLEdBQUcsRUFBRTtJQUVMLElBQUlGLFNBQVMscUJBQU8sOERBQUNVO1FBQUlDLFdBQVU7a0JBQU87Ozs7OztJQUUxQyxxQkFDRSw4REFBQ0Q7UUFBSUMsV0FBVTs7MEJBS2IsOERBQUNyQiw2REFBUUE7Z0JBQUNzQixPQUFNO2dCQUFXQyxRQUFRckI7Ozs7OzswQkFDbkMsOERBQUNGLDZEQUFRQTtnQkFBQ3NCLE9BQU07Z0JBQVlDLFFBQVFuQjs7Ozs7OzBCQUNwQyw4REFBQ0osNkRBQVFBO2dCQUFDc0IsT0FBTTtnQkFBV0MsUUFBUWpCOzs7Ozs7MEJBQ25DLDhEQUFDTiw2REFBUUE7Z0JBQUNzQixPQUFNO2dCQUFjQyxRQUFRZjs7Ozs7Ozs7Ozs7O0FBRzVDO0dBM0N3QlA7S0FBQUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9fTl9FLy4vcGFnZXMvaW5kZXgudHN4PzA3ZmYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgdXNlRWZmZWN0LCB1c2VTdGF0ZSB9IGZyb20gXCJyZWFjdFwiO1xuaW1wb3J0IHtcbiAgZmV0Y2hQb3B1bGFyLFxuICBmZXRjaFRvcFJhdGVkLFxuICBmZXRjaFVwY29taW5nLFxuICBmZXRjaE5vd1BsYXlpbmcsXG59IGZyb20gXCIuLi91dGlscy90bWRiXCI7XG5pbXBvcnQgTW92aWVSb3cgZnJvbSBcIi4uL2NvbXBvbmVudHMvTW92aWVSb3dcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gSG9tZVBhZ2UoKSB7XG4gIGNvbnN0IFtwb3B1bGFyLCBzZXRQb3B1bGFyXSA9IHVzZVN0YXRlPGFueVtdPihbXSk7XG4gIGNvbnN0IFt0b3BSYXRlZCwgc2V0VG9wUmF0ZWRdID0gdXNlU3RhdGU8YW55W10+KFtdKTtcbiAgY29uc3QgW3VwY29taW5nLCBzZXRVcGNvbWluZ10gPSB1c2VTdGF0ZTxhbnlbXT4oW10pO1xuICBjb25zdCBbbm93UGxheWluZywgc2V0Tm93UGxheWluZ10gPSB1c2VTdGF0ZTxhbnlbXT4oW10pO1xuICBjb25zdCBbbG9hZGluZywgc2V0TG9hZGluZ10gPSB1c2VTdGF0ZSh0cnVlKTtcblxuICB1c2VFZmZlY3QoKCkgPT4ge1xuICAgIGFzeW5jIGZ1bmN0aW9uIGxvYWQoKSB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBbcCwgdCwgdSwgbl0gPSBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICAgICAgZmV0Y2hQb3B1bGFyKCksXG4gICAgICAgICAgZmV0Y2hUb3BSYXRlZCgpLFxuICAgICAgICAgIGZldGNoVXBjb21pbmcoKSxcbiAgICAgICAgICBmZXRjaE5vd1BsYXlpbmcoKSxcbiAgICAgICAgXSk7XG5cbiAgICAgICAgc2V0UG9wdWxhcihwLnJlc3VsdHMgfHwgW10pO1xuICAgICAgICBzZXRUb3BSYXRlZCh0LnJlc3VsdHMgfHwgW10pO1xuICAgICAgICBzZXRVcGNvbWluZyh1LnJlc3VsdHMgfHwgW10pO1xuICAgICAgICBzZXROb3dQbGF5aW5nKG4ucmVzdWx0cyB8fCBbXSk7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBsb2FkKCk7XG4gIH0sIFtdKTtcblxuICBpZiAobG9hZGluZykgcmV0dXJuIDxkaXYgY2xhc3NOYW1lPVwicC0xMFwiPkxvYWRpbmcuLi48L2Rpdj47XG5cbiAgcmV0dXJuIChcbiAgICA8ZGl2IGNsYXNzTmFtZT1cInB4LTYgcHktOFwiPlxuXG4gICAgICB7LyogSEVSTyBTRUNUSU9OIChrZWVwIHlvdXJzKSAqL31cblxuICAgICAgey8qIE1vdmllIFNlY3Rpb25zICovfVxuICAgICAgPE1vdmllUm93IHRpdGxlPVwiVHJlbmRpbmdcIiBtb3ZpZXM9e3BvcHVsYXJ9IC8+XG4gICAgICA8TW92aWVSb3cgdGl0bGU9XCJUb3AgUmF0ZWRcIiBtb3ZpZXM9e3RvcFJhdGVkfSAvPlxuICAgICAgPE1vdmllUm93IHRpdGxlPVwiVXBjb21pbmdcIiBtb3ZpZXM9e3VwY29taW5nfSAvPlxuICAgICAgPE1vdmllUm93IHRpdGxlPVwiTm93IFBsYXlpbmdcIiBtb3ZpZXM9e25vd1BsYXlpbmd9IC8+XG4gICAgPC9kaXY+XG4gICk7XG59XG4iXSwibmFtZXMiOlsidXNlRWZmZWN0IiwidXNlU3RhdGUiLCJmZXRjaFBvcHVsYXIiLCJmZXRjaFRvcFJhdGVkIiwiZmV0Y2hVcGNvbWluZyIsImZldGNoTm93UGxheWluZyIsIk1vdmllUm93IiwiSG9tZVBhZ2UiLCJwb3B1bGFyIiwic2V0UG9wdWxhciIsInRvcFJhdGVkIiwic2V0VG9wUmF0ZWQiLCJ1cGNvbWluZyIsInNldFVwY29taW5nIiwibm93UGxheWluZyIsInNldE5vd1BsYXlpbmciLCJsb2FkaW5nIiwic2V0TG9hZGluZyIsImxvYWQiLCJwIiwidCIsInUiLCJuIiwiUHJvbWlzZSIsImFsbCIsInJlc3VsdHMiLCJkaXYiLCJjbGFzc05hbWUiLCJ0aXRsZSIsIm1vdmllcyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./pages/index.tsx\n"));

/***/ })

});