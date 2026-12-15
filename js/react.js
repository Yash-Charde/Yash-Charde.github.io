/* React is vendored in js/vendor (no CDN, no build step). `html` is the
   JSX-like tagged template used by every component:
   html`<div className="x">${value}</div>` */
export const React = window.React;
export const ReactDOM = window.ReactDOM;
export const html = window.htm.bind(React.createElement);
export const { useState, useEffect, useRef, useReducer, useCallback, useMemo, useLayoutEffect } = React;
