import {
  SubCard_default
} from "/build/_shared/chunk-7TDVNIWZ.js";
import {
  require_TableChartOutlined
} from "/build/_shared/chunk-G24AGGPF.js";
import {
  drawerWidth,
  gridSpacing
} from "/build/_shared/chunk-3NIJIK5B.js";
import {
  AnimateButton_default,
  Logo_default
} from "/build/_shared/chunk-G5IXLA6K.js";
import {
  Link,
  Links,
  LiveReload,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useCatch,
  useLocation,
  useNavigate
} from "/build/_shared/chunk-PMNVYCUQ.js";
import {
  Provider_default,
  useDispatch,
  useSelector
} from "/build/_shared/chunk-M6XQ3NFR.js";
import "/build/_shared/chunk-SALAQIKH.js";
import {
  require_createSvgIcon,
  require_interopRequireDefault
} from "/build/_shared/chunk-VKOHRCUQ.js";
import {
  AppBar_default,
  Avatar_default,
  Box_default,
  Breadcrumbs_default,
  ButtonBase_default,
  Button_default,
  CardActions_default,
  CardContent_default,
  CardMedia_default,
  Card_default,
  Chip_default,
  ClickAwayListener_default,
  Collapse_default,
  CssBaseline_default,
  Divider_default,
  Drawer_default,
  Fab_default,
  Fade_default,
  FormControlLabel_default,
  FormControl_default,
  Grid_default,
  Grow_default,
  IconButton_default,
  InputAdornment_default,
  LinearProgress_default,
  ListItemAvatar_default,
  ListItemButton_default,
  ListItemIcon_default,
  ListItemSecondaryAction_default,
  ListItemText_default,
  ListItem_default,
  List_default,
  MainCard_default,
  OutlinedInput_default,
  Paper_default,
  Popper_default,
  RadioGroup_default,
  Radio_default,
  Slide_default,
  Slider_default,
  Stack_default,
  StyledEngineProvider,
  Switch_default,
  TextField_default,
  ThemeProvider_default,
  Toolbar_default,
  Tooltip_default,
  Typography_default,
  Zoom_default,
  createTheme_default,
  init_esm,
  linearProgressClasses_default,
  require_jsx_runtime,
  require_prop_types,
  shouldForwardProp,
  styled_default,
  useMediaQuery,
  useTheme
} from "/build/_shared/chunk-6MOZZVYU.js";
import {
  __commonJS,
  __esm,
  __export,
  __toCommonJS,
  __toESM,
  require_jsx_dev_runtime,
  require_react
} from "/build/_shared/chunk-TFAVYZDK.js";

// node_modules/@mui/icons-material/AccountTreeTwoTone.js
var require_AccountTreeTwoTone = __commonJS({
  "node_modules/@mui/icons-material/AccountTreeTwoTone.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _createSvgIcon = _interopRequireDefault(require_createSvgIcon());
    var _jsxRuntime = require_jsx_runtime();
    var _default = (0, _createSvgIcon.default)([/* @__PURE__ */ (0, _jsxRuntime.jsx)("path", {
      d: "M22 11V3h-7v3H9V3H2v8h7V8h2v10h4v3h7v-8h-7v3h-2V8h2v3h7zM7 9H4V5h3v4zm10 6h3v4h-3v-4zm0-10h3v4h-3V5z"
    }, "0"), /* @__PURE__ */ (0, _jsxRuntime.jsx)("path", {
      d: "M7 5v4H4V5h3m13 0v4h-3V5h3m0 10v4h-3v-4h3",
      opacity: ".3"
    }, "1")], "AccountTreeTwoTone");
    exports.default = _default;
  }
});

// node_modules/@mui/icons-material/Home.js
var require_Home = __commonJS({
  "node_modules/@mui/icons-material/Home.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _createSvgIcon = _interopRequireDefault(require_createSvgIcon());
    var _jsxRuntime = require_jsx_runtime();
    var _default = (0, _createSvgIcon.default)(/* @__PURE__ */ (0, _jsxRuntime.jsx)("path", {
      d: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"
    }), "Home");
    exports.default = _default;
  }
});

// node_modules/@mui/icons-material/HomeTwoTone.js
var require_HomeTwoTone = __commonJS({
  "node_modules/@mui/icons-material/HomeTwoTone.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _createSvgIcon = _interopRequireDefault(require_createSvgIcon());
    var _jsxRuntime = require_jsx_runtime();
    var _default = (0, _createSvgIcon.default)([/* @__PURE__ */ (0, _jsxRuntime.jsx)("path", {
      d: "M12 3 2 12h3v8h6v-6h2v6h6v-8h3L12 3zm5 15h-2v-6H9v6H7v-7.81l5-4.5 5 4.5V18z"
    }, "0"), /* @__PURE__ */ (0, _jsxRuntime.jsx)("path", {
      d: "M7 10.19V18h2v-6h6v6h2v-7.81l-5-4.5z",
      opacity: ".3"
    }, "1")], "HomeTwoTone");
    exports.default = _default;
  }
});

// node_modules/perfect-scrollbar/dist/perfect-scrollbar.esm.js
var perfect_scrollbar_esm_exports = {};
__export(perfect_scrollbar_esm_exports, {
  default: () => perfect_scrollbar_esm_default
});
function get(element) {
  return getComputedStyle(element);
}
function set(element, obj) {
  for (var key in obj) {
    var val = obj[key];
    if (typeof val === "number") {
      val = val + "px";
    }
    element.style[key] = val;
  }
  return element;
}
function div(className) {
  var div2 = document.createElement("div");
  div2.className = className;
  return div2;
}
function matches(element, query) {
  if (!elMatches) {
    throw new Error("No element matching method supported");
  }
  return elMatches.call(element, query);
}
function remove(element) {
  if (element.remove) {
    element.remove();
  } else {
    if (element.parentNode) {
      element.parentNode.removeChild(element);
    }
  }
}
function queryChildren(element, selector) {
  return Array.prototype.filter.call(
    element.children,
    function(child) {
      return matches(child, selector);
    }
  );
}
function addScrollingClass(i, x) {
  var classList = i.element.classList;
  var className = cls.state.scrolling(x);
  if (classList.contains(className)) {
    clearTimeout(scrollingClassTimeout[x]);
  } else {
    classList.add(className);
  }
}
function removeScrollingClass(i, x) {
  scrollingClassTimeout[x] = setTimeout(
    function() {
      return i.isAlive && i.element.classList.remove(cls.state.scrolling(x));
    },
    i.settings.scrollingThreshold
  );
}
function setScrollingClassInstantly(i, x) {
  addScrollingClass(i, x);
  removeScrollingClass(i, x);
}
function createEvent(name) {
  if (typeof window.CustomEvent === "function") {
    return new CustomEvent(name);
  } else {
    var evt = document.createEvent("CustomEvent");
    evt.initCustomEvent(name, false, false, void 0);
    return evt;
  }
}
function processScrollDiff(i, axis, diff, useScrollingClass, forceFireReachEvent) {
  if (useScrollingClass === void 0)
    useScrollingClass = true;
  if (forceFireReachEvent === void 0)
    forceFireReachEvent = false;
  var fields;
  if (axis === "top") {
    fields = [
      "contentHeight",
      "containerHeight",
      "scrollTop",
      "y",
      "up",
      "down"
    ];
  } else if (axis === "left") {
    fields = [
      "contentWidth",
      "containerWidth",
      "scrollLeft",
      "x",
      "left",
      "right"
    ];
  } else {
    throw new Error("A proper axis should be provided");
  }
  processScrollDiff$1(i, diff, fields, useScrollingClass, forceFireReachEvent);
}
function processScrollDiff$1(i, diff, ref, useScrollingClass, forceFireReachEvent) {
  var contentHeight = ref[0];
  var containerHeight = ref[1];
  var scrollTop = ref[2];
  var y = ref[3];
  var up = ref[4];
  var down = ref[5];
  if (useScrollingClass === void 0)
    useScrollingClass = true;
  if (forceFireReachEvent === void 0)
    forceFireReachEvent = false;
  var element = i.element;
  i.reach[y] = null;
  if (element[scrollTop] < 1) {
    i.reach[y] = "start";
  }
  if (element[scrollTop] > i[contentHeight] - i[containerHeight] - 1) {
    i.reach[y] = "end";
  }
  if (diff) {
    element.dispatchEvent(createEvent("ps-scroll-" + y));
    if (diff < 0) {
      element.dispatchEvent(createEvent("ps-scroll-" + up));
    } else if (diff > 0) {
      element.dispatchEvent(createEvent("ps-scroll-" + down));
    }
    if (useScrollingClass) {
      setScrollingClassInstantly(i, y);
    }
  }
  if (i.reach[y] && (diff || forceFireReachEvent)) {
    element.dispatchEvent(createEvent("ps-" + y + "-reach-" + i.reach[y]));
  }
}
function toInt(x) {
  return parseInt(x, 10) || 0;
}
function isEditable(el) {
  return matches(el, "input,[contenteditable]") || matches(el, "select,[contenteditable]") || matches(el, "textarea,[contenteditable]") || matches(el, "button,[contenteditable]");
}
function outerWidth(element) {
  var styles = get(element);
  return toInt(styles.width) + toInt(styles.paddingLeft) + toInt(styles.paddingRight) + toInt(styles.borderLeftWidth) + toInt(styles.borderRightWidth);
}
function updateGeometry(i) {
  var element = i.element;
  var roundedScrollTop = Math.floor(element.scrollTop);
  var rect = element.getBoundingClientRect();
  i.containerWidth = Math.round(rect.width);
  i.containerHeight = Math.round(rect.height);
  i.contentWidth = element.scrollWidth;
  i.contentHeight = element.scrollHeight;
  if (!element.contains(i.scrollbarXRail)) {
    queryChildren(element, cls.element.rail("x")).forEach(
      function(el) {
        return remove(el);
      }
    );
    element.appendChild(i.scrollbarXRail);
  }
  if (!element.contains(i.scrollbarYRail)) {
    queryChildren(element, cls.element.rail("y")).forEach(
      function(el) {
        return remove(el);
      }
    );
    element.appendChild(i.scrollbarYRail);
  }
  if (!i.settings.suppressScrollX && i.containerWidth + i.settings.scrollXMarginOffset < i.contentWidth) {
    i.scrollbarXActive = true;
    i.railXWidth = i.containerWidth - i.railXMarginWidth;
    i.railXRatio = i.containerWidth / i.railXWidth;
    i.scrollbarXWidth = getThumbSize(
      i,
      toInt(i.railXWidth * i.containerWidth / i.contentWidth)
    );
    i.scrollbarXLeft = toInt(
      (i.negativeScrollAdjustment + element.scrollLeft) * (i.railXWidth - i.scrollbarXWidth) / (i.contentWidth - i.containerWidth)
    );
  } else {
    i.scrollbarXActive = false;
  }
  if (!i.settings.suppressScrollY && i.containerHeight + i.settings.scrollYMarginOffset < i.contentHeight) {
    i.scrollbarYActive = true;
    i.railYHeight = i.containerHeight - i.railYMarginHeight;
    i.railYRatio = i.containerHeight / i.railYHeight;
    i.scrollbarYHeight = getThumbSize(
      i,
      toInt(i.railYHeight * i.containerHeight / i.contentHeight)
    );
    i.scrollbarYTop = toInt(
      roundedScrollTop * (i.railYHeight - i.scrollbarYHeight) / (i.contentHeight - i.containerHeight)
    );
  } else {
    i.scrollbarYActive = false;
  }
  if (i.scrollbarXLeft >= i.railXWidth - i.scrollbarXWidth) {
    i.scrollbarXLeft = i.railXWidth - i.scrollbarXWidth;
  }
  if (i.scrollbarYTop >= i.railYHeight - i.scrollbarYHeight) {
    i.scrollbarYTop = i.railYHeight - i.scrollbarYHeight;
  }
  updateCss(element, i);
  if (i.scrollbarXActive) {
    element.classList.add(cls.state.active("x"));
  } else {
    element.classList.remove(cls.state.active("x"));
    i.scrollbarXWidth = 0;
    i.scrollbarXLeft = 0;
    element.scrollLeft = i.isRtl === true ? i.contentWidth : 0;
  }
  if (i.scrollbarYActive) {
    element.classList.add(cls.state.active("y"));
  } else {
    element.classList.remove(cls.state.active("y"));
    i.scrollbarYHeight = 0;
    i.scrollbarYTop = 0;
    element.scrollTop = 0;
  }
}
function getThumbSize(i, thumbSize) {
  if (i.settings.minScrollbarLength) {
    thumbSize = Math.max(thumbSize, i.settings.minScrollbarLength);
  }
  if (i.settings.maxScrollbarLength) {
    thumbSize = Math.min(thumbSize, i.settings.maxScrollbarLength);
  }
  return thumbSize;
}
function updateCss(element, i) {
  var xRailOffset = { width: i.railXWidth };
  var roundedScrollTop = Math.floor(element.scrollTop);
  if (i.isRtl) {
    xRailOffset.left = i.negativeScrollAdjustment + element.scrollLeft + i.containerWidth - i.contentWidth;
  } else {
    xRailOffset.left = element.scrollLeft;
  }
  if (i.isScrollbarXUsingBottom) {
    xRailOffset.bottom = i.scrollbarXBottom - roundedScrollTop;
  } else {
    xRailOffset.top = i.scrollbarXTop + roundedScrollTop;
  }
  set(i.scrollbarXRail, xRailOffset);
  var yRailOffset = { top: roundedScrollTop, height: i.railYHeight };
  if (i.isScrollbarYUsingRight) {
    if (i.isRtl) {
      yRailOffset.right = i.contentWidth - (i.negativeScrollAdjustment + element.scrollLeft) - i.scrollbarYRight - i.scrollbarYOuterWidth - 9;
    } else {
      yRailOffset.right = i.scrollbarYRight - element.scrollLeft;
    }
  } else {
    if (i.isRtl) {
      yRailOffset.left = i.negativeScrollAdjustment + element.scrollLeft + i.containerWidth * 2 - i.contentWidth - i.scrollbarYLeft - i.scrollbarYOuterWidth;
    } else {
      yRailOffset.left = i.scrollbarYLeft + element.scrollLeft;
    }
  }
  set(i.scrollbarYRail, yRailOffset);
  set(i.scrollbarX, {
    left: i.scrollbarXLeft,
    width: i.scrollbarXWidth - i.railBorderXWidth
  });
  set(i.scrollbarY, {
    top: i.scrollbarYTop,
    height: i.scrollbarYHeight - i.railBorderYWidth
  });
}
function clickRail(i) {
  var element = i.element;
  i.event.bind(i.scrollbarY, "mousedown", function(e) {
    return e.stopPropagation();
  });
  i.event.bind(i.scrollbarYRail, "mousedown", function(e) {
    var positionTop = e.pageY - window.pageYOffset - i.scrollbarYRail.getBoundingClientRect().top;
    var direction = positionTop > i.scrollbarYTop ? 1 : -1;
    i.element.scrollTop += direction * i.containerHeight;
    updateGeometry(i);
    e.stopPropagation();
  });
  i.event.bind(i.scrollbarX, "mousedown", function(e) {
    return e.stopPropagation();
  });
  i.event.bind(i.scrollbarXRail, "mousedown", function(e) {
    var positionLeft = e.pageX - window.pageXOffset - i.scrollbarXRail.getBoundingClientRect().left;
    var direction = positionLeft > i.scrollbarXLeft ? 1 : -1;
    i.element.scrollLeft += direction * i.containerWidth;
    updateGeometry(i);
    e.stopPropagation();
  });
}
function dragThumb(i) {
  bindMouseScrollHandler(i, [
    "containerWidth",
    "contentWidth",
    "pageX",
    "railXWidth",
    "scrollbarX",
    "scrollbarXWidth",
    "scrollLeft",
    "x",
    "scrollbarXRail"
  ]);
  bindMouseScrollHandler(i, [
    "containerHeight",
    "contentHeight",
    "pageY",
    "railYHeight",
    "scrollbarY",
    "scrollbarYHeight",
    "scrollTop",
    "y",
    "scrollbarYRail"
  ]);
}
function bindMouseScrollHandler(i, ref) {
  var containerHeight = ref[0];
  var contentHeight = ref[1];
  var pageY = ref[2];
  var railYHeight = ref[3];
  var scrollbarY = ref[4];
  var scrollbarYHeight = ref[5];
  var scrollTop = ref[6];
  var y = ref[7];
  var scrollbarYRail = ref[8];
  var element = i.element;
  var startingScrollTop = null;
  var startingMousePageY = null;
  var scrollBy = null;
  function mouseMoveHandler(e) {
    if (e.touches && e.touches[0]) {
      e[pageY] = e.touches[0].pageY;
    }
    element[scrollTop] = startingScrollTop + scrollBy * (e[pageY] - startingMousePageY);
    addScrollingClass(i, y);
    updateGeometry(i);
    e.stopPropagation();
    if (e.type.startsWith("touch") && e.changedTouches.length > 1) {
      e.preventDefault();
    }
  }
  function mouseUpHandler() {
    removeScrollingClass(i, y);
    i[scrollbarYRail].classList.remove(cls.state.clicking);
    i.event.unbind(i.ownerDocument, "mousemove", mouseMoveHandler);
  }
  function bindMoves(e, touchMode) {
    startingScrollTop = element[scrollTop];
    if (touchMode && e.touches) {
      e[pageY] = e.touches[0].pageY;
    }
    startingMousePageY = e[pageY];
    scrollBy = (i[contentHeight] - i[containerHeight]) / (i[railYHeight] - i[scrollbarYHeight]);
    if (!touchMode) {
      i.event.bind(i.ownerDocument, "mousemove", mouseMoveHandler);
      i.event.once(i.ownerDocument, "mouseup", mouseUpHandler);
      e.preventDefault();
    } else {
      i.event.bind(i.ownerDocument, "touchmove", mouseMoveHandler);
    }
    i[scrollbarYRail].classList.add(cls.state.clicking);
    e.stopPropagation();
  }
  i.event.bind(i[scrollbarY], "mousedown", function(e) {
    bindMoves(e);
  });
  i.event.bind(i[scrollbarY], "touchstart", function(e) {
    bindMoves(e, true);
  });
}
function keyboard(i) {
  var element = i.element;
  var elementHovered = function() {
    return matches(element, ":hover");
  };
  var scrollbarFocused = function() {
    return matches(i.scrollbarX, ":focus") || matches(i.scrollbarY, ":focus");
  };
  function shouldPreventDefault(deltaX, deltaY) {
    var scrollTop = Math.floor(element.scrollTop);
    if (deltaX === 0) {
      if (!i.scrollbarYActive) {
        return false;
      }
      if (scrollTop === 0 && deltaY > 0 || scrollTop >= i.contentHeight - i.containerHeight && deltaY < 0) {
        return !i.settings.wheelPropagation;
      }
    }
    var scrollLeft = element.scrollLeft;
    if (deltaY === 0) {
      if (!i.scrollbarXActive) {
        return false;
      }
      if (scrollLeft === 0 && deltaX < 0 || scrollLeft >= i.contentWidth - i.containerWidth && deltaX > 0) {
        return !i.settings.wheelPropagation;
      }
    }
    return true;
  }
  i.event.bind(i.ownerDocument, "keydown", function(e) {
    if (e.isDefaultPrevented && e.isDefaultPrevented() || e.defaultPrevented) {
      return;
    }
    if (!elementHovered() && !scrollbarFocused()) {
      return;
    }
    var activeElement = document.activeElement ? document.activeElement : i.ownerDocument.activeElement;
    if (activeElement) {
      if (activeElement.tagName === "IFRAME") {
        activeElement = activeElement.contentDocument.activeElement;
      } else {
        while (activeElement.shadowRoot) {
          activeElement = activeElement.shadowRoot.activeElement;
        }
      }
      if (isEditable(activeElement)) {
        return;
      }
    }
    var deltaX = 0;
    var deltaY = 0;
    switch (e.which) {
      case 37:
        if (e.metaKey) {
          deltaX = -i.contentWidth;
        } else if (e.altKey) {
          deltaX = -i.containerWidth;
        } else {
          deltaX = -30;
        }
        break;
      case 38:
        if (e.metaKey) {
          deltaY = i.contentHeight;
        } else if (e.altKey) {
          deltaY = i.containerHeight;
        } else {
          deltaY = 30;
        }
        break;
      case 39:
        if (e.metaKey) {
          deltaX = i.contentWidth;
        } else if (e.altKey) {
          deltaX = i.containerWidth;
        } else {
          deltaX = 30;
        }
        break;
      case 40:
        if (e.metaKey) {
          deltaY = -i.contentHeight;
        } else if (e.altKey) {
          deltaY = -i.containerHeight;
        } else {
          deltaY = -30;
        }
        break;
      case 32:
        if (e.shiftKey) {
          deltaY = i.containerHeight;
        } else {
          deltaY = -i.containerHeight;
        }
        break;
      case 33:
        deltaY = i.containerHeight;
        break;
      case 34:
        deltaY = -i.containerHeight;
        break;
      case 36:
        deltaY = i.contentHeight;
        break;
      case 35:
        deltaY = -i.contentHeight;
        break;
      default:
        return;
    }
    if (i.settings.suppressScrollX && deltaX !== 0) {
      return;
    }
    if (i.settings.suppressScrollY && deltaY !== 0) {
      return;
    }
    element.scrollTop -= deltaY;
    element.scrollLeft += deltaX;
    updateGeometry(i);
    if (shouldPreventDefault(deltaX, deltaY)) {
      e.preventDefault();
    }
  });
}
function wheel(i) {
  var element = i.element;
  function shouldPreventDefault(deltaX, deltaY) {
    var roundedScrollTop = Math.floor(element.scrollTop);
    var isTop = element.scrollTop === 0;
    var isBottom = roundedScrollTop + element.offsetHeight === element.scrollHeight;
    var isLeft = element.scrollLeft === 0;
    var isRight = element.scrollLeft + element.offsetWidth === element.scrollWidth;
    var hitsBound;
    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      hitsBound = isTop || isBottom;
    } else {
      hitsBound = isLeft || isRight;
    }
    return hitsBound ? !i.settings.wheelPropagation : true;
  }
  function getDeltaFromEvent(e) {
    var deltaX = e.deltaX;
    var deltaY = -1 * e.deltaY;
    if (typeof deltaX === "undefined" || typeof deltaY === "undefined") {
      deltaX = -1 * e.wheelDeltaX / 6;
      deltaY = e.wheelDeltaY / 6;
    }
    if (e.deltaMode && e.deltaMode === 1) {
      deltaX *= 10;
      deltaY *= 10;
    }
    if (deltaX !== deltaX && deltaY !== deltaY) {
      deltaX = 0;
      deltaY = e.wheelDelta;
    }
    if (e.shiftKey) {
      return [-deltaY, -deltaX];
    }
    return [deltaX, deltaY];
  }
  function shouldBeConsumedByChild(target, deltaX, deltaY) {
    if (!env.isWebKit && element.querySelector("select:focus")) {
      return true;
    }
    if (!element.contains(target)) {
      return false;
    }
    var cursor = target;
    while (cursor && cursor !== element) {
      if (cursor.classList.contains(cls.element.consuming)) {
        return true;
      }
      var style = get(cursor);
      if (deltaY && style.overflowY.match(/(scroll|auto)/)) {
        var maxScrollTop = cursor.scrollHeight - cursor.clientHeight;
        if (maxScrollTop > 0) {
          if (cursor.scrollTop > 0 && deltaY < 0 || cursor.scrollTop < maxScrollTop && deltaY > 0) {
            return true;
          }
        }
      }
      if (deltaX && style.overflowX.match(/(scroll|auto)/)) {
        var maxScrollLeft = cursor.scrollWidth - cursor.clientWidth;
        if (maxScrollLeft > 0) {
          if (cursor.scrollLeft > 0 && deltaX < 0 || cursor.scrollLeft < maxScrollLeft && deltaX > 0) {
            return true;
          }
        }
      }
      cursor = cursor.parentNode;
    }
    return false;
  }
  function mousewheelHandler(e) {
    var ref = getDeltaFromEvent(e);
    var deltaX = ref[0];
    var deltaY = ref[1];
    if (shouldBeConsumedByChild(e.target, deltaX, deltaY)) {
      return;
    }
    var shouldPrevent = false;
    if (!i.settings.useBothWheelAxes) {
      element.scrollTop -= deltaY * i.settings.wheelSpeed;
      element.scrollLeft += deltaX * i.settings.wheelSpeed;
    } else if (i.scrollbarYActive && !i.scrollbarXActive) {
      if (deltaY) {
        element.scrollTop -= deltaY * i.settings.wheelSpeed;
      } else {
        element.scrollTop += deltaX * i.settings.wheelSpeed;
      }
      shouldPrevent = true;
    } else if (i.scrollbarXActive && !i.scrollbarYActive) {
      if (deltaX) {
        element.scrollLeft += deltaX * i.settings.wheelSpeed;
      } else {
        element.scrollLeft -= deltaY * i.settings.wheelSpeed;
      }
      shouldPrevent = true;
    }
    updateGeometry(i);
    shouldPrevent = shouldPrevent || shouldPreventDefault(deltaX, deltaY);
    if (shouldPrevent && !e.ctrlKey) {
      e.stopPropagation();
      e.preventDefault();
    }
  }
  if (typeof window.onwheel !== "undefined") {
    i.event.bind(element, "wheel", mousewheelHandler);
  } else if (typeof window.onmousewheel !== "undefined") {
    i.event.bind(element, "mousewheel", mousewheelHandler);
  }
}
function touch(i) {
  if (!env.supportsTouch && !env.supportsIePointer) {
    return;
  }
  var element = i.element;
  function shouldPrevent(deltaX, deltaY) {
    var scrollTop = Math.floor(element.scrollTop);
    var scrollLeft = element.scrollLeft;
    var magnitudeX = Math.abs(deltaX);
    var magnitudeY = Math.abs(deltaY);
    if (magnitudeY > magnitudeX) {
      if (deltaY < 0 && scrollTop === i.contentHeight - i.containerHeight || deltaY > 0 && scrollTop === 0) {
        return window.scrollY === 0 && deltaY > 0 && env.isChrome;
      }
    } else if (magnitudeX > magnitudeY) {
      if (deltaX < 0 && scrollLeft === i.contentWidth - i.containerWidth || deltaX > 0 && scrollLeft === 0) {
        return true;
      }
    }
    return true;
  }
  function applyTouchMove(differenceX, differenceY) {
    element.scrollTop -= differenceY;
    element.scrollLeft -= differenceX;
    updateGeometry(i);
  }
  var startOffset = {};
  var startTime = 0;
  var speed = {};
  var easingLoop = null;
  function getTouch(e) {
    if (e.targetTouches) {
      return e.targetTouches[0];
    } else {
      return e;
    }
  }
  function shouldHandle(e) {
    if (e.pointerType && e.pointerType === "pen" && e.buttons === 0) {
      return false;
    }
    if (e.targetTouches && e.targetTouches.length === 1) {
      return true;
    }
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== e.MSPOINTER_TYPE_MOUSE) {
      return true;
    }
    return false;
  }
  function touchStart(e) {
    if (!shouldHandle(e)) {
      return;
    }
    var touch2 = getTouch(e);
    startOffset.pageX = touch2.pageX;
    startOffset.pageY = touch2.pageY;
    startTime = (/* @__PURE__ */ new Date()).getTime();
    if (easingLoop !== null) {
      clearInterval(easingLoop);
    }
  }
  function shouldBeConsumedByChild(target, deltaX, deltaY) {
    if (!element.contains(target)) {
      return false;
    }
    var cursor = target;
    while (cursor && cursor !== element) {
      if (cursor.classList.contains(cls.element.consuming)) {
        return true;
      }
      var style = get(cursor);
      if (deltaY && style.overflowY.match(/(scroll|auto)/)) {
        var maxScrollTop = cursor.scrollHeight - cursor.clientHeight;
        if (maxScrollTop > 0) {
          if (cursor.scrollTop > 0 && deltaY < 0 || cursor.scrollTop < maxScrollTop && deltaY > 0) {
            return true;
          }
        }
      }
      if (deltaX && style.overflowX.match(/(scroll|auto)/)) {
        var maxScrollLeft = cursor.scrollWidth - cursor.clientWidth;
        if (maxScrollLeft > 0) {
          if (cursor.scrollLeft > 0 && deltaX < 0 || cursor.scrollLeft < maxScrollLeft && deltaX > 0) {
            return true;
          }
        }
      }
      cursor = cursor.parentNode;
    }
    return false;
  }
  function touchMove(e) {
    if (shouldHandle(e)) {
      var touch2 = getTouch(e);
      var currentOffset = { pageX: touch2.pageX, pageY: touch2.pageY };
      var differenceX = currentOffset.pageX - startOffset.pageX;
      var differenceY = currentOffset.pageY - startOffset.pageY;
      if (shouldBeConsumedByChild(e.target, differenceX, differenceY)) {
        return;
      }
      applyTouchMove(differenceX, differenceY);
      startOffset = currentOffset;
      var currentTime = (/* @__PURE__ */ new Date()).getTime();
      var timeGap = currentTime - startTime;
      if (timeGap > 0) {
        speed.x = differenceX / timeGap;
        speed.y = differenceY / timeGap;
        startTime = currentTime;
      }
      if (shouldPrevent(differenceX, differenceY)) {
        e.preventDefault();
      }
    }
  }
  function touchEnd() {
    if (i.settings.swipeEasing) {
      clearInterval(easingLoop);
      easingLoop = setInterval(function() {
        if (i.isInitialized) {
          clearInterval(easingLoop);
          return;
        }
        if (!speed.x && !speed.y) {
          clearInterval(easingLoop);
          return;
        }
        if (Math.abs(speed.x) < 0.01 && Math.abs(speed.y) < 0.01) {
          clearInterval(easingLoop);
          return;
        }
        if (!i.element) {
          clearInterval(easingLoop);
          return;
        }
        applyTouchMove(speed.x * 30, speed.y * 30);
        speed.x *= 0.8;
        speed.y *= 0.8;
      }, 10);
    }
  }
  if (env.supportsTouch) {
    i.event.bind(element, "touchstart", touchStart);
    i.event.bind(element, "touchmove", touchMove);
    i.event.bind(element, "touchend", touchEnd);
  } else if (env.supportsIePointer) {
    if (window.PointerEvent) {
      i.event.bind(element, "pointerdown", touchStart);
      i.event.bind(element, "pointermove", touchMove);
      i.event.bind(element, "pointerup", touchEnd);
    } else if (window.MSPointerEvent) {
      i.event.bind(element, "MSPointerDown", touchStart);
      i.event.bind(element, "MSPointerMove", touchMove);
      i.event.bind(element, "MSPointerUp", touchEnd);
    }
  }
}
var elMatches, cls, scrollingClassTimeout, EventElement, prototypeAccessors, EventManager, env, defaultSettings, handlers, PerfectScrollbar, perfect_scrollbar_esm_default;
var init_perfect_scrollbar_esm = __esm({
  "node_modules/perfect-scrollbar/dist/perfect-scrollbar.esm.js"() {
    elMatches = typeof Element !== "undefined" && (Element.prototype.matches || Element.prototype.webkitMatchesSelector || Element.prototype.mozMatchesSelector || Element.prototype.msMatchesSelector);
    cls = {
      main: "ps",
      rtl: "ps__rtl",
      element: {
        thumb: function(x) {
          return "ps__thumb-" + x;
        },
        rail: function(x) {
          return "ps__rail-" + x;
        },
        consuming: "ps__child--consume"
      },
      state: {
        focus: "ps--focus",
        clicking: "ps--clicking",
        active: function(x) {
          return "ps--active-" + x;
        },
        scrolling: function(x) {
          return "ps--scrolling-" + x;
        }
      }
    };
    scrollingClassTimeout = { x: null, y: null };
    EventElement = function EventElement2(element) {
      this.element = element;
      this.handlers = {};
    };
    prototypeAccessors = { isEmpty: { configurable: true } };
    EventElement.prototype.bind = function bind(eventName, handler) {
      if (typeof this.handlers[eventName] === "undefined") {
        this.handlers[eventName] = [];
      }
      this.handlers[eventName].push(handler);
      this.element.addEventListener(eventName, handler, false);
    };
    EventElement.prototype.unbind = function unbind(eventName, target) {
      var this$1 = this;
      this.handlers[eventName] = this.handlers[eventName].filter(function(handler) {
        if (target && handler !== target) {
          return true;
        }
        this$1.element.removeEventListener(eventName, handler, false);
        return false;
      });
    };
    EventElement.prototype.unbindAll = function unbindAll() {
      for (var name in this.handlers) {
        this.unbind(name);
      }
    };
    prototypeAccessors.isEmpty.get = function() {
      var this$1 = this;
      return Object.keys(this.handlers).every(
        function(key) {
          return this$1.handlers[key].length === 0;
        }
      );
    };
    Object.defineProperties(EventElement.prototype, prototypeAccessors);
    EventManager = function EventManager2() {
      this.eventElements = [];
    };
    EventManager.prototype.eventElement = function eventElement(element) {
      var ee = this.eventElements.filter(function(ee2) {
        return ee2.element === element;
      })[0];
      if (!ee) {
        ee = new EventElement(element);
        this.eventElements.push(ee);
      }
      return ee;
    };
    EventManager.prototype.bind = function bind2(element, eventName, handler) {
      this.eventElement(element).bind(eventName, handler);
    };
    EventManager.prototype.unbind = function unbind2(element, eventName, handler) {
      var ee = this.eventElement(element);
      ee.unbind(eventName, handler);
      if (ee.isEmpty) {
        this.eventElements.splice(this.eventElements.indexOf(ee), 1);
      }
    };
    EventManager.prototype.unbindAll = function unbindAll2() {
      this.eventElements.forEach(function(e) {
        return e.unbindAll();
      });
      this.eventElements = [];
    };
    EventManager.prototype.once = function once(element, eventName, handler) {
      var ee = this.eventElement(element);
      var onceHandler = function(evt) {
        ee.unbind(eventName, onceHandler);
        handler(evt);
      };
      ee.bind(eventName, onceHandler);
    };
    env = {
      isWebKit: typeof document !== "undefined" && "WebkitAppearance" in document.documentElement.style,
      supportsTouch: typeof window !== "undefined" && ("ontouchstart" in window || "maxTouchPoints" in window.navigator && window.navigator.maxTouchPoints > 0 || window.DocumentTouch && document instanceof window.DocumentTouch),
      supportsIePointer: typeof navigator !== "undefined" && navigator.msMaxTouchPoints,
      isChrome: typeof navigator !== "undefined" && /Chrome/i.test(navigator && navigator.userAgent)
    };
    defaultSettings = function() {
      return {
        handlers: ["click-rail", "drag-thumb", "keyboard", "wheel", "touch"],
        maxScrollbarLength: null,
        minScrollbarLength: null,
        scrollingThreshold: 1e3,
        scrollXMarginOffset: 0,
        scrollYMarginOffset: 0,
        suppressScrollX: false,
        suppressScrollY: false,
        swipeEasing: true,
        useBothWheelAxes: false,
        wheelPropagation: true,
        wheelSpeed: 1
      };
    };
    handlers = {
      "click-rail": clickRail,
      "drag-thumb": dragThumb,
      keyboard,
      wheel,
      touch
    };
    PerfectScrollbar = function PerfectScrollbar2(element, userSettings) {
      var this$1 = this;
      if (userSettings === void 0)
        userSettings = {};
      if (typeof element === "string") {
        element = document.querySelector(element);
      }
      if (!element || !element.nodeName) {
        throw new Error("no element is specified to initialize PerfectScrollbar");
      }
      this.element = element;
      element.classList.add(cls.main);
      this.settings = defaultSettings();
      for (var key in userSettings) {
        this.settings[key] = userSettings[key];
      }
      this.containerWidth = null;
      this.containerHeight = null;
      this.contentWidth = null;
      this.contentHeight = null;
      var focus = function() {
        return element.classList.add(cls.state.focus);
      };
      var blur = function() {
        return element.classList.remove(cls.state.focus);
      };
      this.isRtl = get(element).direction === "rtl";
      if (this.isRtl === true) {
        element.classList.add(cls.rtl);
      }
      this.isNegativeScroll = function() {
        var originalScrollLeft = element.scrollLeft;
        var result = null;
        element.scrollLeft = -1;
        result = element.scrollLeft < 0;
        element.scrollLeft = originalScrollLeft;
        return result;
      }();
      this.negativeScrollAdjustment = this.isNegativeScroll ? element.scrollWidth - element.clientWidth : 0;
      this.event = new EventManager();
      this.ownerDocument = element.ownerDocument || document;
      this.scrollbarXRail = div(cls.element.rail("x"));
      element.appendChild(this.scrollbarXRail);
      this.scrollbarX = div(cls.element.thumb("x"));
      this.scrollbarXRail.appendChild(this.scrollbarX);
      this.scrollbarX.setAttribute("tabindex", 0);
      this.event.bind(this.scrollbarX, "focus", focus);
      this.event.bind(this.scrollbarX, "blur", blur);
      this.scrollbarXActive = null;
      this.scrollbarXWidth = null;
      this.scrollbarXLeft = null;
      var railXStyle = get(this.scrollbarXRail);
      this.scrollbarXBottom = parseInt(railXStyle.bottom, 10);
      if (isNaN(this.scrollbarXBottom)) {
        this.isScrollbarXUsingBottom = false;
        this.scrollbarXTop = toInt(railXStyle.top);
      } else {
        this.isScrollbarXUsingBottom = true;
      }
      this.railBorderXWidth = toInt(railXStyle.borderLeftWidth) + toInt(railXStyle.borderRightWidth);
      set(this.scrollbarXRail, { display: "block" });
      this.railXMarginWidth = toInt(railXStyle.marginLeft) + toInt(railXStyle.marginRight);
      set(this.scrollbarXRail, { display: "" });
      this.railXWidth = null;
      this.railXRatio = null;
      this.scrollbarYRail = div(cls.element.rail("y"));
      element.appendChild(this.scrollbarYRail);
      this.scrollbarY = div(cls.element.thumb("y"));
      this.scrollbarYRail.appendChild(this.scrollbarY);
      this.scrollbarY.setAttribute("tabindex", 0);
      this.event.bind(this.scrollbarY, "focus", focus);
      this.event.bind(this.scrollbarY, "blur", blur);
      this.scrollbarYActive = null;
      this.scrollbarYHeight = null;
      this.scrollbarYTop = null;
      var railYStyle = get(this.scrollbarYRail);
      this.scrollbarYRight = parseInt(railYStyle.right, 10);
      if (isNaN(this.scrollbarYRight)) {
        this.isScrollbarYUsingRight = false;
        this.scrollbarYLeft = toInt(railYStyle.left);
      } else {
        this.isScrollbarYUsingRight = true;
      }
      this.scrollbarYOuterWidth = this.isRtl ? outerWidth(this.scrollbarY) : null;
      this.railBorderYWidth = toInt(railYStyle.borderTopWidth) + toInt(railYStyle.borderBottomWidth);
      set(this.scrollbarYRail, { display: "block" });
      this.railYMarginHeight = toInt(railYStyle.marginTop) + toInt(railYStyle.marginBottom);
      set(this.scrollbarYRail, { display: "" });
      this.railYHeight = null;
      this.railYRatio = null;
      this.reach = {
        x: element.scrollLeft <= 0 ? "start" : element.scrollLeft >= this.contentWidth - this.containerWidth ? "end" : null,
        y: element.scrollTop <= 0 ? "start" : element.scrollTop >= this.contentHeight - this.containerHeight ? "end" : null
      };
      this.isAlive = true;
      this.settings.handlers.forEach(function(handlerName) {
        return handlers[handlerName](this$1);
      });
      this.lastScrollTop = Math.floor(element.scrollTop);
      this.lastScrollLeft = element.scrollLeft;
      this.event.bind(this.element, "scroll", function(e) {
        return this$1.onScroll(e);
      });
      updateGeometry(this);
    };
    PerfectScrollbar.prototype.update = function update() {
      if (!this.isAlive) {
        return;
      }
      this.negativeScrollAdjustment = this.isNegativeScroll ? this.element.scrollWidth - this.element.clientWidth : 0;
      set(this.scrollbarXRail, { display: "block" });
      set(this.scrollbarYRail, { display: "block" });
      this.railXMarginWidth = toInt(get(this.scrollbarXRail).marginLeft) + toInt(get(this.scrollbarXRail).marginRight);
      this.railYMarginHeight = toInt(get(this.scrollbarYRail).marginTop) + toInt(get(this.scrollbarYRail).marginBottom);
      set(this.scrollbarXRail, { display: "none" });
      set(this.scrollbarYRail, { display: "none" });
      updateGeometry(this);
      processScrollDiff(this, "top", 0, false, true);
      processScrollDiff(this, "left", 0, false, true);
      set(this.scrollbarXRail, { display: "" });
      set(this.scrollbarYRail, { display: "" });
    };
    PerfectScrollbar.prototype.onScroll = function onScroll(e) {
      if (!this.isAlive) {
        return;
      }
      updateGeometry(this);
      processScrollDiff(this, "top", this.element.scrollTop - this.lastScrollTop);
      processScrollDiff(
        this,
        "left",
        this.element.scrollLeft - this.lastScrollLeft
      );
      this.lastScrollTop = Math.floor(this.element.scrollTop);
      this.lastScrollLeft = this.element.scrollLeft;
    };
    PerfectScrollbar.prototype.destroy = function destroy() {
      if (!this.isAlive) {
        return;
      }
      this.event.unbindAll();
      remove(this.scrollbarX);
      remove(this.scrollbarY);
      remove(this.scrollbarXRail);
      remove(this.scrollbarYRail);
      this.removePsClasses();
      this.element = null;
      this.scrollbarX = null;
      this.scrollbarY = null;
      this.scrollbarXRail = null;
      this.scrollbarYRail = null;
      this.isAlive = false;
    };
    PerfectScrollbar.prototype.removePsClasses = function removePsClasses() {
      this.element.className = this.element.className.split(" ").filter(function(name) {
        return !name.match(/^ps([-_].+|)$/);
      }).join(" ");
    };
    perfect_scrollbar_esm_default = PerfectScrollbar;
  }
});

// node_modules/react-perfect-scrollbar/lib/scrollbar.js
var require_scrollbar = __commonJS({
  "node_modules/react-perfect-scrollbar/lib/scrollbar.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _extends = Object.assign || function(target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i];
        for (var key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) {
            target[key] = source[key];
          }
        }
      }
      return target;
    };
    var _createClass = function() {
      function defineProperties(target, props) {
        for (var i = 0; i < props.length; i++) {
          var descriptor = props[i];
          descriptor.enumerable = descriptor.enumerable || false;
          descriptor.configurable = true;
          if ("value" in descriptor)
            descriptor.writable = true;
          Object.defineProperty(target, descriptor.key, descriptor);
        }
      }
      return function(Constructor, protoProps, staticProps) {
        if (protoProps)
          defineProperties(Constructor.prototype, protoProps);
        if (staticProps)
          defineProperties(Constructor, staticProps);
        return Constructor;
      };
    }();
    var _react = require_react();
    var _react2 = _interopRequireDefault(_react);
    var _propTypes = require_prop_types();
    var _perfectScrollbar = (init_perfect_scrollbar_esm(), __toCommonJS(perfect_scrollbar_esm_exports));
    var _perfectScrollbar2 = _interopRequireDefault(_perfectScrollbar);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    function _objectWithoutProperties(obj, keys) {
      var target = {};
      for (var i in obj) {
        if (keys.indexOf(i) >= 0)
          continue;
        if (!Object.prototype.hasOwnProperty.call(obj, i))
          continue;
        target[i] = obj[i];
      }
      return target;
    }
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function _possibleConstructorReturn(self, call) {
      if (!self) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return call && (typeof call === "object" || typeof call === "function") ? call : self;
    }
    function _inherits(subClass, superClass) {
      if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function, not " + typeof superClass);
      }
      subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, enumerable: false, writable: true, configurable: true } });
      if (superClass)
        Object.setPrototypeOf ? Object.setPrototypeOf(subClass, superClass) : subClass.__proto__ = superClass;
    }
    var handlerNameByEvent = {
      "ps-scroll-y": "onScrollY",
      "ps-scroll-x": "onScrollX",
      "ps-scroll-up": "onScrollUp",
      "ps-scroll-down": "onScrollDown",
      "ps-scroll-left": "onScrollLeft",
      "ps-scroll-right": "onScrollRight",
      "ps-y-reach-start": "onYReachStart",
      "ps-y-reach-end": "onYReachEnd",
      "ps-x-reach-start": "onXReachStart",
      "ps-x-reach-end": "onXReachEnd"
    };
    Object.freeze(handlerNameByEvent);
    var ScrollBar = function(_Component) {
      _inherits(ScrollBar2, _Component);
      function ScrollBar2(props) {
        _classCallCheck(this, ScrollBar2);
        var _this = _possibleConstructorReturn(this, (ScrollBar2.__proto__ || Object.getPrototypeOf(ScrollBar2)).call(this, props));
        _this.handleRef = _this.handleRef.bind(_this);
        _this._handlerByEvent = {};
        return _this;
      }
      _createClass(ScrollBar2, [{
        key: "componentDidMount",
        value: function componentDidMount() {
          if (this.props.option) {
            console.warn('react-perfect-scrollbar: the "option" prop has been deprecated in favor of "options"');
          }
          this._ps = new _perfectScrollbar2.default(this._container, this.props.options || this.props.option);
          this._updateEventHook();
          this._updateClassName();
        }
      }, {
        key: "componentDidUpdate",
        value: function componentDidUpdate(prevProps) {
          this._updateEventHook(prevProps);
          this.updateScroll();
          if (prevProps.className !== this.props.className) {
            this._updateClassName();
          }
        }
      }, {
        key: "componentWillUnmount",
        value: function componentWillUnmount() {
          var _this2 = this;
          Object.keys(this._handlerByEvent).forEach(function(key) {
            var value = _this2._handlerByEvent[key];
            if (value) {
              _this2._container.removeEventListener(key, value, false);
            }
          });
          this._handlerByEvent = {};
          this._ps.destroy();
          this._ps = null;
        }
      }, {
        key: "_updateEventHook",
        value: function _updateEventHook() {
          var _this3 = this;
          var prevProps = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          Object.keys(handlerNameByEvent).forEach(function(key) {
            var callback = _this3.props[handlerNameByEvent[key]];
            var prevCallback = prevProps[handlerNameByEvent[key]];
            if (callback !== prevCallback) {
              if (prevCallback) {
                var prevHandler = _this3._handlerByEvent[key];
                _this3._container.removeEventListener(key, prevHandler, false);
                _this3._handlerByEvent[key] = null;
              }
              if (callback) {
                var handler = function handler2() {
                  return callback(_this3._container);
                };
                _this3._container.addEventListener(key, handler, false);
                _this3._handlerByEvent[key] = handler;
              }
            }
          });
        }
      }, {
        key: "_updateClassName",
        value: function _updateClassName() {
          var className = this.props.className;
          var psClassNames = this._container.className.split(" ").filter(function(name) {
            return name.match(/^ps([-_].+|)$/);
          }).join(" ");
          if (this._container) {
            this._container.className = "scrollbar-container" + (className ? " " + className : "") + (psClassNames ? " " + psClassNames : "");
          }
        }
      }, {
        key: "updateScroll",
        value: function updateScroll() {
          this.props.onSync(this._ps);
        }
      }, {
        key: "handleRef",
        value: function handleRef(ref) {
          this._container = ref;
          this.props.containerRef(ref);
        }
      }, {
        key: "render",
        value: function render() {
          var _props = this.props, className = _props.className, style = _props.style, option = _props.option, options = _props.options, containerRef = _props.containerRef, onScrollY = _props.onScrollY, onScrollX = _props.onScrollX, onScrollUp = _props.onScrollUp, onScrollDown = _props.onScrollDown, onScrollLeft = _props.onScrollLeft, onScrollRight = _props.onScrollRight, onYReachStart = _props.onYReachStart, onYReachEnd = _props.onYReachEnd, onXReachStart = _props.onXReachStart, onXReachEnd = _props.onXReachEnd, component = _props.component, onSync = _props.onSync, children = _props.children, remainProps = _objectWithoutProperties(_props, ["className", "style", "option", "options", "containerRef", "onScrollY", "onScrollX", "onScrollUp", "onScrollDown", "onScrollLeft", "onScrollRight", "onYReachStart", "onYReachEnd", "onXReachStart", "onXReachEnd", "component", "onSync", "children"]);
          var Comp = component;
          return _react2.default.createElement(
            Comp,
            _extends({ style, ref: this.handleRef }, remainProps),
            children
          );
        }
      }]);
      return ScrollBar2;
    }(_react.Component);
    exports.default = ScrollBar;
    ScrollBar.defaultProps = {
      className: "",
      style: void 0,
      option: void 0,
      options: void 0,
      containerRef: function containerRef() {
      },
      onScrollY: void 0,
      onScrollX: void 0,
      onScrollUp: void 0,
      onScrollDown: void 0,
      onScrollLeft: void 0,
      onScrollRight: void 0,
      onYReachStart: void 0,
      onYReachEnd: void 0,
      onXReachStart: void 0,
      onXReachEnd: void 0,
      onSync: function onSync(ps) {
        return ps.update();
      },
      component: "div"
    };
    ScrollBar.propTypes = {
      children: _propTypes.PropTypes.node.isRequired,
      className: _propTypes.PropTypes.string,
      style: _propTypes.PropTypes.object,
      option: _propTypes.PropTypes.object,
      options: _propTypes.PropTypes.object,
      containerRef: _propTypes.PropTypes.func,
      onScrollY: _propTypes.PropTypes.func,
      onScrollX: _propTypes.PropTypes.func,
      onScrollUp: _propTypes.PropTypes.func,
      onScrollDown: _propTypes.PropTypes.func,
      onScrollLeft: _propTypes.PropTypes.func,
      onScrollRight: _propTypes.PropTypes.func,
      onYReachStart: _propTypes.PropTypes.func,
      onYReachEnd: _propTypes.PropTypes.func,
      onXReachStart: _propTypes.PropTypes.func,
      onXReachEnd: _propTypes.PropTypes.func,
      onSync: _propTypes.PropTypes.func,
      component: _propTypes.PropTypes.string
    };
    module.exports = exports["default"];
  }
});

// node_modules/react-perfect-scrollbar/lib/index.js
var require_lib = __commonJS({
  "node_modules/react-perfect-scrollbar/lib/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var _scrollbar = require_scrollbar();
    var _scrollbar2 = _interopRequireDefault(_scrollbar);
    function _interopRequireDefault(obj) {
      return obj && obj.__esModule ? obj : { default: obj };
    }
    exports.default = _scrollbar2.default;
    module.exports = exports["default"];
  }
});

// node_modules/ua-parser-js/dist/ua-parser.min.js
var require_ua_parser_min = __commonJS({
  "node_modules/ua-parser-js/dist/ua-parser.min.js"(exports, module) {
    (function(window2, undefined2) {
      "use strict";
      var LIBVERSION = "0.7.33", EMPTY = "", UNKNOWN = "?", FUNC_TYPE = "function", UNDEF_TYPE = "undefined", OBJ_TYPE = "object", STR_TYPE = "string", MAJOR = "major", MODEL = "model", NAME = "name", TYPE = "type", VENDOR = "vendor", VERSION = "version", ARCHITECTURE = "architecture", CONSOLE = "console", MOBILE = "mobile", TABLET = "tablet", SMARTTV = "smarttv", WEARABLE = "wearable", EMBEDDED = "embedded", UA_MAX_LENGTH = 350;
      var AMAZON = "Amazon", APPLE = "Apple", ASUS = "ASUS", BLACKBERRY = "BlackBerry", BROWSER = "Browser", CHROME = "Chrome", EDGE = "Edge", FIREFOX = "Firefox", GOOGLE = "Google", HUAWEI = "Huawei", LG = "LG", MICROSOFT = "Microsoft", MOTOROLA = "Motorola", OPERA = "Opera", SAMSUNG = "Samsung", SHARP = "Sharp", SONY = "Sony", XIAOMI = "Xiaomi", ZEBRA = "Zebra", FACEBOOK = "Facebook";
      var extend = function(regexes2, extensions) {
        var mergedRegexes = {};
        for (var i in regexes2) {
          if (extensions[i] && extensions[i].length % 2 === 0) {
            mergedRegexes[i] = extensions[i].concat(regexes2[i]);
          } else {
            mergedRegexes[i] = regexes2[i];
          }
        }
        return mergedRegexes;
      }, enumerize = function(arr) {
        var enums = {};
        for (var i = 0; i < arr.length; i++) {
          enums[arr[i].toUpperCase()] = arr[i];
        }
        return enums;
      }, has = function(str1, str2) {
        return typeof str1 === STR_TYPE ? lowerize(str2).indexOf(lowerize(str1)) !== -1 : false;
      }, lowerize = function(str) {
        return str.toLowerCase();
      }, majorize = function(version) {
        return typeof version === STR_TYPE ? version.replace(/[^\d\.]/g, EMPTY).split(".")[0] : undefined2;
      }, trim = function(str, len) {
        if (typeof str === STR_TYPE) {
          str = str.replace(/^\s\s*/, EMPTY);
          return typeof len === UNDEF_TYPE ? str : str.substring(0, UA_MAX_LENGTH);
        }
      };
      var rgxMapper = function(ua, arrays) {
        var i = 0, j, k, p, q, matches2, match;
        while (i < arrays.length && !matches2) {
          var regex = arrays[i], props = arrays[i + 1];
          j = k = 0;
          while (j < regex.length && !matches2) {
            matches2 = regex[j++].exec(ua);
            if (!!matches2) {
              for (p = 0; p < props.length; p++) {
                match = matches2[++k];
                q = props[p];
                if (typeof q === OBJ_TYPE && q.length > 0) {
                  if (q.length === 2) {
                    if (typeof q[1] == FUNC_TYPE) {
                      this[q[0]] = q[1].call(this, match);
                    } else {
                      this[q[0]] = q[1];
                    }
                  } else if (q.length === 3) {
                    if (typeof q[1] === FUNC_TYPE && !(q[1].exec && q[1].test)) {
                      this[q[0]] = match ? q[1].call(this, match, q[2]) : undefined2;
                    } else {
                      this[q[0]] = match ? match.replace(q[1], q[2]) : undefined2;
                    }
                  } else if (q.length === 4) {
                    this[q[0]] = match ? q[3].call(this, match.replace(q[1], q[2])) : undefined2;
                  }
                } else {
                  this[q] = match ? match : undefined2;
                }
              }
            }
          }
          i += 2;
        }
      }, strMapper = function(str, map) {
        for (var i in map) {
          if (typeof map[i] === OBJ_TYPE && map[i].length > 0) {
            for (var j = 0; j < map[i].length; j++) {
              if (has(map[i][j], str)) {
                return i === UNKNOWN ? undefined2 : i;
              }
            }
          } else if (has(map[i], str)) {
            return i === UNKNOWN ? undefined2 : i;
          }
        }
        return str;
      };
      var oldSafariMap = { "1.0": "/8", 1.2: "/1", 1.3: "/3", "2.0": "/412", "2.0.2": "/416", "2.0.3": "/417", "2.0.4": "/419", "?": "/" }, windowsVersionMap = { ME: "4.90", "NT 3.11": "NT3.51", "NT 4.0": "NT4.0", 2e3: "NT 5.0", XP: ["NT 5.1", "NT 5.2"], Vista: "NT 6.0", 7: "NT 6.1", 8: "NT 6.2", 8.1: "NT 6.3", 10: ["NT 6.4", "NT 10.0"], RT: "ARM" };
      var regexes = { browser: [[/\b(?:crmo|crios)\/([\w\.]+)/i], [VERSION, [NAME, "Chrome"]], [/edg(?:e|ios|a)?\/([\w\.]+)/i], [VERSION, [NAME, "Edge"]], [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i], [NAME, VERSION], [/opios[\/ ]+([\w\.]+)/i], [VERSION, [NAME, OPERA + " Mini"]], [/\bopr\/([\w\.]+)/i], [VERSION, [NAME, OPERA]], [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer)[\/ ]?([\w\.]*)/i, /(avant |iemobile|slim)(?:browser)?[\/ ]?([\w\.]*)/i, /(ba?idubrowser)[\/ ]?([\w\.]+)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|brave|whale|qqbrowserlite|qq|duckduckgo)\/([-\w\.]+)/i, /(weibo)__([\d\.]+)/i], [NAME, VERSION], [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i], [VERSION, [NAME, "UC" + BROWSER]], [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i], [VERSION, [NAME, "WeChat(Win) Desktop"]], [/micromessenger\/([\w\.]+)/i], [VERSION, [NAME, "WeChat"]], [/konqueror\/([\w\.]+)/i], [VERSION, [NAME, "Konqueror"]], [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i], [VERSION, [NAME, "IE"]], [/yabrowser\/([\w\.]+)/i], [VERSION, [NAME, "Yandex"]], [/(avast|avg)\/([\w\.]+)/i], [[NAME, /(.+)/, "$1 Secure " + BROWSER], VERSION], [/\bfocus\/([\w\.]+)/i], [VERSION, [NAME, FIREFOX + " Focus"]], [/\bopt\/([\w\.]+)/i], [VERSION, [NAME, OPERA + " Touch"]], [/coc_coc\w+\/([\w\.]+)/i], [VERSION, [NAME, "Coc Coc"]], [/dolfin\/([\w\.]+)/i], [VERSION, [NAME, "Dolphin"]], [/coast\/([\w\.]+)/i], [VERSION, [NAME, OPERA + " Coast"]], [/miuibrowser\/([\w\.]+)/i], [VERSION, [NAME, "MIUI " + BROWSER]], [/fxios\/([-\w\.]+)/i], [VERSION, [NAME, FIREFOX]], [/\bqihu|(qi?ho?o?|360)browser/i], [[NAME, "360 " + BROWSER]], [/(oculus|samsung|sailfish|huawei)browser\/([\w\.]+)/i], [[NAME, /(.+)/, "$1 " + BROWSER], VERSION], [/(comodo_dragon)\/([\w\.]+)/i], [[NAME, /_/g, " "], VERSION], [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|baiduboxapp|2345Explorer)[\/ ]?([\w\.]+)/i], [NAME, VERSION], [/(metasr)[\/ ]?([\w\.]+)/i, /(lbbrowser)/i, /\[(linkedin)app\]/i], [NAME], [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i], [[NAME, FACEBOOK], VERSION], [/safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(chromium|instagram)[\/ ]([-\w\.]+)/i], [NAME, VERSION], [/\bgsa\/([\w\.]+) .*safari\//i], [VERSION, [NAME, "GSA"]], [/headlesschrome(?:\/([\w\.]+)| )/i], [VERSION, [NAME, CHROME + " Headless"]], [/ wv\).+(chrome)\/([\w\.]+)/i], [[NAME, CHROME + " WebView"], VERSION], [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i], [VERSION, [NAME, "Android " + BROWSER]], [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i], [NAME, VERSION], [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i], [VERSION, [NAME, "Mobile Safari"]], [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i], [VERSION, NAME], [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i], [NAME, [VERSION, strMapper, oldSafariMap]], [/(webkit|khtml)\/([\w\.]+)/i], [NAME, VERSION], [/(navigator|netscape\d?)\/([-\w\.]+)/i], [[NAME, "Netscape"], VERSION], [/mobile vr; rv:([\w\.]+)\).+firefox/i], [VERSION, [NAME, FIREFOX + " Reality"]], [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|sleipnir|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i], [NAME, VERSION], [/(cobalt)\/([\w\.]+)/i], [NAME, [VERSION, /master.|lts./, ""]]], cpu: [[/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i], [[ARCHITECTURE, "amd64"]], [/(ia32(?=;))/i], [[ARCHITECTURE, lowerize]], [/((?:i[346]|x)86)[;\)]/i], [[ARCHITECTURE, "ia32"]], [/\b(aarch64|arm(v?8e?l?|_?64))\b/i], [[ARCHITECTURE, "arm64"]], [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i], [[ARCHITECTURE, "armhf"]], [/windows (ce|mobile); ppc;/i], [[ARCHITECTURE, "arm"]], [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i], [[ARCHITECTURE, /ower/, EMPTY, lowerize]], [/(sun4\w)[;\)]/i], [[ARCHITECTURE, "sparc"]], [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i], [[ARCHITECTURE, lowerize]]], device: [[/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i], [MODEL, [VENDOR, SAMSUNG], [TYPE, TABLET]], [/\b((?:s[cgp]h|gt|sm)-\w+|galaxy nexus)/i, /samsung[- ]([-\w]+)/i, /sec-(sgh\w+)/i], [MODEL, [VENDOR, SAMSUNG], [TYPE, MOBILE]], [/\((ip(?:hone|od)[\w ]*);/i], [MODEL, [VENDOR, APPLE], [TYPE, MOBILE]], [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i], [MODEL, [VENDOR, APPLE], [TYPE, TABLET]], [/(macintosh);/i], [MODEL, [VENDOR, APPLE]], [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i], [MODEL, [VENDOR, HUAWEI], [TYPE, TABLET]], [/(?:huawei|honor)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i], [MODEL, [VENDOR, HUAWEI], [TYPE, MOBILE]], [/\b(poco[\w ]+)(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite)?)(?: bui|\))/i], [[MODEL, /_/g, " "], [VENDOR, XIAOMI], [TYPE, MOBILE]], [/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i], [[MODEL, /_/g, " "], [VENDOR, XIAOMI], [TYPE, TABLET]], [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i], [MODEL, [VENDOR, "OPPO"], [TYPE, MOBILE]], [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i], [MODEL, [VENDOR, "Vivo"], [TYPE, MOBILE]], [/\b(rmx[12]\d{3})(?: bui|;|\))/i], [MODEL, [VENDOR, "Realme"], [TYPE, MOBILE]], [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i], [MODEL, [VENDOR, MOTOROLA], [TYPE, MOBILE]], [/\b(mz60\d|xoom[2 ]{0,2}) build\//i], [MODEL, [VENDOR, MOTOROLA], [TYPE, TABLET]], [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i], [MODEL, [VENDOR, LG], [TYPE, TABLET]], [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i], [MODEL, [VENDOR, LG], [TYPE, MOBILE]], [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i], [MODEL, [VENDOR, "Lenovo"], [TYPE, TABLET]], [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i], [[MODEL, /_/g, " "], [VENDOR, "Nokia"], [TYPE, MOBILE]], [/(pixel c)\b/i], [MODEL, [VENDOR, GOOGLE], [TYPE, TABLET]], [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i], [MODEL, [VENDOR, GOOGLE], [TYPE, MOBILE]], [/droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i], [MODEL, [VENDOR, SONY], [TYPE, MOBILE]], [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i], [[MODEL, "Xperia Tablet"], [VENDOR, SONY], [TYPE, TABLET]], [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i], [MODEL, [VENDOR, "OnePlus"], [TYPE, MOBILE]], [/(alexa)webm/i, /(kf[a-z]{2}wi)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i], [MODEL, [VENDOR, AMAZON], [TYPE, TABLET]], [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i], [[MODEL, /(.+)/g, "Fire Phone $1"], [VENDOR, AMAZON], [TYPE, MOBILE]], [/(playbook);[-\w\),; ]+(rim)/i], [MODEL, VENDOR, [TYPE, TABLET]], [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i], [MODEL, [VENDOR, BLACKBERRY], [TYPE, MOBILE]], [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i], [MODEL, [VENDOR, ASUS], [TYPE, TABLET]], [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i], [MODEL, [VENDOR, ASUS], [TYPE, MOBILE]], [/(nexus 9)/i], [MODEL, [VENDOR, "HTC"], [TYPE, TABLET]], [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic|sony(?!-bra))[-_ ]?([-\w]*)/i], [VENDOR, [MODEL, /_/g, " "], [TYPE, MOBILE]], [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i], [MODEL, [VENDOR, "Acer"], [TYPE, TABLET]], [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i], [MODEL, [VENDOR, "Meizu"], [TYPE, MOBILE]], [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i], [MODEL, [VENDOR, SHARP], [TYPE, MOBILE]], [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron)[-_ ]?([-\w]*)/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i], [VENDOR, MODEL, [TYPE, MOBILE]], [/(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i], [VENDOR, MODEL, [TYPE, TABLET]], [/(surface duo)/i], [MODEL, [VENDOR, MICROSOFT], [TYPE, TABLET]], [/droid [\d\.]+; (fp\du?)(?: b|\))/i], [MODEL, [VENDOR, "Fairphone"], [TYPE, MOBILE]], [/(u304aa)/i], [MODEL, [VENDOR, "AT&T"], [TYPE, MOBILE]], [/\bsie-(\w*)/i], [MODEL, [VENDOR, "Siemens"], [TYPE, MOBILE]], [/\b(rct\w+) b/i], [MODEL, [VENDOR, "RCA"], [TYPE, TABLET]], [/\b(venue[\d ]{2,7}) b/i], [MODEL, [VENDOR, "Dell"], [TYPE, TABLET]], [/\b(q(?:mv|ta)\w+) b/i], [MODEL, [VENDOR, "Verizon"], [TYPE, TABLET]], [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i], [MODEL, [VENDOR, "Barnes & Noble"], [TYPE, TABLET]], [/\b(tm\d{3}\w+) b/i], [MODEL, [VENDOR, "NuVision"], [TYPE, TABLET]], [/\b(k88) b/i], [MODEL, [VENDOR, "ZTE"], [TYPE, TABLET]], [/\b(nx\d{3}j) b/i], [MODEL, [VENDOR, "ZTE"], [TYPE, MOBILE]], [/\b(gen\d{3}) b.+49h/i], [MODEL, [VENDOR, "Swiss"], [TYPE, MOBILE]], [/\b(zur\d{3}) b/i], [MODEL, [VENDOR, "Swiss"], [TYPE, TABLET]], [/\b((zeki)?tb.*\b) b/i], [MODEL, [VENDOR, "Zeki"], [TYPE, TABLET]], [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i], [[VENDOR, "Dragon Touch"], MODEL, [TYPE, TABLET]], [/\b(ns-?\w{0,9}) b/i], [MODEL, [VENDOR, "Insignia"], [TYPE, TABLET]], [/\b((nxa|next)-?\w{0,9}) b/i], [MODEL, [VENDOR, "NextBook"], [TYPE, TABLET]], [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i], [[VENDOR, "Voice"], MODEL, [TYPE, MOBILE]], [/\b(lvtel\-)?(v1[12]) b/i], [[VENDOR, "LvTel"], MODEL, [TYPE, MOBILE]], [/\b(ph-1) /i], [MODEL, [VENDOR, "Essential"], [TYPE, MOBILE]], [/\b(v(100md|700na|7011|917g).*\b) b/i], [MODEL, [VENDOR, "Envizen"], [TYPE, TABLET]], [/\b(trio[-\w\. ]+) b/i], [MODEL, [VENDOR, "MachSpeed"], [TYPE, TABLET]], [/\btu_(1491) b/i], [MODEL, [VENDOR, "Rotor"], [TYPE, TABLET]], [/(shield[\w ]+) b/i], [MODEL, [VENDOR, "Nvidia"], [TYPE, TABLET]], [/(sprint) (\w+)/i], [VENDOR, MODEL, [TYPE, MOBILE]], [/(kin\.[onetw]{3})/i], [[MODEL, /\./g, " "], [VENDOR, MICROSOFT], [TYPE, MOBILE]], [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i], [MODEL, [VENDOR, ZEBRA], [TYPE, TABLET]], [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i], [MODEL, [VENDOR, ZEBRA], [TYPE, MOBILE]], [/(ouya)/i, /(nintendo) ([wids3utch]+)/i], [VENDOR, MODEL, [TYPE, CONSOLE]], [/droid.+; (shield) bui/i], [MODEL, [VENDOR, "Nvidia"], [TYPE, CONSOLE]], [/(playstation [345portablevi]+)/i], [MODEL, [VENDOR, SONY], [TYPE, CONSOLE]], [/\b(xbox(?: one)?(?!; xbox))[\); ]/i], [MODEL, [VENDOR, MICROSOFT], [TYPE, CONSOLE]], [/smart-tv.+(samsung)/i], [VENDOR, [TYPE, SMARTTV]], [/hbbtv.+maple;(\d+)/i], [[MODEL, /^/, "SmartTV"], [VENDOR, SAMSUNG], [TYPE, SMARTTV]], [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i], [[VENDOR, LG], [TYPE, SMARTTV]], [/(apple) ?tv/i], [VENDOR, [MODEL, APPLE + " TV"], [TYPE, SMARTTV]], [/crkey/i], [[MODEL, CHROME + "cast"], [VENDOR, GOOGLE], [TYPE, SMARTTV]], [/droid.+aft(\w)( bui|\))/i], [MODEL, [VENDOR, AMAZON], [TYPE, SMARTTV]], [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i], [MODEL, [VENDOR, SHARP], [TYPE, SMARTTV]], [/(bravia[\w ]+)( bui|\))/i], [MODEL, [VENDOR, SONY], [TYPE, SMARTTV]], [/(mitv-\w{5}) bui/i], [MODEL, [VENDOR, XIAOMI], [TYPE, SMARTTV]], [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w ]*; *(\w[^;]*);([^;]*)/i], [[VENDOR, trim], [MODEL, trim], [TYPE, SMARTTV]], [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i], [[TYPE, SMARTTV]], [/((pebble))app/i], [VENDOR, MODEL, [TYPE, WEARABLE]], [/droid.+; (glass) \d/i], [MODEL, [VENDOR, GOOGLE], [TYPE, WEARABLE]], [/droid.+; (wt63?0{2,3})\)/i], [MODEL, [VENDOR, ZEBRA], [TYPE, WEARABLE]], [/(quest( 2)?)/i], [MODEL, [VENDOR, FACEBOOK], [TYPE, WEARABLE]], [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i], [VENDOR, [TYPE, EMBEDDED]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+? mobile safari/i], [MODEL, [TYPE, MOBILE]], [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i], [MODEL, [TYPE, TABLET]], [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i], [[TYPE, TABLET]], [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i], [[TYPE, MOBILE]], [/(android[-\w\. ]{0,9});.+buil/i], [MODEL, [VENDOR, "Generic"]]], engine: [[/windows.+ edge\/([\w\.]+)/i], [VERSION, [NAME, EDGE + "HTML"]], [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i], [VERSION, [NAME, "Blink"]], [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i], [NAME, VERSION], [/rv\:([\w\.]{1,9})\b.+(gecko)/i], [VERSION, NAME]], os: [[/microsoft (windows) (vista|xp)/i], [NAME, VERSION], [/(windows) nt 6\.2; (arm)/i, /(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i, /(windows)[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i], [NAME, [VERSION, strMapper, windowsVersionMap]], [/(win(?=3|9|n)|win 9x )([nt\d\.]+)/i], [[NAME, "Windows"], [VERSION, strMapper, windowsVersionMap]], [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /cfnetwork\/.+darwin/i], [[VERSION, /_/g, "."], [NAME, "iOS"]], [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i], [[NAME, "Mac OS"], [VERSION, /_/g, "."]], [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i], [VERSION, NAME], [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i], [NAME, VERSION], [/\(bb(10);/i], [VERSION, [NAME, BLACKBERRY]], [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i], [VERSION, [NAME, "Symbian"]], [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i], [VERSION, [NAME, FIREFOX + " OS"]], [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i], [VERSION, [NAME, "webOS"]], [/crkey\/([\d\.]+)/i], [VERSION, [NAME, CHROME + "cast"]], [/(cros) [\w]+ ([\w\.]+\w)/i], [[NAME, "Chromium OS"], VERSION], [/(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i], [NAME, VERSION], [/(sunos) ?([\w\.\d]*)/i], [[NAME, "Solaris"], VERSION], [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux)/i, /(unix) ?([\w\.]*)/i], [NAME, VERSION]] };
      var UAParser = function(ua, extensions) {
        if (typeof ua === OBJ_TYPE) {
          extensions = ua;
          ua = undefined2;
        }
        if (!(this instanceof UAParser)) {
          return new UAParser(ua, extensions).getResult();
        }
        var _ua = ua || (typeof window2 !== UNDEF_TYPE && window2.navigator && window2.navigator.userAgent ? window2.navigator.userAgent : EMPTY);
        var _rgxmap = extensions ? extend(regexes, extensions) : regexes;
        this.getBrowser = function() {
          var _browser = {};
          _browser[NAME] = undefined2;
          _browser[VERSION] = undefined2;
          rgxMapper.call(_browser, _ua, _rgxmap.browser);
          _browser.major = majorize(_browser.version);
          return _browser;
        };
        this.getCPU = function() {
          var _cpu = {};
          _cpu[ARCHITECTURE] = undefined2;
          rgxMapper.call(_cpu, _ua, _rgxmap.cpu);
          return _cpu;
        };
        this.getDevice = function() {
          var _device = {};
          _device[VENDOR] = undefined2;
          _device[MODEL] = undefined2;
          _device[TYPE] = undefined2;
          rgxMapper.call(_device, _ua, _rgxmap.device);
          return _device;
        };
        this.getEngine = function() {
          var _engine = {};
          _engine[NAME] = undefined2;
          _engine[VERSION] = undefined2;
          rgxMapper.call(_engine, _ua, _rgxmap.engine);
          return _engine;
        };
        this.getOS = function() {
          var _os = {};
          _os[NAME] = undefined2;
          _os[VERSION] = undefined2;
          rgxMapper.call(_os, _ua, _rgxmap.os);
          return _os;
        };
        this.getResult = function() {
          return { ua: this.getUA(), browser: this.getBrowser(), engine: this.getEngine(), os: this.getOS(), device: this.getDevice(), cpu: this.getCPU() };
        };
        this.getUA = function() {
          return _ua;
        };
        this.setUA = function(ua2) {
          _ua = typeof ua2 === STR_TYPE && ua2.length > UA_MAX_LENGTH ? trim(ua2, UA_MAX_LENGTH) : ua2;
          return this;
        };
        this.setUA(_ua);
        return this;
      };
      UAParser.VERSION = LIBVERSION;
      UAParser.BROWSER = enumerize([NAME, VERSION, MAJOR]);
      UAParser.CPU = enumerize([ARCHITECTURE]);
      UAParser.DEVICE = enumerize([MODEL, VENDOR, TYPE, CONSOLE, MOBILE, SMARTTV, TABLET, WEARABLE, EMBEDDED]);
      UAParser.ENGINE = UAParser.OS = enumerize([NAME, VERSION]);
      if (typeof exports !== UNDEF_TYPE) {
        if (typeof module !== UNDEF_TYPE && module.exports) {
          exports = module.exports = UAParser;
        }
        exports.UAParser = UAParser;
      } else {
        if (typeof define === FUNC_TYPE && define.amd) {
          define(function() {
            return UAParser;
          });
        } else if (typeof window2 !== UNDEF_TYPE) {
          window2.UAParser = UAParser;
        }
      }
      var $ = typeof window2 !== UNDEF_TYPE && (window2.jQuery || window2.Zepto);
      if ($ && !$.ua) {
        var parser = new UAParser();
        $.ua = parser.getResult();
        $.ua.get = function() {
          return parser.getUA();
        };
        $.ua.set = function(ua) {
          parser.setUA(ua);
          var result = parser.getResult();
          for (var prop in result) {
            $.ua[prop] = result[prop];
          }
        };
      }
    })(typeof window === "object" ? window : exports);
  }
});

// node_modules/react-device-detect/dist/lib.js
var require_lib2 = __commonJS({
  "node_modules/react-device-detect/dist/lib.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function _interopDefault(ex) {
      return ex && typeof ex === "object" && "default" in ex ? ex["default"] : ex;
    }
    var React2 = require_react();
    var React__default = _interopDefault(React2);
    var UAParser = require_ua_parser_min();
    var ClientUAInstance = new UAParser();
    var browser = ClientUAInstance.getBrowser();
    var cpu = ClientUAInstance.getCPU();
    var device = ClientUAInstance.getDevice();
    var engine = ClientUAInstance.getEngine();
    var os = ClientUAInstance.getOS();
    var ua = ClientUAInstance.getUA();
    var setUa = function setUa2(userAgentString) {
      return ClientUAInstance.setUA(userAgentString);
    };
    var parseUserAgent = function parseUserAgent2(userAgent) {
      if (!userAgent) {
        console.error("No userAgent string was provided");
        return;
      }
      var UserAgentInstance = new UAParser(userAgent);
      return {
        UA: UserAgentInstance,
        browser: UserAgentInstance.getBrowser(),
        cpu: UserAgentInstance.getCPU(),
        device: UserAgentInstance.getDevice(),
        engine: UserAgentInstance.getEngine(),
        os: UserAgentInstance.getOS(),
        ua: UserAgentInstance.getUA(),
        setUserAgent: function setUserAgent2(userAgentString) {
          return UserAgentInstance.setUA(userAgentString);
        }
      };
    };
    var UAHelper = /* @__PURE__ */ Object.freeze({
      ClientUAInstance,
      browser,
      cpu,
      device,
      engine,
      os,
      ua,
      setUa,
      parseUserAgent
    });
    function ownKeys(object, enumerableOnly) {
      var keys = Object.keys(object);
      if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
          symbols = symbols.filter(function(sym) {
            return Object.getOwnPropertyDescriptor(object, sym).enumerable;
          });
        }
        keys.push.apply(keys, symbols);
      }
      return keys;
    }
    function _objectSpread22(target) {
      for (var i = 1; i < arguments.length; i++) {
        var source = arguments[i] != null ? arguments[i] : {};
        if (i % 2) {
          ownKeys(Object(source), true).forEach(function(key) {
            _defineProperty2(target, key, source[key]);
          });
        } else if (Object.getOwnPropertyDescriptors) {
          Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
        } else {
          ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
          });
        }
      }
      return target;
    }
    function _typeof2(obj) {
      "@babel/helpers - typeof";
      if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
        _typeof2 = function(obj2) {
          return typeof obj2;
        };
      } else {
        _typeof2 = function(obj2) {
          return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
        };
      }
      return _typeof2(obj);
    }
    function _classCallCheck(instance, Constructor) {
      if (!(instance instanceof Constructor)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function _defineProperties(target, props) {
      for (var i = 0; i < props.length; i++) {
        var descriptor = props[i];
        descriptor.enumerable = descriptor.enumerable || false;
        descriptor.configurable = true;
        if ("value" in descriptor)
          descriptor.writable = true;
        Object.defineProperty(target, descriptor.key, descriptor);
      }
    }
    function _createClass(Constructor, protoProps, staticProps) {
      if (protoProps)
        _defineProperties(Constructor.prototype, protoProps);
      if (staticProps)
        _defineProperties(Constructor, staticProps);
      return Constructor;
    }
    function _defineProperty2(obj, key, value) {
      if (key in obj) {
        Object.defineProperty(obj, key, {
          value,
          enumerable: true,
          configurable: true,
          writable: true
        });
      } else {
        obj[key] = value;
      }
      return obj;
    }
    function _extends() {
      _extends = Object.assign || function(target) {
        for (var i = 1; i < arguments.length; i++) {
          var source = arguments[i];
          for (var key in source) {
            if (Object.prototype.hasOwnProperty.call(source, key)) {
              target[key] = source[key];
            }
          }
        }
        return target;
      };
      return _extends.apply(this, arguments);
    }
    function _inherits(subClass, superClass) {
      if (typeof superClass !== "function" && superClass !== null) {
        throw new TypeError("Super expression must either be null or a function");
      }
      subClass.prototype = Object.create(superClass && superClass.prototype, {
        constructor: {
          value: subClass,
          writable: true,
          configurable: true
        }
      });
      if (superClass)
        _setPrototypeOf(subClass, superClass);
    }
    function _getPrototypeOf(o) {
      _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf2(o2) {
        return o2.__proto__ || Object.getPrototypeOf(o2);
      };
      return _getPrototypeOf(o);
    }
    function _setPrototypeOf(o, p) {
      _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf2(o2, p2) {
        o2.__proto__ = p2;
        return o2;
      };
      return _setPrototypeOf(o, p);
    }
    function _objectWithoutPropertiesLoose(source, excluded) {
      if (source == null)
        return {};
      var target = {};
      var sourceKeys = Object.keys(source);
      var key, i;
      for (i = 0; i < sourceKeys.length; i++) {
        key = sourceKeys[i];
        if (excluded.indexOf(key) >= 0)
          continue;
        target[key] = source[key];
      }
      return target;
    }
    function _objectWithoutProperties(source, excluded) {
      if (source == null)
        return {};
      var target = _objectWithoutPropertiesLoose(source, excluded);
      var key, i;
      if (Object.getOwnPropertySymbols) {
        var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
        for (i = 0; i < sourceSymbolKeys.length; i++) {
          key = sourceSymbolKeys[i];
          if (excluded.indexOf(key) >= 0)
            continue;
          if (!Object.prototype.propertyIsEnumerable.call(source, key))
            continue;
          target[key] = source[key];
        }
      }
      return target;
    }
    function _assertThisInitialized(self) {
      if (self === void 0) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return self;
    }
    function _possibleConstructorReturn(self, call) {
      if (call && (typeof call === "object" || typeof call === "function")) {
        return call;
      } else if (call !== void 0) {
        throw new TypeError("Derived constructors may only return object or undefined");
      }
      return _assertThisInitialized(self);
    }
    function _slicedToArray(arr, i) {
      return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
    }
    function _arrayWithHoles(arr) {
      if (Array.isArray(arr))
        return arr;
    }
    function _iterableToArrayLimit(arr, i) {
      var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
      if (_i == null)
        return;
      var _arr = [];
      var _n = true;
      var _d = false;
      var _s, _e;
      try {
        for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
          _arr.push(_s.value);
          if (i && _arr.length === i)
            break;
        }
      } catch (err) {
        _d = true;
        _e = err;
      } finally {
        try {
          if (!_n && _i["return"] != null)
            _i["return"]();
        } finally {
          if (_d)
            throw _e;
        }
      }
      return _arr;
    }
    function _unsupportedIterableToArray(o, minLen) {
      if (!o)
        return;
      if (typeof o === "string")
        return _arrayLikeToArray(o, minLen);
      var n = Object.prototype.toString.call(o).slice(8, -1);
      if (n === "Object" && o.constructor)
        n = o.constructor.name;
      if (n === "Map" || n === "Set")
        return Array.from(o);
      if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
        return _arrayLikeToArray(o, minLen);
    }
    function _arrayLikeToArray(arr, len) {
      if (len == null || len > arr.length)
        len = arr.length;
      for (var i = 0, arr2 = new Array(len); i < len; i++)
        arr2[i] = arr[i];
      return arr2;
    }
    function _nonIterableRest() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var DeviceTypes = {
      Mobile: "mobile",
      Tablet: "tablet",
      SmartTv: "smarttv",
      Console: "console",
      Wearable: "wearable",
      Embedded: "embedded",
      Browser: void 0
    };
    var BrowserTypes = {
      Chrome: "Chrome",
      Firefox: "Firefox",
      Opera: "Opera",
      Yandex: "Yandex",
      Safari: "Safari",
      InternetExplorer: "Internet Explorer",
      Edge: "Edge",
      Chromium: "Chromium",
      Ie: "IE",
      MobileSafari: "Mobile Safari",
      EdgeChromium: "Edge Chromium",
      MIUI: "MIUI Browser",
      SamsungBrowser: "Samsung Browser"
    };
    var OsTypes = {
      IOS: "iOS",
      Android: "Android",
      WindowsPhone: "Windows Phone",
      Windows: "Windows",
      MAC_OS: "Mac OS"
    };
    var InitialDeviceTypes = {
      isMobile: false,
      isTablet: false,
      isBrowser: false,
      isSmartTV: false,
      isConsole: false,
      isWearable: false
    };
    var checkDeviceType = function checkDeviceType2(type) {
      switch (type) {
        case DeviceTypes.Mobile:
          return {
            isMobile: true
          };
        case DeviceTypes.Tablet:
          return {
            isTablet: true
          };
        case DeviceTypes.SmartTv:
          return {
            isSmartTV: true
          };
        case DeviceTypes.Console:
          return {
            isConsole: true
          };
        case DeviceTypes.Wearable:
          return {
            isWearable: true
          };
        case DeviceTypes.Browser:
          return {
            isBrowser: true
          };
        case DeviceTypes.Embedded:
          return {
            isEmbedded: true
          };
        default:
          return InitialDeviceTypes;
      }
    };
    var setUserAgent = function setUserAgent2(userAgent) {
      return setUa(userAgent);
    };
    var setDefaults = function setDefaults2(p) {
      var d = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "none";
      return p ? p : d;
    };
    var getNavigatorInstance = function getNavigatorInstance2() {
      if (typeof window !== "undefined") {
        if (window.navigator || navigator) {
          return window.navigator || navigator;
        }
      }
      return false;
    };
    var isIOS13Check = function isIOS13Check2(type) {
      var nav = getNavigatorInstance();
      return nav && nav.platform && (nav.platform.indexOf(type) !== -1 || nav.platform === "MacIntel" && nav.maxTouchPoints > 1 && !window.MSStream);
    };
    var browserPayload = function browserPayload2(isBrowser2, browser2, engine2, os2, ua2) {
      return {
        isBrowser: isBrowser2,
        browserMajorVersion: setDefaults(browser2.major),
        browserFullVersion: setDefaults(browser2.version),
        browserName: setDefaults(browser2.name),
        engineName: setDefaults(engine2.name),
        engineVersion: setDefaults(engine2.version),
        osName: setDefaults(os2.name),
        osVersion: setDefaults(os2.version),
        userAgent: setDefaults(ua2)
      };
    };
    var mobilePayload = function mobilePayload2(type, device2, os2, ua2) {
      return _objectSpread22({}, type, {
        vendor: setDefaults(device2.vendor),
        model: setDefaults(device2.model),
        os: setDefaults(os2.name),
        osVersion: setDefaults(os2.version),
        ua: setDefaults(ua2)
      });
    };
    var smartTvPayload = function smartTvPayload2(isSmartTV2, engine2, os2, ua2) {
      return {
        isSmartTV: isSmartTV2,
        engineName: setDefaults(engine2.name),
        engineVersion: setDefaults(engine2.version),
        osName: setDefaults(os2.name),
        osVersion: setDefaults(os2.version),
        userAgent: setDefaults(ua2)
      };
    };
    var consolePayload = function consolePayload2(isConsole2, engine2, os2, ua2) {
      return {
        isConsole: isConsole2,
        engineName: setDefaults(engine2.name),
        engineVersion: setDefaults(engine2.version),
        osName: setDefaults(os2.name),
        osVersion: setDefaults(os2.version),
        userAgent: setDefaults(ua2)
      };
    };
    var wearablePayload = function wearablePayload2(isWearable2, engine2, os2, ua2) {
      return {
        isWearable: isWearable2,
        engineName: setDefaults(engine2.name),
        engineVersion: setDefaults(engine2.version),
        osName: setDefaults(os2.name),
        osVersion: setDefaults(os2.version),
        userAgent: setDefaults(ua2)
      };
    };
    var embeddedPayload = function embeddedPayload2(isEmbedded2, device2, engine2, os2, ua2) {
      return {
        isEmbedded: isEmbedded2,
        vendor: setDefaults(device2.vendor),
        model: setDefaults(device2.model),
        engineName: setDefaults(engine2.name),
        engineVersion: setDefaults(engine2.version),
        osName: setDefaults(os2.name),
        osVersion: setDefaults(os2.version),
        userAgent: setDefaults(ua2)
      };
    };
    function deviceDetect(userAgent) {
      var _ref = userAgent ? parseUserAgent(userAgent) : UAHelper, device2 = _ref.device, browser2 = _ref.browser, engine2 = _ref.engine, os2 = _ref.os, ua2 = _ref.ua;
      var type = checkDeviceType(device2.type);
      var isBrowser2 = type.isBrowser, isMobile2 = type.isMobile, isTablet2 = type.isTablet, isSmartTV2 = type.isSmartTV, isConsole2 = type.isConsole, isWearable2 = type.isWearable, isEmbedded2 = type.isEmbedded;
      if (isBrowser2) {
        return browserPayload(isBrowser2, browser2, engine2, os2, ua2);
      }
      if (isSmartTV2) {
        return smartTvPayload(isSmartTV2, engine2, os2, ua2);
      }
      if (isConsole2) {
        return consolePayload(isConsole2, engine2, os2, ua2);
      }
      if (isMobile2) {
        return mobilePayload(type, device2, os2, ua2);
      }
      if (isTablet2) {
        return mobilePayload(type, device2, os2, ua2);
      }
      if (isWearable2) {
        return wearablePayload(isWearable2, engine2, os2, ua2);
      }
      if (isEmbedded2) {
        return embeddedPayload(isEmbedded2, device2, engine2, os2, ua2);
      }
    }
    var isMobileType = function isMobileType2(_ref) {
      var type = _ref.type;
      return type === DeviceTypes.Mobile;
    };
    var isTabletType = function isTabletType2(_ref2) {
      var type = _ref2.type;
      return type === DeviceTypes.Tablet;
    };
    var isMobileAndTabletType = function isMobileAndTabletType2(_ref3) {
      var type = _ref3.type;
      return type === DeviceTypes.Mobile || type === DeviceTypes.Tablet;
    };
    var isSmartTVType = function isSmartTVType2(_ref4) {
      var type = _ref4.type;
      return type === DeviceTypes.SmartTv;
    };
    var isBrowserType = function isBrowserType2(_ref5) {
      var type = _ref5.type;
      return type === DeviceTypes.Browser;
    };
    var isWearableType = function isWearableType2(_ref6) {
      var type = _ref6.type;
      return type === DeviceTypes.Wearable;
    };
    var isConsoleType = function isConsoleType2(_ref7) {
      var type = _ref7.type;
      return type === DeviceTypes.Console;
    };
    var isEmbeddedType = function isEmbeddedType2(_ref8) {
      var type = _ref8.type;
      return type === DeviceTypes.Embedded;
    };
    var getMobileVendor = function getMobileVendor2(_ref9) {
      var vendor = _ref9.vendor;
      return setDefaults(vendor);
    };
    var getMobileModel = function getMobileModel2(_ref10) {
      var model = _ref10.model;
      return setDefaults(model);
    };
    var getDeviceType = function getDeviceType2(_ref11) {
      var type = _ref11.type;
      return setDefaults(type, "browser");
    };
    var isAndroidType = function isAndroidType2(_ref12) {
      var name = _ref12.name;
      return name === OsTypes.Android;
    };
    var isWindowsType = function isWindowsType2(_ref13) {
      var name = _ref13.name;
      return name === OsTypes.Windows;
    };
    var isMacOsType = function isMacOsType2(_ref14) {
      var name = _ref14.name;
      return name === OsTypes.MAC_OS;
    };
    var isWinPhoneType = function isWinPhoneType2(_ref15) {
      var name = _ref15.name;
      return name === OsTypes.WindowsPhone;
    };
    var isIOSType = function isIOSType2(_ref16) {
      var name = _ref16.name;
      return name === OsTypes.IOS;
    };
    var getOsVersion = function getOsVersion2(_ref17) {
      var version = _ref17.version;
      return setDefaults(version);
    };
    var getOsName = function getOsName2(_ref18) {
      var name = _ref18.name;
      return setDefaults(name);
    };
    var isChromeType = function isChromeType2(_ref19) {
      var name = _ref19.name;
      return name === BrowserTypes.Chrome;
    };
    var isFirefoxType = function isFirefoxType2(_ref20) {
      var name = _ref20.name;
      return name === BrowserTypes.Firefox;
    };
    var isChromiumType = function isChromiumType2(_ref21) {
      var name = _ref21.name;
      return name === BrowserTypes.Chromium;
    };
    var isEdgeType = function isEdgeType2(_ref22) {
      var name = _ref22.name;
      return name === BrowserTypes.Edge;
    };
    var isYandexType = function isYandexType2(_ref23) {
      var name = _ref23.name;
      return name === BrowserTypes.Yandex;
    };
    var isSafariType = function isSafariType2(_ref24) {
      var name = _ref24.name;
      return name === BrowserTypes.Safari || name === BrowserTypes.MobileSafari;
    };
    var isMobileSafariType = function isMobileSafariType2(_ref25) {
      var name = _ref25.name;
      return name === BrowserTypes.MobileSafari;
    };
    var isOperaType = function isOperaType2(_ref26) {
      var name = _ref26.name;
      return name === BrowserTypes.Opera;
    };
    var isIEType = function isIEType2(_ref27) {
      var name = _ref27.name;
      return name === BrowserTypes.InternetExplorer || name === BrowserTypes.Ie;
    };
    var isMIUIType = function isMIUIType2(_ref28) {
      var name = _ref28.name;
      return name === BrowserTypes.MIUI;
    };
    var isSamsungBrowserType = function isSamsungBrowserType2(_ref29) {
      var name = _ref29.name;
      return name === BrowserTypes.SamsungBrowser;
    };
    var getBrowserFullVersion = function getBrowserFullVersion2(_ref30) {
      var version = _ref30.version;
      return setDefaults(version);
    };
    var getBrowserVersion = function getBrowserVersion2(_ref31) {
      var major = _ref31.major;
      return setDefaults(major);
    };
    var getBrowserName = function getBrowserName2(_ref32) {
      var name = _ref32.name;
      return setDefaults(name);
    };
    var getEngineName = function getEngineName2(_ref33) {
      var name = _ref33.name;
      return setDefaults(name);
    };
    var getEngineVersion = function getEngineVersion2(_ref34) {
      var version = _ref34.version;
      return setDefaults(version);
    };
    var isElectronType = function isElectronType2() {
      var nav = getNavigatorInstance();
      var ua2 = nav && nav.userAgent && nav.userAgent.toLowerCase();
      return typeof ua2 === "string" ? /electron/.test(ua2) : false;
    };
    var isEdgeChromiumType = function isEdgeChromiumType2(ua2) {
      return typeof ua2 === "string" && ua2.indexOf("Edg/") !== -1;
    };
    var getIOS13 = function getIOS132() {
      var nav = getNavigatorInstance();
      return nav && (/iPad|iPhone|iPod/.test(nav.platform) || nav.platform === "MacIntel" && nav.maxTouchPoints > 1) && !window.MSStream;
    };
    var getIPad13 = function getIPad132() {
      return isIOS13Check("iPad");
    };
    var getIphone13 = function getIphone132() {
      return isIOS13Check("iPhone");
    };
    var getIPod13 = function getIPod132() {
      return isIOS13Check("iPod");
    };
    var getUseragent = function getUseragent2(userAg) {
      return setDefaults(userAg);
    };
    function buildSelectorsObject(options) {
      var _ref = options ? options : UAHelper, device2 = _ref.device, browser2 = _ref.browser, os2 = _ref.os, engine2 = _ref.engine, ua2 = _ref.ua;
      return {
        isSmartTV: isSmartTVType(device2),
        isConsole: isConsoleType(device2),
        isWearable: isWearableType(device2),
        isEmbedded: isEmbeddedType(device2),
        isMobileSafari: isMobileSafariType(browser2) || getIPad13(),
        isChromium: isChromiumType(browser2),
        isMobile: isMobileAndTabletType(device2) || getIPad13(),
        isMobileOnly: isMobileType(device2),
        isTablet: isTabletType(device2) || getIPad13(),
        isBrowser: isBrowserType(device2),
        isDesktop: isBrowserType(device2),
        isAndroid: isAndroidType(os2),
        isWinPhone: isWinPhoneType(os2),
        isIOS: isIOSType(os2) || getIPad13(),
        isChrome: isChromeType(browser2),
        isFirefox: isFirefoxType(browser2),
        isSafari: isSafariType(browser2),
        isOpera: isOperaType(browser2),
        isIE: isIEType(browser2),
        osVersion: getOsVersion(os2),
        osName: getOsName(os2),
        fullBrowserVersion: getBrowserFullVersion(browser2),
        browserVersion: getBrowserVersion(browser2),
        browserName: getBrowserName(browser2),
        mobileVendor: getMobileVendor(device2),
        mobileModel: getMobileModel(device2),
        engineName: getEngineName(engine2),
        engineVersion: getEngineVersion(engine2),
        getUA: getUseragent(ua2),
        isEdge: isEdgeType(browser2) || isEdgeChromiumType(ua2),
        isYandex: isYandexType(browser2),
        deviceType: getDeviceType(device2),
        isIOS13: getIOS13(),
        isIPad13: getIPad13(),
        isIPhone13: getIphone13(),
        isIPod13: getIPod13(),
        isElectron: isElectronType(),
        isEdgeChromium: isEdgeChromiumType(ua2),
        isLegacyEdge: isEdgeType(browser2) && !isEdgeChromiumType(ua2),
        isWindows: isWindowsType(os2),
        isMacOs: isMacOsType(os2),
        isMIUI: isMIUIType(browser2),
        isSamsungBrowser: isSamsungBrowserType(browser2)
      };
    }
    var isSmartTV = isSmartTVType(device);
    var isConsole = isConsoleType(device);
    var isWearable = isWearableType(device);
    var isEmbedded = isEmbeddedType(device);
    var isMobileSafari = isMobileSafariType(browser) || getIPad13();
    var isChromium = isChromiumType(browser);
    var isMobile = isMobileAndTabletType(device) || getIPad13();
    var isMobileOnly = isMobileType(device);
    var isTablet = isTabletType(device) || getIPad13();
    var isBrowser = isBrowserType(device);
    var isDesktop = isBrowserType(device);
    var isAndroid = isAndroidType(os);
    var isWinPhone = isWinPhoneType(os);
    var isIOS = isIOSType(os) || getIPad13();
    var isChrome = isChromeType(browser);
    var isFirefox = isFirefoxType(browser);
    var isSafari = isSafariType(browser);
    var isOpera = isOperaType(browser);
    var isIE = isIEType(browser);
    var osVersion = getOsVersion(os);
    var osName = getOsName(os);
    var fullBrowserVersion = getBrowserFullVersion(browser);
    var browserVersion = getBrowserVersion(browser);
    var browserName = getBrowserName(browser);
    var mobileVendor = getMobileVendor(device);
    var mobileModel = getMobileModel(device);
    var engineName = getEngineName(engine);
    var engineVersion = getEngineVersion(engine);
    var getUA = getUseragent(ua);
    var isEdge = isEdgeType(browser) || isEdgeChromiumType(ua);
    var isYandex = isYandexType(browser);
    var deviceType = getDeviceType(device);
    var isIOS13 = getIOS13();
    var isIPad13 = getIPad13();
    var isIPhone13 = getIphone13();
    var isIPod13 = getIPod13();
    var isElectron = isElectronType();
    var isEdgeChromium = isEdgeChromiumType(ua);
    var isLegacyEdge = isEdgeType(browser) && !isEdgeChromiumType(ua);
    var isWindows = isWindowsType(os);
    var isMacOs = isMacOsType(os);
    var isMIUI = isMIUIType(browser);
    var isSamsungBrowser = isSamsungBrowserType(browser);
    var getSelectorsByUserAgent = function getSelectorsByUserAgent2(userAgent) {
      if (!userAgent || typeof userAgent !== "string") {
        console.error("No valid user agent string was provided");
        return;
      }
      var _UAHelper$parseUserAg = parseUserAgent(userAgent), device2 = _UAHelper$parseUserAg.device, browser2 = _UAHelper$parseUserAg.browser, os2 = _UAHelper$parseUserAg.os, engine2 = _UAHelper$parseUserAg.engine, ua2 = _UAHelper$parseUserAg.ua;
      return buildSelectorsObject({
        device: device2,
        browser: browser2,
        os: os2,
        engine: engine2,
        ua: ua2
      });
    };
    var AndroidView = function AndroidView2(_ref) {
      var renderWithFragment = _ref.renderWithFragment, children = _ref.children, props = _objectWithoutProperties(_ref, ["renderWithFragment", "children"]);
      return isAndroid ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var BrowserView2 = function BrowserView3(_ref2) {
      var renderWithFragment = _ref2.renderWithFragment, children = _ref2.children, props = _objectWithoutProperties(_ref2, ["renderWithFragment", "children"]);
      return isBrowser ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var IEView = function IEView2(_ref3) {
      var renderWithFragment = _ref3.renderWithFragment, children = _ref3.children, props = _objectWithoutProperties(_ref3, ["renderWithFragment", "children"]);
      return isIE ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var IOSView = function IOSView2(_ref4) {
      var renderWithFragment = _ref4.renderWithFragment, children = _ref4.children, props = _objectWithoutProperties(_ref4, ["renderWithFragment", "children"]);
      return isIOS ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var MobileView2 = function MobileView3(_ref5) {
      var renderWithFragment = _ref5.renderWithFragment, children = _ref5.children, props = _objectWithoutProperties(_ref5, ["renderWithFragment", "children"]);
      return isMobile ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var TabletView = function TabletView2(_ref6) {
      var renderWithFragment = _ref6.renderWithFragment, children = _ref6.children, props = _objectWithoutProperties(_ref6, ["renderWithFragment", "children"]);
      return isTablet ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var WinPhoneView = function WinPhoneView2(_ref7) {
      var renderWithFragment = _ref7.renderWithFragment, children = _ref7.children, props = _objectWithoutProperties(_ref7, ["renderWithFragment", "children"]);
      return isWinPhone ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var MobileOnlyView = function MobileOnlyView2(_ref8) {
      var renderWithFragment = _ref8.renderWithFragment, children = _ref8.children, viewClassName = _ref8.viewClassName, style = _ref8.style, props = _objectWithoutProperties(_ref8, ["renderWithFragment", "children", "viewClassName", "style"]);
      return isMobileOnly ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var SmartTVView = function SmartTVView2(_ref9) {
      var renderWithFragment = _ref9.renderWithFragment, children = _ref9.children, props = _objectWithoutProperties(_ref9, ["renderWithFragment", "children"]);
      return isSmartTV ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var ConsoleView = function ConsoleView2(_ref10) {
      var renderWithFragment = _ref10.renderWithFragment, children = _ref10.children, props = _objectWithoutProperties(_ref10, ["renderWithFragment", "children"]);
      return isConsole ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var WearableView = function WearableView2(_ref11) {
      var renderWithFragment = _ref11.renderWithFragment, children = _ref11.children, props = _objectWithoutProperties(_ref11, ["renderWithFragment", "children"]);
      return isWearable ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    var CustomView = function CustomView2(_ref12) {
      var renderWithFragment = _ref12.renderWithFragment, children = _ref12.children, viewClassName = _ref12.viewClassName, style = _ref12.style, condition = _ref12.condition, props = _objectWithoutProperties(_ref12, ["renderWithFragment", "children", "viewClassName", "style", "condition"]);
      return condition ? renderWithFragment ? React__default.createElement(React2.Fragment, null, children) : React__default.createElement("div", props, children) : null;
    };
    function withOrientationChange(WrappedComponent) {
      return /* @__PURE__ */ function(_React$Component) {
        _inherits(_class, _React$Component);
        function _class(props) {
          var _this;
          _classCallCheck(this, _class);
          _this = _possibleConstructorReturn(this, _getPrototypeOf(_class).call(this, props));
          _this.isEventListenerAdded = false;
          _this.handleOrientationChange = _this.handleOrientationChange.bind(_assertThisInitialized(_this));
          _this.onOrientationChange = _this.onOrientationChange.bind(_assertThisInitialized(_this));
          _this.onPageLoad = _this.onPageLoad.bind(_assertThisInitialized(_this));
          _this.state = {
            isLandscape: false,
            isPortrait: false
          };
          return _this;
        }
        _createClass(_class, [{
          key: "handleOrientationChange",
          value: function handleOrientationChange() {
            if (!this.isEventListenerAdded) {
              this.isEventListenerAdded = true;
            }
            var orientation = window.innerWidth > window.innerHeight ? 90 : 0;
            this.setState({
              isPortrait: orientation === 0,
              isLandscape: orientation === 90
            });
          }
        }, {
          key: "onOrientationChange",
          value: function onOrientationChange() {
            this.handleOrientationChange();
          }
        }, {
          key: "onPageLoad",
          value: function onPageLoad() {
            this.handleOrientationChange();
          }
        }, {
          key: "componentDidMount",
          value: function componentDidMount() {
            if ((typeof window === "undefined" ? "undefined" : _typeof2(window)) !== void 0 && isMobile) {
              if (!this.isEventListenerAdded) {
                this.handleOrientationChange();
                window.addEventListener("load", this.onPageLoad, false);
              } else {
                window.removeEventListener("load", this.onPageLoad, false);
              }
              window.addEventListener("resize", this.onOrientationChange, false);
            }
          }
        }, {
          key: "componentWillUnmount",
          value: function componentWillUnmount() {
            window.removeEventListener("resize", this.onOrientationChange, false);
          }
        }, {
          key: "render",
          value: function render() {
            return React__default.createElement(WrappedComponent, _extends({}, this.props, {
              isLandscape: this.state.isLandscape,
              isPortrait: this.state.isPortrait
            }));
          }
        }]);
        return _class;
      }(React__default.Component);
    }
    function useMobileOrientation() {
      var _useState = React2.useState(function() {
        var orientation = window.innerWidth > window.innerHeight ? 90 : 0;
        return {
          isPortrait: orientation === 0,
          isLandscape: orientation === 90,
          orientation: orientation === 0 ? "portrait" : "landscape"
        };
      }), _useState2 = _slicedToArray(_useState, 2), state = _useState2[0], setState = _useState2[1];
      var handleOrientationChange = React2.useCallback(function() {
        var orientation = window.innerWidth > window.innerHeight ? 90 : 0;
        var next = {
          isPortrait: orientation === 0,
          isLandscape: orientation === 90,
          orientation: orientation === 0 ? "portrait" : "landscape"
        };
        state.orientation !== next.orientation && setState(next);
      }, [state.orientation]);
      React2.useEffect(function() {
        if ((typeof window === "undefined" ? "undefined" : _typeof2(window)) !== void 0 && isMobile) {
          handleOrientationChange();
          window.addEventListener("load", handleOrientationChange, false);
          window.addEventListener("resize", handleOrientationChange, false);
        }
        return function() {
          window.removeEventListener("resize", handleOrientationChange, false);
          window.removeEventListener("load", handleOrientationChange, false);
        };
      }, [handleOrientationChange]);
      return state;
    }
    function useDeviceData(userAgent) {
      var hookUserAgent = userAgent ? userAgent : window.navigator.userAgent;
      return parseUserAgent(hookUserAgent);
    }
    function useDeviceSelectors(userAgent) {
      var hookUserAgent = userAgent ? userAgent : window.navigator.userAgent;
      var deviceData = useDeviceData(hookUserAgent);
      var selectors = buildSelectorsObject(deviceData);
      return [selectors, deviceData];
    }
    exports.AndroidView = AndroidView;
    exports.BrowserTypes = BrowserTypes;
    exports.BrowserView = BrowserView2;
    exports.ConsoleView = ConsoleView;
    exports.CustomView = CustomView;
    exports.IEView = IEView;
    exports.IOSView = IOSView;
    exports.MobileOnlyView = MobileOnlyView;
    exports.MobileView = MobileView2;
    exports.OsTypes = OsTypes;
    exports.SmartTVView = SmartTVView;
    exports.TabletView = TabletView;
    exports.WearableView = WearableView;
    exports.WinPhoneView = WinPhoneView;
    exports.browserName = browserName;
    exports.browserVersion = browserVersion;
    exports.deviceDetect = deviceDetect;
    exports.deviceType = deviceType;
    exports.engineName = engineName;
    exports.engineVersion = engineVersion;
    exports.fullBrowserVersion = fullBrowserVersion;
    exports.getSelectorsByUserAgent = getSelectorsByUserAgent;
    exports.getUA = getUA;
    exports.isAndroid = isAndroid;
    exports.isBrowser = isBrowser;
    exports.isChrome = isChrome;
    exports.isChromium = isChromium;
    exports.isConsole = isConsole;
    exports.isDesktop = isDesktop;
    exports.isEdge = isEdge;
    exports.isEdgeChromium = isEdgeChromium;
    exports.isElectron = isElectron;
    exports.isEmbedded = isEmbedded;
    exports.isFirefox = isFirefox;
    exports.isIE = isIE;
    exports.isIOS = isIOS;
    exports.isIOS13 = isIOS13;
    exports.isIPad13 = isIPad13;
    exports.isIPhone13 = isIPhone13;
    exports.isIPod13 = isIPod13;
    exports.isLegacyEdge = isLegacyEdge;
    exports.isMIUI = isMIUI;
    exports.isMacOs = isMacOs;
    exports.isMobile = isMobile;
    exports.isMobileOnly = isMobileOnly;
    exports.isMobileSafari = isMobileSafari;
    exports.isOpera = isOpera;
    exports.isSafari = isSafari;
    exports.isSamsungBrowser = isSamsungBrowser;
    exports.isSmartTV = isSmartTV;
    exports.isTablet = isTablet;
    exports.isWearable = isWearable;
    exports.isWinPhone = isWinPhone;
    exports.isWindows = isWindows;
    exports.isYandex = isYandex;
    exports.mobileModel = mobileModel;
    exports.mobileVendor = mobileVendor;
    exports.osName = osName;
    exports.osVersion = osVersion;
    exports.parseUserAgent = parseUserAgent;
    exports.setUserAgent = setUserAgent;
    exports.useDeviceData = useDeviceData;
    exports.useDeviceSelectors = useDeviceSelectors;
    exports.useMobileOrientation = useMobileOrientation;
    exports.withOrientationChange = withOrientationChange;
  }
});

// node_modules/@mui/icons-material/FiberManualRecord.js
var require_FiberManualRecord = __commonJS({
  "node_modules/@mui/icons-material/FiberManualRecord.js"(exports) {
    "use strict";
    var _interopRequireDefault = require_interopRequireDefault();
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var _createSvgIcon = _interopRequireDefault(require_createSvgIcon());
    var _jsxRuntime = require_jsx_runtime();
    var _default = (0, _createSvgIcon.default)(/* @__PURE__ */ (0, _jsxRuntime.jsx)("circle", {
      cx: "12",
      cy: "12",
      r: "8"
    }), "FiberManualRecord");
    exports.default = _default;
  }
});

// node_modules/redux/es/redux.js
var $$observable = function() {
  return typeof Symbol === "function" && Symbol.observable || "@@observable";
}();
var randomString = function randomString2() {
  return Math.random().toString(36).substring(7).split("").join(".");
};
var ActionTypes = {
  INIT: "@@redux/INIT" + randomString(),
  REPLACE: "@@redux/REPLACE" + randomString(),
  PROBE_UNKNOWN_ACTION: function PROBE_UNKNOWN_ACTION() {
    return "@@redux/PROBE_UNKNOWN_ACTION" + randomString();
  }
};
function isPlainObject(obj) {
  if (typeof obj !== "object" || obj === null)
    return false;
  var proto = obj;
  while (Object.getPrototypeOf(proto) !== null) {
    proto = Object.getPrototypeOf(proto);
  }
  return Object.getPrototypeOf(obj) === proto;
}
function miniKindOf(val) {
  if (val === void 0)
    return "undefined";
  if (val === null)
    return "null";
  var type = typeof val;
  switch (type) {
    case "boolean":
    case "string":
    case "number":
    case "symbol":
    case "function": {
      return type;
    }
  }
  if (Array.isArray(val))
    return "array";
  if (isDate(val))
    return "date";
  if (isError(val))
    return "error";
  var constructorName = ctorName(val);
  switch (constructorName) {
    case "Symbol":
    case "Promise":
    case "WeakMap":
    case "WeakSet":
    case "Map":
    case "Set":
      return constructorName;
  }
  return type.slice(8, -1).toLowerCase().replace(/\s/g, "");
}
function ctorName(val) {
  return typeof val.constructor === "function" ? val.constructor.name : null;
}
function isError(val) {
  return val instanceof Error || typeof val.message === "string" && val.constructor && typeof val.constructor.stackTraceLimit === "number";
}
function isDate(val) {
  if (val instanceof Date)
    return true;
  return typeof val.toDateString === "function" && typeof val.getDate === "function" && typeof val.setDate === "function";
}
function kindOf(val) {
  var typeOfVal = typeof val;
  if (true) {
    typeOfVal = miniKindOf(val);
  }
  return typeOfVal;
}
function createStore(reducer2, preloadedState, enhancer) {
  var _ref2;
  if (typeof preloadedState === "function" && typeof enhancer === "function" || typeof enhancer === "function" && typeof arguments[3] === "function") {
    throw new Error(false ? formatProdErrorMessage(0) : "It looks like you are passing several store enhancers to createStore(). This is not supported. Instead, compose them together to a single function. See https://redux.js.org/tutorials/fundamentals/part-4-store#creating-a-store-with-enhancers for an example.");
  }
  if (typeof preloadedState === "function" && typeof enhancer === "undefined") {
    enhancer = preloadedState;
    preloadedState = void 0;
  }
  if (typeof enhancer !== "undefined") {
    if (typeof enhancer !== "function") {
      throw new Error(false ? formatProdErrorMessage(1) : "Expected the enhancer to be a function. Instead, received: '" + kindOf(enhancer) + "'");
    }
    return enhancer(createStore)(reducer2, preloadedState);
  }
  if (typeof reducer2 !== "function") {
    throw new Error(false ? formatProdErrorMessage(2) : "Expected the root reducer to be a function. Instead, received: '" + kindOf(reducer2) + "'");
  }
  var currentReducer = reducer2;
  var currentState = preloadedState;
  var currentListeners = [];
  var nextListeners = currentListeners;
  var isDispatching = false;
  function ensureCanMutateNextListeners() {
    if (nextListeners === currentListeners) {
      nextListeners = currentListeners.slice();
    }
  }
  function getState() {
    if (isDispatching) {
      throw new Error(false ? formatProdErrorMessage(3) : "You may not call store.getState() while the reducer is executing. The reducer has already received the state as an argument. Pass it down from the top reducer instead of reading it from the store.");
    }
    return currentState;
  }
  function subscribe(listener) {
    if (typeof listener !== "function") {
      throw new Error(false ? formatProdErrorMessage(4) : "Expected the listener to be a function. Instead, received: '" + kindOf(listener) + "'");
    }
    if (isDispatching) {
      throw new Error(false ? formatProdErrorMessage(5) : "You may not call store.subscribe() while the reducer is executing. If you would like to be notified after the store has been updated, subscribe from a component and invoke store.getState() in the callback to access the latest state. See https://redux.js.org/api/store#subscribelistener for more details.");
    }
    var isSubscribed = true;
    ensureCanMutateNextListeners();
    nextListeners.push(listener);
    return function unsubscribe() {
      if (!isSubscribed) {
        return;
      }
      if (isDispatching) {
        throw new Error(false ? formatProdErrorMessage(6) : "You may not unsubscribe from a store listener while the reducer is executing. See https://redux.js.org/api/store#subscribelistener for more details.");
      }
      isSubscribed = false;
      ensureCanMutateNextListeners();
      var index = nextListeners.indexOf(listener);
      nextListeners.splice(index, 1);
      currentListeners = null;
    };
  }
  function dispatch(action) {
    if (!isPlainObject(action)) {
      throw new Error(false ? formatProdErrorMessage(7) : "Actions must be plain objects. Instead, the actual type was: '" + kindOf(action) + "'. You may need to add middleware to your store setup to handle dispatching other values, such as 'redux-thunk' to handle dispatching functions. See https://redux.js.org/tutorials/fundamentals/part-4-store#middleware and https://redux.js.org/tutorials/fundamentals/part-6-async-logic#using-the-redux-thunk-middleware for examples.");
    }
    if (typeof action.type === "undefined") {
      throw new Error(false ? formatProdErrorMessage(8) : 'Actions may not have an undefined "type" property. You may have misspelled an action type string constant.');
    }
    if (isDispatching) {
      throw new Error(false ? formatProdErrorMessage(9) : "Reducers may not dispatch actions.");
    }
    try {
      isDispatching = true;
      currentState = currentReducer(currentState, action);
    } finally {
      isDispatching = false;
    }
    var listeners = currentListeners = nextListeners;
    for (var i = 0; i < listeners.length; i++) {
      var listener = listeners[i];
      listener();
    }
    return action;
  }
  function replaceReducer(nextReducer) {
    if (typeof nextReducer !== "function") {
      throw new Error(false ? formatProdErrorMessage(10) : "Expected the nextReducer to be a function. Instead, received: '" + kindOf(nextReducer));
    }
    currentReducer = nextReducer;
    dispatch({
      type: ActionTypes.REPLACE
    });
  }
  function observable() {
    var _ref;
    var outerSubscribe = subscribe;
    return _ref = {
      /**
       * The minimal observable subscription method.
       * @param {Object} observer Any object that can be used as an observer.
       * The observer object should have a `next` method.
       * @returns {subscription} An object with an `unsubscribe` method that can
       * be used to unsubscribe the observable from the store, and prevent further
       * emission of values from the observable.
       */
      subscribe: function subscribe2(observer) {
        if (typeof observer !== "object" || observer === null) {
          throw new Error(false ? formatProdErrorMessage(11) : "Expected the observer to be an object. Instead, received: '" + kindOf(observer) + "'");
        }
        function observeState() {
          if (observer.next) {
            observer.next(getState());
          }
        }
        observeState();
        var unsubscribe = outerSubscribe(observeState);
        return {
          unsubscribe
        };
      }
    }, _ref[$$observable] = function() {
      return this;
    }, _ref;
  }
  dispatch({
    type: ActionTypes.INIT
  });
  return _ref2 = {
    dispatch,
    subscribe,
    getState,
    replaceReducer
  }, _ref2[$$observable] = observable, _ref2;
}
function warning(message) {
  if (typeof console !== "undefined" && typeof console.error === "function") {
    console.error(message);
  }
  try {
    throw new Error(message);
  } catch (e) {
  }
}
function getUnexpectedStateShapeWarningMessage(inputState, reducers, action, unexpectedKeyCache) {
  var reducerKeys = Object.keys(reducers);
  var argumentName = action && action.type === ActionTypes.INIT ? "preloadedState argument passed to createStore" : "previous state received by the reducer";
  if (reducerKeys.length === 0) {
    return "Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.";
  }
  if (!isPlainObject(inputState)) {
    return "The " + argumentName + ' has unexpected type of "' + kindOf(inputState) + '". Expected argument to be an object with the following ' + ('keys: "' + reducerKeys.join('", "') + '"');
  }
  var unexpectedKeys = Object.keys(inputState).filter(function(key) {
    return !reducers.hasOwnProperty(key) && !unexpectedKeyCache[key];
  });
  unexpectedKeys.forEach(function(key) {
    unexpectedKeyCache[key] = true;
  });
  if (action && action.type === ActionTypes.REPLACE)
    return;
  if (unexpectedKeys.length > 0) {
    return "Unexpected " + (unexpectedKeys.length > 1 ? "keys" : "key") + " " + ('"' + unexpectedKeys.join('", "') + '" found in ' + argumentName + ". ") + "Expected to find one of the known reducer keys instead: " + ('"' + reducerKeys.join('", "') + '". Unexpected keys will be ignored.');
  }
}
function assertReducerShape(reducers) {
  Object.keys(reducers).forEach(function(key) {
    var reducer2 = reducers[key];
    var initialState2 = reducer2(void 0, {
      type: ActionTypes.INIT
    });
    if (typeof initialState2 === "undefined") {
      throw new Error(false ? formatProdErrorMessage(12) : 'The slice reducer for key "' + key + `" returned undefined during initialization. If the state passed to the reducer is undefined, you must explicitly return the initial state. The initial state may not be undefined. If you don't want to set a value for this reducer, you can use null instead of undefined.`);
    }
    if (typeof reducer2(void 0, {
      type: ActionTypes.PROBE_UNKNOWN_ACTION()
    }) === "undefined") {
      throw new Error(false ? formatProdErrorMessage(13) : 'The slice reducer for key "' + key + '" returned undefined when probed with a random type. ' + ("Don't try to handle '" + ActionTypes.INIT + `' or other actions in "redux/*" `) + "namespace. They are considered private. Instead, you must return the current state for any unknown actions, unless it is undefined, in which case you must return the initial state, regardless of the action type. The initial state may not be undefined, but can be null.");
    }
  });
}
function combineReducers(reducers) {
  var reducerKeys = Object.keys(reducers);
  var finalReducers = {};
  for (var i = 0; i < reducerKeys.length; i++) {
    var key = reducerKeys[i];
    if (true) {
      if (typeof reducers[key] === "undefined") {
        warning('No reducer provided for key "' + key + '"');
      }
    }
    if (typeof reducers[key] === "function") {
      finalReducers[key] = reducers[key];
    }
  }
  var finalReducerKeys = Object.keys(finalReducers);
  var unexpectedKeyCache;
  if (true) {
    unexpectedKeyCache = {};
  }
  var shapeAssertionError;
  try {
    assertReducerShape(finalReducers);
  } catch (e) {
    shapeAssertionError = e;
  }
  return function combination(state, action) {
    if (state === void 0) {
      state = {};
    }
    if (shapeAssertionError) {
      throw shapeAssertionError;
    }
    if (true) {
      var warningMessage = getUnexpectedStateShapeWarningMessage(state, finalReducers, action, unexpectedKeyCache);
      if (warningMessage) {
        warning(warningMessage);
      }
    }
    var hasChanged = false;
    var nextState = {};
    for (var _i = 0; _i < finalReducerKeys.length; _i++) {
      var _key = finalReducerKeys[_i];
      var reducer2 = finalReducers[_key];
      var previousStateForKey = state[_key];
      var nextStateForKey = reducer2(previousStateForKey, action);
      if (typeof nextStateForKey === "undefined") {
        var actionType = action && action.type;
        throw new Error(false ? formatProdErrorMessage(14) : "When called with an action of type " + (actionType ? '"' + String(actionType) + '"' : "(unknown type)") + ', the slice reducer for key "' + _key + '" returned undefined. To ignore an action, you must explicitly return the previous state. If you want this reducer to hold no value, you can return null instead of undefined.');
      }
      nextState[_key] = nextStateForKey;
      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
    }
    hasChanged = hasChanged || finalReducerKeys.length !== Object.keys(state).length;
    return hasChanged ? nextState : state;
  };
}

// config.js
var config = {
  // basename: only at build time to set, and Don't add '/' at end off BASENAME for breadcrumbs, also Don't put only '/' use blank('') instead,
  // like '/berry-material-react/react/default'
  basename: "/free",
  defaultPath: "/dashboard/default",
  fontFamily: `'Roboto', sans-serif`,
  borderRadius: 12
};
var config_default = config;

// app/store/actions.js
var SET_MENU = "@customization/SET_MENU";
var MENU_OPEN = "@customization/MENU_OPEN";
var SET_FONT_FAMILY = "@customization/SET_FONT_FAMILY";
var SET_BORDER_RADIUS = "@customization/SET_BORDER_RADIUS";

// app/store/customizationReducer.js
var initialState = {
  isOpen: [],
  // for active default menu
  defaultId: "default",
  fontFamily: config_default.fontFamily,
  borderRadius: config_default.borderRadius,
  opened: true
};
var customizationReducer = (state = initialState, action) => {
  let id;
  switch (action.type) {
    case MENU_OPEN:
      id = action.id;
      return {
        ...state,
        isOpen: [id]
      };
    case SET_MENU:
      return {
        ...state,
        opened: action.opened
      };
    case SET_FONT_FAMILY:
      return {
        ...state,
        fontFamily: action.fontFamily
      };
    case SET_BORDER_RADIUS:
      return {
        ...state,
        borderRadius: action.borderRadius
      };
    default:
      return state;
  }
};
var customizationReducer_default = customizationReducer;

// app/store/reducer.js
var reducer = combineReducers({
  customization: customizationReducer_default
});
var reducer_default = reducer;

// app/store/index.js
var store = createStore(reducer_default);

// app/styles/style.css
var style_default = "/build/_assets/style-JVZ3FOII.css";

// app/themes/compStyleOverride.js
function componentStyleOverrides(theme2) {
  const bgColor = theme2.colors?.grey50;
  return {
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: "4px"
        }
      }
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0
      },
      styleOverrides: {
        root: {
          backgroundImage: "none"
        },
        rounded: {
          borderRadius: `${theme2?.customization?.borderRadius}px`
        }
      }
    },
    MuiCardHeader: {
      styleOverrides: {
        root: {
          color: theme2.colors?.textDark,
          padding: "24px"
        },
        title: {
          fontSize: "1.125rem"
        }
      }
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: "24px"
        }
      }
    },
    MuiCardActions: {
      styleOverrides: {
        root: {
          padding: "24px"
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          color: theme2.darkTextPrimary,
          paddingTop: "10px",
          paddingBottom: "10px",
          "&.Mui-selected": {
            color: theme2.menuSelected,
            backgroundColor: theme2.menuSelectedBack,
            "&:hover": {
              backgroundColor: theme2.menuSelectedBack
            },
            "& .MuiListItemIcon-root": {
              color: theme2.menuSelected
            }
          },
          "&:hover": {
            backgroundColor: theme2.menuSelectedBack,
            color: theme2.menuSelected,
            "& .MuiListItemIcon-root": {
              color: theme2.menuSelected
            }
          }
        }
      }
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          color: theme2.darkTextPrimary,
          minWidth: "36px"
        }
      }
    },
    MuiListItemText: {
      styleOverrides: {
        primary: {
          color: theme2.textDark
        }
      }
    },
    MuiInputBase: {
      styleOverrides: {
        input: {
          color: theme2.textDark,
          "&::placeholder": {
            color: theme2.darkTextSecondary,
            fontSize: "0.875rem"
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          background: bgColor,
          borderRadius: `${theme2?.customization?.borderRadius}px`,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: theme2.colors?.grey400
          },
          "&:hover $notchedOutline": {
            borderColor: theme2.colors?.primaryLight
          },
          "&.MuiInputBase-multiline": {
            padding: 1
          }
        },
        input: {
          fontWeight: 500,
          background: bgColor,
          padding: "15.5px 14px",
          borderRadius: `${theme2?.customization?.borderRadius}px`,
          "&.MuiInputBase-inputSizeSmall": {
            padding: "10px 14px",
            "&.MuiInputBase-inputAdornedStart": {
              paddingLeft: 0
            }
          }
        },
        inputAdornedStart: {
          paddingLeft: 4
        },
        notchedOutline: {
          borderRadius: `${theme2?.customization?.borderRadius}px`
        }
      }
    },
    MuiSlider: {
      styleOverrides: {
        root: {
          "&.Mui-disabled": {
            color: theme2.colors?.grey300
          }
        },
        mark: {
          backgroundColor: theme2.paper,
          width: "4px"
        },
        valueLabel: {
          color: theme2?.colors?.primaryLight
        }
      }
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: theme2.divider,
          opacity: 1
        }
      }
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          color: theme2.colors?.primaryDark,
          background: theme2.colors?.primary200
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          "&.MuiChip-deletable .MuiChip-deleteIcon": {
            color: "inherit"
          }
        }
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          color: theme2.paper,
          background: theme2.colors?.grey700
        }
      }
    }
  };
}

// app/themes/palette.js
function themePalette(theme2) {
  return {
    mode: theme2?.customization?.navType,
    common: {
      black: theme2.colors?.darkPaper
    },
    primary: {
      light: theme2.colors?.primaryLight,
      main: theme2.colors?.primaryMain,
      dark: theme2.colors?.primaryDark,
      200: theme2.colors?.primary200,
      800: theme2.colors?.primary800
    },
    secondary: {
      light: theme2.colors?.secondaryLight,
      main: theme2.colors?.secondaryMain,
      dark: theme2.colors?.secondaryDark,
      200: theme2.colors?.secondary200,
      800: theme2.colors?.secondary800
    },
    error: {
      light: theme2.colors?.errorLight,
      main: theme2.colors?.errorMain,
      dark: theme2.colors?.errorDark
    },
    orange: {
      light: theme2.colors?.orangeLight,
      main: theme2.colors?.orangeMain,
      dark: theme2.colors?.orangeDark
    },
    warning: {
      light: theme2.colors?.warningLight,
      main: theme2.colors?.warningMain,
      dark: theme2.colors?.warningDark
    },
    success: {
      light: theme2.colors?.successLight,
      200: theme2.colors?.success200,
      main: theme2.colors?.successMain,
      dark: theme2.colors?.successDark
    },
    grey: {
      50: theme2.colors?.grey50,
      100: theme2.colors?.grey100,
      500: theme2.darkTextSecondary,
      600: theme2.heading,
      700: theme2.darkTextPrimary,
      900: theme2.textDark
    },
    dark: {
      light: theme2.colors?.darkTextPrimary,
      main: theme2.colors?.darkLevel1,
      dark: theme2.colors?.darkLevel2,
      800: theme2.colors?.darkBackground,
      900: theme2.colors?.darkPaper
    },
    text: {
      primary: theme2.darkTextPrimary,
      secondary: theme2.darkTextSecondary,
      dark: theme2.textDark,
      hint: theme2.colors?.grey100
    },
    background: {
      paper: theme2.paper,
      default: theme2.backgroundDefault
    }
  };
}

// app/themes/typography.js
function themeTypography(theme2) {
  return {
    fontFamily: theme2?.customization?.fontFamily,
    h6: {
      fontWeight: 500,
      color: theme2.heading,
      fontSize: "0.75rem"
    },
    h5: {
      fontSize: "0.875rem",
      color: theme2.heading,
      fontWeight: 500
    },
    h4: {
      fontSize: "1rem",
      color: theme2.heading,
      fontWeight: 600
    },
    h3: {
      fontSize: "1.25rem",
      color: theme2.heading,
      fontWeight: 600
    },
    h2: {
      fontSize: "1.5rem",
      color: theme2.heading,
      fontWeight: 700
    },
    h1: {
      fontSize: "2.125rem",
      color: theme2.heading,
      fontWeight: 700
    },
    subtitle1: {
      fontSize: "0.875rem",
      fontWeight: 500,
      color: theme2.textDark
    },
    subtitle2: {
      fontSize: "0.75rem",
      fontWeight: 400,
      color: theme2.darkTextSecondary
    },
    caption: {
      fontSize: "0.75rem",
      color: theme2.darkTextSecondary,
      fontWeight: 400
    },
    body1: {
      fontSize: "0.875rem",
      fontWeight: 400,
      lineHeight: "1.334em"
    },
    body2: {
      letterSpacing: "0em",
      fontWeight: 400,
      lineHeight: "1.5em",
      color: theme2.darkTextPrimary
    },
    button: {
      textTransform: "capitalize"
    },
    customInput: {
      marginTop: 1,
      marginBottom: 1,
      "& > label": {
        top: 23,
        left: 0,
        color: theme2.grey500,
        '&[data-shrink="false"]': {
          top: 5
        }
      },
      "& > div > input": {
        padding: "30.5px 14px 11.5px !important"
      },
      "& legend": {
        display: "none"
      },
      "& fieldset": {
        top: 0
      }
    },
    mainContent: {
      backgroundColor: theme2.background,
      width: "100%",
      minHeight: "calc(100vh - 88px)",
      flexGrow: 1,
      padding: "20px",
      marginTop: "88px",
      marginRight: "20px",
      borderRadius: `${theme2?.customization?.borderRadius}px`
    },
    menuCaption: {
      fontSize: "0.875rem",
      fontWeight: 500,
      color: theme2.heading,
      padding: "6px",
      textTransform: "capitalize",
      marginTop: "10px"
    },
    subMenuCaption: {
      fontSize: "0.6875rem",
      fontWeight: 500,
      color: theme2.darkTextSecondary,
      textTransform: "capitalize"
    },
    commonAvatar: {
      cursor: "pointer",
      borderRadius: "8px"
    },
    smallAvatar: {
      width: "22px",
      height: "22px",
      fontSize: "1rem"
    },
    mediumAvatar: {
      width: "34px",
      height: "34px",
      fontSize: "1.2rem"
    },
    largeAvatar: {
      width: "44px",
      height: "44px",
      fontSize: "1.5rem"
    }
  };
}

// app/themes/index.js
var theme = (customization) => {
  const color = {
    paper: "#ffffff",
    primaryLight: "#eef2f6",
    primary200: "#90caf9",
    primaryMain: "#2196f3",
    primaryDark: "#1e88e5",
    primary800: "#1565c0",
    secondaryLight: "#ede7f6",
    secondary200: "#b39ddb",
    secondaryMain: "#673ab7",
    secondaryDark: "#5e35b1",
    secondary800: "#4527a0",
    successLight: "#b9f6ca",
    success200: "#69f0ae",
    successMain: "#00e676",
    successDark: "#00c853",
    errorLight: "#ef9a9a",
    errorMain: "#f44336",
    errorDark: "#c62828",
    orangeLight: "#fbe9e7",
    orangeMain: "#ffab91",
    orangeDark: "#d84315",
    warningLight: "#fff8e1",
    warningMain: "#ffe57f",
    warningDark: "#ffc107",
    grey50: "#F8FAFC",
    grey100: "#EEF2F6",
    grey200: "#E3E8EF",
    grey300: "#CDD5DF",
    grey500: "#697586",
    grey600: "#4B5565",
    grey700: "#364152",
    grey900: "#121926",
    darkPaper: "#111936",
    darkBackground: "#1a223f",
    darkLevel1: "#29314f",
    darkLevel2: "#212946",
    darkTextTitle: "#d7dcec",
    darkTextPrimary: "#bdc8f0",
    darkTextSecondary: "#8492c4",
    darkPrimaryLight: "#eef2f6",
    darkPrimaryMain: "#2196f3",
    darkPrimaryDark: "#1e88e5",
    darkPrimary200: "#90caf9",
    darkPrimary800: "#1565c0",
    darkSecondaryLight: "#d1c4e9",
    darkSecondaryMain: "#7c4dff",
    darkSecondaryDark: "#651fff",
    darkSecondary200: "#b39ddb",
    darkSecondary800: "#6200ea"
  };
  const themeOption = {
    colors: color,
    heading: color.grey900,
    paper: color.paper,
    backgroundDefault: color.paper,
    background: color.primaryLight,
    darkTextPrimary: color.grey700,
    darkTextSecondary: color.grey500,
    textDark: color.grey900,
    menuSelected: color.secondaryDark,
    menuSelectedBack: color.secondaryLight,
    divider: color.grey200,
    customization
  };
  const themeOptions = {
    direction: "ltr",
    palette: themePalette(themeOption),
    mixins: {
      toolbar: {
        minHeight: "48px",
        padding: "16px",
        "@media (min-width: 600px)": {
          minHeight: "48px"
        }
      }
    },
    typography: themeTypography(themeOption)
  };
  const themes = createTheme_default(themeOptions);
  themes.components = componentStyleOverrides(themeOption);
  return themes;
};
var themes_default = theme;

// app/layout/NavigationScroll.js
var import_react = __toESM(require_react());
var import_prop_types = __toESM(require_prop_types());
var NavigationScroll = ({ children }) => {
  const location = useLocation();
  const { pathname } = location;
  (0, import_react.useEffect)(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }, [pathname]);
  return children || null;
};
NavigationScroll.propTypes = {
  children: import_prop_types.default.node
};
var NavigationScroll_default = NavigationScroll;

// node_modules/@tabler/icons-react/dist/esm/createReactComponent.js
var import_react3 = __toESM(require_react());
var import_prop_types2 = __toESM(require_prop_types());

// node_modules/@tabler/icons-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// node_modules/@tabler/icons-react/dist/esm/createReactComponent.js
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var createReactComponent = (iconName, iconNamePascal, iconNode) => {
  const Component = (0, import_react3.forwardRef)(
    (_a, ref) => {
      var _b = _a, { color = "currentColor", size = 24, stroke = 2, children } = _b, rest = __objRest(_b, ["color", "size", "stroke", "children"]);
      return (0, import_react3.createElement)(
        "svg",
        __spreadValues(__spreadProps(__spreadValues({
          ref
        }, defaultAttributes), {
          width: size,
          height: size,
          stroke: color,
          strokeWidth: stroke,
          className: `tabler-icon tabler-icon-${iconName}`
        }), rest),
        [...iconNode.map(([tag, attrs]) => (0, import_react3.createElement)(tag, attrs)), ...children || []]
      );
    }
  );
  Component.propTypes = {
    color: import_prop_types2.default.string,
    size: import_prop_types2.default.oneOfType([import_prop_types2.default.string, import_prop_types2.default.number]),
    stroke: import_prop_types2.default.oneOfType([import_prop_types2.default.string, import_prop_types2.default.number])
  };
  Component.displayName = `${iconNamePascal}`;
  return Component;
};

// node_modules/@tabler/icons-react/dist/esm/icons/IconAdjustmentsHorizontal.js
var IconAdjustmentsHorizontal = createReactComponent(
  "adjustments-horizontal",
  "IconAdjustmentsHorizontal",
  [
    ["path", { d: "M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", key: "svg-0" }],
    ["path", { d: "M4 6l8 0", key: "svg-1" }],
    ["path", { d: "M16 6l4 0", key: "svg-2" }],
    ["path", { d: "M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", key: "svg-3" }],
    ["path", { d: "M4 12l2 0", key: "svg-4" }],
    ["path", { d: "M10 12l10 0", key: "svg-5" }],
    ["path", { d: "M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", key: "svg-6" }],
    ["path", { d: "M4 18l11 0", key: "svg-7" }],
    ["path", { d: "M19 18l1 0", key: "svg-8" }]
  ]
);

// node_modules/@tabler/icons-react/dist/esm/icons/IconBell.js
var IconBell = createReactComponent("bell", "IconBell", [
  [
    "path",
    {
      d: "M10 5a2 2 0 0 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6",
      key: "svg-0"
    }
  ],
  ["path", { d: "M9 17v1a3 3 0 0 0 6 0v-1", key: "svg-1" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconBrandChrome.js
var IconBrandChrome = createReactComponent("brand-chrome", "IconBrandChrome", [
  ["path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", key: "svg-0" }],
  ["path", { d: "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", key: "svg-1" }],
  ["path", { d: "M12 9h8.4", key: "svg-2" }],
  ["path", { d: "M14.598 13.5l-4.2 7.275", key: "svg-3" }],
  ["path", { d: "M9.402 13.5l-4.2 -7.275", key: "svg-4" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconBrandTelegram.js
var IconBrandTelegram = createReactComponent("brand-telegram", "IconBrandTelegram", [
  ["path", { d: "M15 10l-4 4l6 6l4 -16l-18 7l4 2l2 6l3 -4", key: "svg-0" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconBuildingStore.js
var IconBuildingStore = createReactComponent("building-store", "IconBuildingStore", [
  ["path", { d: "M3 21l18 0", key: "svg-0" }],
  [
    "path",
    {
      d: "M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4",
      key: "svg-1"
    }
  ],
  ["path", { d: "M5 21l0 -10.15", key: "svg-2" }],
  ["path", { d: "M19 21l0 -10.15", key: "svg-3" }],
  ["path", { d: "M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4", key: "svg-4" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronDown.js
var IconChevronDown = createReactComponent("chevron-down", "IconChevronDown", [
  ["path", { d: "M6 9l6 6l6 -6", key: "svg-0" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronRight.js
var IconChevronRight = createReactComponent("chevron-right", "IconChevronRight", [
  ["path", { d: "M9 6l6 6l-6 6", key: "svg-0" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconChevronUp.js
var IconChevronUp = createReactComponent("chevron-up", "IconChevronUp", [
  ["path", { d: "M6 15l6 -6l6 6", key: "svg-0" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconDashboard.js
var IconDashboard = createReactComponent("dashboard", "IconDashboard", [
  ["path", { d: "M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", key: "svg-0" }],
  ["path", { d: "M13.45 11.55l2.05 -2.05", key: "svg-1" }],
  ["path", { d: "M6.4 20a9 9 0 1 1 11.2 0z", key: "svg-2" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconHelp.js
var IconHelp = createReactComponent("help", "IconHelp", [
  ["path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", key: "svg-0" }],
  ["path", { d: "M12 17l0 .01", key: "svg-1" }],
  [
    "path",
    { d: "M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4", key: "svg-2" }
  ]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconKey.js
var IconKey = createReactComponent("key", "IconKey", [
  [
    "path",
    {
      d: "M16.555 3.843l3.602 3.602a2.877 2.877 0 0 1 0 4.069l-2.643 2.643a2.877 2.877 0 0 1 -4.069 0l-.301 -.301l-6.558 6.558a2 2 0 0 1 -1.239 .578l-.175 .008h-1.172a1 1 0 0 1 -.993 -.883l-.007 -.117v-1.172a2 2 0 0 1 .467 -1.284l.119 -.13l.414 -.414h2v-2h2v-2l2.144 -2.144l-.301 -.301a2.877 2.877 0 0 1 0 -4.069l2.643 -2.643a2.877 2.877 0 0 1 4.069 0z",
      key: "svg-0"
    }
  ],
  ["path", { d: "M15 9h.01", key: "svg-1" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconLogout.js
var IconLogout = createReactComponent("logout", "IconLogout", [
  [
    "path",
    {
      d: "M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2",
      key: "svg-0"
    }
  ],
  ["path", { d: "M7 12h14l-3 -3m0 6l3 -3", key: "svg-1" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconMailbox.js
var IconMailbox = createReactComponent("mailbox", "IconMailbox", [
  [
    "path",
    {
      d: "M10 21v-6.5a3.5 3.5 0 0 0 -7 0v6.5h18v-6a4 4 0 0 0 -4 -4h-10.5",
      key: "svg-0"
    }
  ],
  ["path", { d: "M12 11v-8h4l2 2l-2 2h-4", key: "svg-1" }],
  ["path", { d: "M6 15h1", key: "svg-2" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconMenu2.js
var IconMenu2 = createReactComponent("menu-2", "IconMenu2", [
  ["path", { d: "M4 6l16 0", key: "svg-0" }],
  ["path", { d: "M4 12l16 0", key: "svg-1" }],
  ["path", { d: "M4 18l16 0", key: "svg-2" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconPalette.js
var IconPalette = createReactComponent("palette", "IconPalette", [
  [
    "path",
    {
      d: "M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25",
      key: "svg-0"
    }
  ],
  ["path", { d: "M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-1" }],
  ["path", { d: "M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-2" }],
  ["path", { d: "M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0", key: "svg-3" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconPhoto.js
var IconPhoto = createReactComponent("photo", "IconPhoto", [
  ["path", { d: "M15 8l.01 0", key: "svg-0" }],
  [
    "path",
    {
      d: "M4 4m0 3a3 3 0 0 1 3 -3h10a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-10a3 3 0 0 1 -3 -3z",
      key: "svg-1"
    }
  ],
  ["path", { d: "M4 15l4 -4a3 5 0 0 1 3 0l5 5", key: "svg-2" }],
  ["path", { d: "M14 14l1 -1a3 5 0 0 1 3 0l2 2", key: "svg-3" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconSearch.js
var IconSearch = createReactComponent("search", "IconSearch", [
  ["path", { d: "M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0", key: "svg-0" }],
  ["path", { d: "M21 21l-6 -6", key: "svg-1" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconSettings.js
var IconSettings = createReactComponent("settings", "IconSettings", [
  [
    "path",
    {
      d: "M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z",
      key: "svg-0"
    }
  ],
  ["path", { d: "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0", key: "svg-1" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconShadow.js
var IconShadow = createReactComponent("shadow", "IconShadow", [
  ["path", { d: "M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0", key: "svg-0" }],
  ["path", { d: "M13 12h5", key: "svg-1" }],
  ["path", { d: "M13 15h4", key: "svg-2" }],
  ["path", { d: "M13 18h1", key: "svg-3" }],
  ["path", { d: "M13 9h4", key: "svg-4" }],
  ["path", { d: "M13 6h1", key: "svg-5" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconTallymark1.js
var IconTallymark1 = createReactComponent("tallymark-1", "IconTallymark1", [
  ["path", { d: "M12 5l0 14", key: "svg-0" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconTypography.js
var IconTypography = createReactComponent("typography", "IconTypography", [
  ["path", { d: "M4 20l3 0", key: "svg-0" }],
  ["path", { d: "M14 20l7 0", key: "svg-1" }],
  ["path", { d: "M6.9 15l6.9 0", key: "svg-2" }],
  ["path", { d: "M10.2 6.3l5.8 13.7", key: "svg-3" }],
  ["path", { d: "M5 20l6 -16l2 0l7 16", key: "svg-4" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconUser.js
var IconUser = createReactComponent("user", "IconUser", [
  ["path", { d: "M12 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0", key: "svg-0" }],
  ["path", { d: "M6 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2", key: "svg-1" }]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconWindmill.js
var IconWindmill = createReactComponent("windmill", "IconWindmill", [
  [
    "path",
    { d: "M12 12c2.76 0 5 -2.01 5 -4.5s-2.24 -4.5 -5 -4.5v9z", key: "svg-0" }
  ],
  [
    "path",
    { d: "M12 12c0 2.76 2.01 5 4.5 5s4.5 -2.24 4.5 -5h-9z", key: "svg-1" }
  ],
  [
    "path",
    { d: "M12 12c-2.76 0 -5 2.01 -5 4.5s2.24 4.5 5 4.5v-9z", key: "svg-2" }
  ],
  [
    "path",
    { d: "M12 12c0 -2.76 -2.01 -5 -4.5 -5s-4.5 2.24 -4.5 5h9z", key: "svg-3" }
  ]
]);

// node_modules/@tabler/icons-react/dist/esm/icons/IconX.js
var IconX = createReactComponent("x", "IconX", [
  ["path", { d: "M18 6l-12 12", key: "svg-0" }],
  ["path", { d: "M6 6l12 12", key: "svg-1" }]
]);

// app/menu-items/dashboard.js
var icons = {
  IconDashboard
};
var dashboard = {
  id: "dashboard",
  title: "Dashboard",
  type: "group",
  children: [
    {
      id: "default",
      title: "Dashboard",
      type: "item",
      url: "/dashboard/default",
      icon: icons.IconDashboard,
      breadcrumbs: false
    }
  ]
};
var dashboard_default = dashboard;

// app/menu-items/pages.js
var icons2 = {
  IconKey
};
var pages = {
  id: "pages",
  title: "Pages",
  caption: "Pages Caption",
  type: "group",
  children: [
    {
      id: "authentication",
      title: "Authentication",
      type: "collapse",
      icon: icons2.IconKey,
      children: [
        {
          id: "login3",
          title: "Login",
          type: "item",
          url: "/pages/login/login3",
          target: true
        },
        {
          id: "register3",
          title: "Register",
          type: "item",
          url: "/pages/register/register3",
          target: true
        }
      ]
    }
  ]
};
var pages_default = pages;

// app/menu-items/utilities.js
var icons3 = {
  IconTypography,
  IconPalette,
  IconShadow,
  IconWindmill
};
var utilities = {
  id: "utilities",
  title: "Utilities",
  type: "group",
  children: [
    {
      id: "util-typography",
      title: "Typography",
      type: "item",
      url: "/utils/typography",
      icon: icons3.IconTypography,
      breadcrumbs: false
    },
    {
      id: "util-color",
      title: "Color",
      type: "item",
      url: "/utils/color",
      icon: icons3.IconPalette,
      breadcrumbs: false
    },
    {
      id: "util-shadow",
      title: "Shadow",
      type: "item",
      url: "/utils/shadow",
      icon: icons3.IconShadow,
      breadcrumbs: false
    },
    {
      id: "icons",
      title: "Icons",
      type: "collapse",
      icon: icons3.IconWindmill,
      children: [
        {
          id: "tabler-icons",
          title: "Tabler Icons",
          type: "item",
          url: "/utils/icons/tablericons",
          breadcrumbs: false
        },
        {
          id: "material-icons",
          title: "Material Icons",
          type: "item",
          url: "/utils/icons/materialicons",
          breadcrumbs: false
        }
      ]
    }
  ]
};
var utilities_default = utilities;

// app/menu-items/other.js
var icons4 = {
  IconBrandChrome,
  IconHelp
};
var other = {
  id: "sample-docs-roadmap",
  type: "group",
  children: [
    {
      id: "sample-page",
      title: "Sample Page",
      type: "item",
      url: "/sample-page",
      icon: icons4.IconBrandChrome,
      breadcrumbs: false
    },
    {
      id: "documentation",
      title: "Documentation",
      type: "item",
      url: "https://codedthemes.gitbook.io/berry/",
      icon: icons4.IconHelp,
      external: true,
      target: true
    }
  ]
};
var other_default = other;

// app/menu-items/index.js
var menuItems = {
  items: [dashboard_default, pages_default, utilities_default, other_default]
};
var menu_items_default = menuItems;

// app/ui-component/extended/Breadcrumbs.js
var import_react5 = __toESM(require_react());
var import_prop_types3 = __toESM(require_prop_types());
var import_AccountTreeTwoTone = __toESM(require_AccountTreeTwoTone());
var import_Home = __toESM(require_Home());
var import_HomeTwoTone = __toESM(require_HomeTwoTone());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
var linkSX = {
  display: "flex",
  color: "grey.900",
  textDecoration: "none",
  alignContent: "center",
  alignItems: "center"
};
var Breadcrumbs = ({ card, divider, icon, icons: icons5, maxItems, navigation, rightAlign, separator, title, titleBottom, ...others }) => {
  const theme2 = useTheme();
  const iconStyle = {
    marginRight: theme2.spacing(0.75),
    marginTop: `-${theme2.spacing(0.25)}`,
    width: "1rem",
    height: "1rem",
    color: theme2.palette.secondary.main
  };
  const [main, setMain] = (0, import_react5.useState)();
  const [item, setItem] = (0, import_react5.useState)();
  const getCollapse = (menu) => {
    if (menu.children) {
      menu.children.filter((collapse) => {
        if (collapse.type && collapse.type === "collapse") {
          getCollapse(collapse);
        } else if (collapse.type && collapse.type === "item") {
          if (document.location.pathname === config_default.basename + collapse.url) {
            setMain(menu);
            setItem(collapse);
          }
        }
        return false;
      });
    }
  };
  (0, import_react5.useEffect)(() => {
    navigation?.items?.map((menu) => {
      if (menu.type && menu.type === "group") {
        getCollapse(menu);
      }
      return false;
    });
  });
  const SeparatorIcon = separator;
  const separatorIcon = separator ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SeparatorIcon, { stroke: 1.5, size: "1rem" }, void 0, false, {
    fileName: "app/ui-component/extended/Breadcrumbs.js",
    lineNumber: 74,
    columnNumber: 39
  }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(IconTallymark1, { stroke: 1.5, size: "1rem" }, void 0, false, {
    fileName: "app/ui-component/extended/Breadcrumbs.js",
    lineNumber: 74,
    columnNumber: 84
  }, this);
  let mainContent;
  let itemContent;
  let breadcrumbContent = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, {}, void 0, false, {
    fileName: "app/ui-component/extended/Breadcrumbs.js",
    lineNumber: 78,
    columnNumber: 29
  }, this);
  let itemTitle = "";
  let CollapseIcon;
  let ItemIcon;
  if (main && main.type === "collapse") {
    CollapseIcon = main.icon ? main.icon : import_AccountTreeTwoTone.default;
    mainContent = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { component: Link, to: "#", variant: "subtitle1", sx: linkSX, children: [
      icons5 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CollapseIcon, { style: iconStyle }, void 0, false, {
        fileName: "app/ui-component/extended/Breadcrumbs.js",
        lineNumber: 88,
        columnNumber: 27
      }, this),
      main.title
    ] }, void 0, true, {
      fileName: "app/ui-component/extended/Breadcrumbs.js",
      lineNumber: 87,
      columnNumber: 13
    }, this);
  }
  if (item && item.type === "item") {
    itemTitle = item.title;
    ItemIcon = item.icon ? item.icon : import_AccountTreeTwoTone.default;
    itemContent = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
      Typography_default,
      {
        variant: "subtitle1",
        sx: {
          display: "flex",
          textDecoration: "none",
          alignContent: "center",
          alignItems: "center",
          color: "grey.500"
        },
        children: [
          icons5 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ItemIcon, { style: iconStyle }, void 0, false, {
            fileName: "app/ui-component/extended/Breadcrumbs.js",
            lineNumber: 110,
            columnNumber: 27
          }, this),
          itemTitle
        ]
      },
      void 0,
      true,
      {
        fileName: "app/ui-component/extended/Breadcrumbs.js",
        lineNumber: 100,
        columnNumber: 13
      },
      this
    );
    if (item.breadcrumbs !== false) {
      breadcrumbContent = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
        Card_default,
        {
          sx: {
            marginBottom: card === false ? 0 : theme2.spacing(gridSpacing),
            border: card === false ? "none" : "1px solid",
            borderColor: theme2.palette.primary[200] + 75,
            background: card === false ? "transparent" : theme2.palette.background.default
          },
          ...others,
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Box_default, { sx: { p: 2, pl: card === false ? 0 : 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
              Grid_default,
              {
                container: true,
                direction: rightAlign ? "row" : "column",
                justifyContent: rightAlign ? "space-between" : "flex-start",
                alignItems: rightAlign ? "center" : "flex-start",
                spacing: 1,
                children: [
                  title && !titleBottom && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "h3", sx: { fontWeight: 500 }, children: item.title }, void 0, false, {
                    fileName: "app/ui-component/extended/Breadcrumbs.js",
                    lineNumber: 137,
                    columnNumber: 37
                  }, this) }, void 0, false, {
                    fileName: "app/ui-component/extended/Breadcrumbs.js",
                    lineNumber: 136,
                    columnNumber: 33
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(
                    Breadcrumbs_default,
                    {
                      sx: { "& .MuiBreadcrumbs-separator": { width: 16, ml: 1.25, mr: 1.25 } },
                      "aria-label": "breadcrumb",
                      maxItems: maxItems || 8,
                      separator: separatorIcon,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { component: Link, to: "/", color: "inherit", variant: "subtitle1", sx: linkSX, children: [
                          icons5 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_HomeTwoTone.default, { sx: iconStyle }, void 0, false, {
                            fileName: "app/ui-component/extended/Breadcrumbs.js",
                            lineNumber: 150,
                            columnNumber: 51
                          }, this),
                          icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_Home.default, { sx: { ...iconStyle, mr: 0 } }, void 0, false, {
                            fileName: "app/ui-component/extended/Breadcrumbs.js",
                            lineNumber: 151,
                            columnNumber: 50
                          }, this),
                          !icon && "Dashboard"
                        ] }, void 0, true, {
                          fileName: "app/ui-component/extended/Breadcrumbs.js",
                          lineNumber: 149,
                          columnNumber: 37
                        }, this),
                        mainContent,
                        itemContent
                      ]
                    },
                    void 0,
                    true,
                    {
                      fileName: "app/ui-component/extended/Breadcrumbs.js",
                      lineNumber: 143,
                      columnNumber: 33
                    },
                    this
                  ) }, void 0, false, {
                    fileName: "app/ui-component/extended/Breadcrumbs.js",
                    lineNumber: 142,
                    columnNumber: 29
                  }, this),
                  title && titleBottom && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Typography_default, { variant: "h3", sx: { fontWeight: 500 }, children: item.title }, void 0, false, {
                    fileName: "app/ui-component/extended/Breadcrumbs.js",
                    lineNumber: 160,
                    columnNumber: 37
                  }, this) }, void 0, false, {
                    fileName: "app/ui-component/extended/Breadcrumbs.js",
                    lineNumber: 159,
                    columnNumber: 33
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "app/ui-component/extended/Breadcrumbs.js",
                lineNumber: 128,
                columnNumber: 25
              },
              this
            ) }, void 0, false, {
              fileName: "app/ui-component/extended/Breadcrumbs.js",
              lineNumber: 127,
              columnNumber: 21
            }, this),
            card === false && divider !== false && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Divider_default, { sx: { borderColor: theme2.palette.primary.main, mb: gridSpacing } }, void 0, false, {
              fileName: "app/ui-component/extended/Breadcrumbs.js",
              lineNumber: 167,
              columnNumber: 61
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "app/ui-component/extended/Breadcrumbs.js",
          lineNumber: 118,
          columnNumber: 17
        },
        this
      );
    }
  }
  return breadcrumbContent;
};
Breadcrumbs.propTypes = {
  card: import_prop_types3.default.bool,
  divider: import_prop_types3.default.bool,
  icon: import_prop_types3.default.bool,
  icons: import_prop_types3.default.bool,
  maxItems: import_prop_types3.default.number,
  navigation: import_prop_types3.default.object,
  rightAlign: import_prop_types3.default.bool,
  separator: import_prop_types3.default.oneOfType([import_prop_types3.default.func, import_prop_types3.default.object]),
  title: import_prop_types3.default.bool,
  titleBottom: import_prop_types3.default.bool
};
var Breadcrumbs_default2 = Breadcrumbs;

// app/layout/Customization/index.js
var import_react6 = __toESM(require_react());
var import_react_perfect_scrollbar = __toESM(require_lib());
var import_jsx_dev_runtime2 = __toESM(require_jsx_dev_runtime());
function valueText(value) {
  return `${value}px`;
}
var Customization = () => {
  const theme2 = useTheme();
  const dispatch = useDispatch();
  const customization = useSelector((state) => state.customization);
  const [open, setOpen] = (0, import_react6.useState)(false);
  const handleToggle = () => {
    setOpen(!open);
  };
  const [borderRadius, setBorderRadius] = (0, import_react6.useState)(customization.borderRadius);
  const handleBorderRadius = (event, newValue) => {
    setBorderRadius(newValue);
  };
  (0, import_react6.useEffect)(() => {
    dispatch({ type: SET_BORDER_RADIUS, borderRadius });
  }, [dispatch, borderRadius]);
  let initialFont;
  switch (customization.fontFamily) {
    case `'Inter', sans-serif`:
      initialFont = "Inter";
      break;
    case `'Poppins', sans-serif`:
      initialFont = "Poppins";
      break;
    case `'Roboto', sans-serif`:
    default:
      initialFont = "Roboto";
      break;
  }
  const [fontFamily, setFontFamily] = (0, import_react6.useState)(initialFont);
  (0, import_react6.useEffect)(() => {
    let newFont;
    switch (fontFamily) {
      case "Inter":
        newFont = `'Inter', sans-serif`;
        break;
      case "Poppins":
        newFont = `'Poppins', sans-serif`;
        break;
      case "Roboto":
      default:
        newFont = `'Roboto', sans-serif`;
        break;
    }
    dispatch({ type: SET_FONT_FAMILY, fontFamily: newFont });
  }, [dispatch, fontFamily]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(import_jsx_dev_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Tooltip_default, { title: "Live Customize", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
      Fab_default,
      {
        component: "div",
        onClick: handleToggle,
        size: "medium",
        variant: "circular",
        color: "secondary",
        sx: {
          borderRadius: 0,
          borderTopLeftRadius: "50%",
          borderBottomLeftRadius: "50%",
          borderTopRightRadius: "50%",
          borderBottomRightRadius: "4px",
          top: "25%",
          position: "fixed",
          right: 10,
          zIndex: theme2.zIndex.speedDial
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(AnimateButton_default, { type: "rotate", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(IconButton_default, { color: "inherit", size: "large", disableRipple: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(IconSettings, {}, void 0, false, {
          fileName: "app/layout/Customization/index.js",
          lineNumber: 115,
          columnNumber: 29
        }, this) }, void 0, false, {
          fileName: "app/layout/Customization/index.js",
          lineNumber: 114,
          columnNumber: 25
        }, this) }, void 0, false, {
          fileName: "app/layout/Customization/index.js",
          lineNumber: 113,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/layout/Customization/index.js",
        lineNumber: 95,
        columnNumber: 17
      },
      this
    ) }, void 0, false, {
      fileName: "app/layout/Customization/index.js",
      lineNumber: 94,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
      Drawer_default,
      {
        anchor: "right",
        onClose: handleToggle,
        open,
        PaperProps: {
          sx: {
            width: 280
          }
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(import_react_perfect_scrollbar.default, { component: "div", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, sx: { p: 3 }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(SubCard_default, { title: "Font Family", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(FormControl_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
            RadioGroup_default,
            {
              "aria-label": "font-family",
              value: fontFamily,
              onChange: (e) => setFontFamily(e.target.value),
              name: "row-radio-buttons-group",
              children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  FormControlLabel_default,
                  {
                    value: "Roboto",
                    control: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Radio_default, {}, void 0, false, {
                      fileName: "app/layout/Customization/index.js",
                      lineNumber: 145,
                      columnNumber: 54
                    }, this),
                    label: "Roboto",
                    sx: {
                      "& .MuiSvgIcon-root": { fontSize: 28 },
                      "& .MuiFormControlLabel-label": {
                        color: theme2.palette.grey[900]
                      }
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/layout/Customization/index.js",
                    lineNumber: 143,
                    columnNumber: 41
                  },
                  this
                ),
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  FormControlLabel_default,
                  {
                    value: "Poppins",
                    control: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Radio_default, {}, void 0, false, {
                      fileName: "app/layout/Customization/index.js",
                      lineNumber: 156,
                      columnNumber: 54
                    }, this),
                    label: "Poppins",
                    sx: {
                      "& .MuiSvgIcon-root": { fontSize: 28 },
                      "& .MuiFormControlLabel-label": {
                        color: theme2.palette.grey[900]
                      }
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/layout/Customization/index.js",
                    lineNumber: 154,
                    columnNumber: 41
                  },
                  this
                ),
                /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
                  FormControlLabel_default,
                  {
                    value: "Inter",
                    control: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Radio_default, {}, void 0, false, {
                      fileName: "app/layout/Customization/index.js",
                      lineNumber: 167,
                      columnNumber: 54
                    }, this),
                    label: "Inter",
                    sx: {
                      "& .MuiSvgIcon-root": { fontSize: 28 },
                      "& .MuiFormControlLabel-label": {
                        color: theme2.palette.grey[900]
                      }
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/layout/Customization/index.js",
                    lineNumber: 165,
                    columnNumber: 41
                  },
                  this
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "app/layout/Customization/index.js",
              lineNumber: 137,
              columnNumber: 37
            },
            this
          ) }, void 0, false, {
            fileName: "app/layout/Customization/index.js",
            lineNumber: 136,
            columnNumber: 33
          }, this) }, void 0, false, {
            fileName: "app/layout/Customization/index.js",
            lineNumber: 135,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "app/layout/Customization/index.js",
            lineNumber: 133,
            columnNumber: 25
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(SubCard_default, { title: "Border Radius", children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: 12, container: true, spacing: 2, alignItems: "center", sx: { mt: 2.5 }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Typography_default, { variant: "h6", color: "secondary", children: "4px" }, void 0, false, {
              fileName: "app/layout/Customization/index.js",
              lineNumber: 185,
              columnNumber: 41
            }, this) }, void 0, false, {
              fileName: "app/layout/Customization/index.js",
              lineNumber: 184,
              columnNumber: 37
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, xs: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(
              Slider_default,
              {
                size: "small",
                value: borderRadius,
                onChange: handleBorderRadius,
                getAriaValueText: valueText,
                valueLabelDisplay: "on",
                "aria-labelledby": "discrete-slider-small-steps",
                marks: true,
                step: 2,
                min: 4,
                max: 24,
                color: "secondary",
                sx: {
                  "& .MuiSlider-valueLabel": {
                    color: "secondary.light"
                  }
                }
              },
              void 0,
              false,
              {
                fileName: "app/layout/Customization/index.js",
                lineNumber: 190,
                columnNumber: 41
              },
              this
            ) }, void 0, false, {
              fileName: "app/layout/Customization/index.js",
              lineNumber: 189,
              columnNumber: 37
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime2.jsxDEV)(Typography_default, { variant: "h6", color: "secondary", children: "24px" }, void 0, false, {
              fileName: "app/layout/Customization/index.js",
              lineNumber: 210,
              columnNumber: 41
            }, this) }, void 0, false, {
              fileName: "app/layout/Customization/index.js",
              lineNumber: 209,
              columnNumber: 37
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/Customization/index.js",
            lineNumber: 183,
            columnNumber: 33
          }, this) }, void 0, false, {
            fileName: "app/layout/Customization/index.js",
            lineNumber: 182,
            columnNumber: 29
          }, this) }, void 0, false, {
            fileName: "app/layout/Customization/index.js",
            lineNumber: 180,
            columnNumber: 25
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/Customization/index.js",
          lineNumber: 132,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "app/layout/Customization/index.js",
          lineNumber: 131,
          columnNumber: 17
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/layout/Customization/index.js",
        lineNumber: 121,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/layout/Customization/index.js",
    lineNumber: 92,
    columnNumber: 9
  }, this);
};
var Customization_default = Customization;

// app/layout/MainLayout/LogoSection/index.js
var import_jsx_dev_runtime3 = __toESM(require_jsx_dev_runtime());
var LogoSection = () => {
  const defaultId = useSelector((state) => state.customization.defaultId);
  const dispatch = useDispatch();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(ButtonBase_default, { disableRipple: true, onClick: () => dispatch({ type: MENU_OPEN, id: defaultId }), component: Link, to: config_default.defaultPath, children: /* @__PURE__ */ (0, import_jsx_dev_runtime3.jsxDEV)(Logo_default, {}, void 0, false, {
    fileName: "app/layout/MainLayout/LogoSection/index.js",
    lineNumber: 19,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/LogoSection/index.js",
    lineNumber: 18,
    columnNumber: 9
  }, this);
};
var LogoSection_default = LogoSection;

// app/layout/MainLayout/Header/SearchSection/index.js
var import_react10 = __toESM(require_react());
init_esm();

// node_modules/material-ui-popup-state/es/index.mjs
var import_prop_types4 = __toESM(require_prop_types(), 1);

// node_modules/material-ui-popup-state/es/hooks.mjs
var import_react8 = __toESM(require_react(), 1);

// node_modules/material-ui-popup-state/es/useEvent.mjs
var React = __toESM(require_react(), 1);
function useEvent(handler) {
  if (typeof window === "undefined") {
    return handler;
  }
  const handlerRef = React.useRef(null);
  React.useLayoutEffect(() => {
    handlerRef.current = handler;
  });
  return React.useCallback((...args) => {
    var _handlerRef$current;
    (_handlerRef$current = handlerRef.current) === null || _handlerRef$current === void 0 ? void 0 : _handlerRef$current.call(handlerRef, ...args);
  }, []);
}

// node_modules/material-ui-popup-state/es/hooks.mjs
var printedWarnings = {};
function warn(key, message) {
  if (printedWarnings[key])
    return;
  printedWarnings[key] = true;
  console.error("[material-ui-popup-state] WARNING", message);
}
var initCoreState = {
  isOpen: false,
  setAnchorElUsed: false,
  anchorEl: void 0,
  anchorPosition: void 0,
  hovered: false,
  focused: false,
  _openEventType: null,
  _childPopupState: null,
  _deferNextOpen: false,
  _deferNextClose: false
};
function usePopupState({
  parentPopupState,
  popupId,
  variant,
  disableAutoFocus
}) {
  const isMounted = (0, import_react8.useRef)(true);
  (0, import_react8.useEffect)(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);
  const [state, _setState] = (0, import_react8.useState)(initCoreState);
  const setState = (0, import_react8.useCallback)((state2) => {
    if (isMounted.current)
      _setState(state2);
  }, []);
  const setAnchorEl = (0, import_react8.useCallback)((anchorEl) => setState((state2) => ({
    ...state2,
    setAnchorElUsed: true,
    anchorEl: anchorEl !== null && anchorEl !== void 0 ? anchorEl : void 0
  })), []);
  const toggle = useEvent((eventOrAnchorEl) => {
    if (state.isOpen)
      close(eventOrAnchorEl);
    else
      open(eventOrAnchorEl);
    return state;
  });
  const open = useEvent((eventOrAnchorEl) => {
    const event = eventOrAnchorEl instanceof Element ? void 0 : eventOrAnchorEl;
    const element = eventOrAnchorEl instanceof Element ? eventOrAnchorEl : (eventOrAnchorEl === null || eventOrAnchorEl === void 0 ? void 0 : eventOrAnchorEl.currentTarget) instanceof Element ? eventOrAnchorEl.currentTarget : void 0;
    if ((event === null || event === void 0 ? void 0 : event.type) === "touchstart") {
      setState((state2) => ({
        ...state2,
        _deferNextOpen: true
      }));
      return;
    }
    const clientX = event === null || event === void 0 ? void 0 : event.clientX;
    const clientY = event === null || event === void 0 ? void 0 : event.clientY;
    const anchorPosition = typeof clientX === "number" && typeof clientY === "number" ? {
      left: clientX,
      top: clientY
    } : void 0;
    const doOpen = (state2) => {
      if (!eventOrAnchorEl && !state2.setAnchorElUsed) {
        warn("missingEventOrAnchorEl", "eventOrAnchorEl should be defined if setAnchorEl is not used");
      }
      if (parentPopupState) {
        if (!parentPopupState.isOpen)
          return state2;
        setTimeout(() => parentPopupState._setChildPopupState(popupState));
      }
      const newState = {
        ...state2,
        isOpen: true,
        anchorPosition,
        hovered: (event === null || event === void 0 ? void 0 : event.type) === "mouseover" || state2.hovered,
        focused: (event === null || event === void 0 ? void 0 : event.type) === "focus" || state2.focused,
        _openEventType: event === null || event === void 0 ? void 0 : event.type
      };
      if (event !== null && event !== void 0 && event.currentTarget) {
        if (!state2.setAnchorElUsed) {
          newState.anchorEl = event === null || event === void 0 ? void 0 : event.currentTarget;
        }
      } else if (element) {
        newState.anchorEl = element;
      }
      return newState;
    };
    setState((state2) => {
      if (state2._deferNextOpen) {
        setTimeout(() => setState(doOpen), 0);
        return {
          ...state2,
          _deferNextOpen: false
        };
      } else {
        return doOpen(state2);
      }
    });
  });
  const doClose = (state2) => {
    const {
      _childPopupState
    } = state2;
    setTimeout(() => {
      _childPopupState === null || _childPopupState === void 0 ? void 0 : _childPopupState.close();
      parentPopupState === null || parentPopupState === void 0 ? void 0 : parentPopupState._setChildPopupState(null);
    });
    return {
      ...state2,
      isOpen: false,
      hovered: false,
      focused: false
    };
  };
  const close = useEvent((eventOrAnchorEl) => {
    const event = eventOrAnchorEl instanceof Element ? void 0 : eventOrAnchorEl;
    if ((event === null || event === void 0 ? void 0 : event.type) === "touchstart") {
      setState((state2) => ({
        ...state2,
        _deferNextClose: true
      }));
      return;
    }
    setState((state2) => {
      if (state2._deferNextClose) {
        setTimeout(() => setState(doClose), 0);
        return {
          ...state2,
          _deferNextClose: false
        };
      } else {
        return doClose(state2);
      }
    });
  });
  const setOpen = (0, import_react8.useCallback)((nextOpen, eventOrAnchorEl) => {
    if (nextOpen) {
      open(eventOrAnchorEl);
    } else {
      close(eventOrAnchorEl);
    }
  }, []);
  const onMouseLeave = useEvent((event) => {
    const {
      relatedTarget
    } = event;
    setState((state2) => {
      if (state2.hovered && !(relatedTarget instanceof Element && isElementInPopup(relatedTarget, popupState))) {
        if (state2.focused) {
          return {
            ...state2,
            hovered: false
          };
        } else {
          return doClose(state2);
        }
      }
      return state2;
    });
  });
  const onBlur = useEvent((event) => {
    if (!event)
      return;
    const {
      relatedTarget
    } = event;
    setState((state2) => {
      if (state2.focused && !(relatedTarget instanceof Element && isElementInPopup(relatedTarget, popupState))) {
        if (state2.hovered) {
          return {
            ...state2,
            focused: false
          };
        } else {
          return doClose(state2);
        }
      }
      return state2;
    });
  });
  const _setChildPopupState = (0, import_react8.useCallback)((_childPopupState) => setState((state2) => ({
    ...state2,
    _childPopupState
  })), []);
  const popupState = {
    ...state,
    setAnchorEl,
    popupId,
    variant,
    open,
    close,
    toggle,
    setOpen,
    onBlur,
    onMouseLeave,
    disableAutoFocus: disableAutoFocus !== null && disableAutoFocus !== void 0 ? disableAutoFocus : Boolean(state.hovered || state.focused),
    _setChildPopupState
  };
  return popupState;
}
function controlAriaProps({
  isOpen,
  popupId,
  variant
}) {
  return {
    ...variant === "popover" ? {
      "aria-haspopup": true,
      "aria-controls": isOpen && popupId != null ? popupId : void 0
    } : variant === "popper" ? {
      "aria-describedby": isOpen && popupId != null ? popupId : void 0
    } : void 0
  };
}
function bindToggle(popupState) {
  return {
    ...controlAriaProps(popupState),
    onClick: popupState.toggle,
    onTouchStart: popupState.toggle
  };
}
function bindPopper({
  isOpen,
  anchorEl,
  popupId,
  onMouseLeave
}) {
  return {
    id: popupId,
    anchorEl,
    open: isOpen,
    onMouseLeave
  };
}
function getPopup(element, {
  popupId
}) {
  if (!popupId)
    return null;
  const rootNode = typeof element.getRootNode === "function" ? element.getRootNode() : document;
  if (typeof rootNode.getElementById === "function") {
    return rootNode.getElementById(popupId);
  }
  return null;
}
function isElementInPopup(element, popupState) {
  const {
    anchorEl,
    _childPopupState
  } = popupState;
  return isAncestor(anchorEl, element) || isAncestor(getPopup(element, popupState), element) || _childPopupState != null && isElementInPopup(element, _childPopupState);
}
function isAncestor(parent, child) {
  if (!parent)
    return false;
  while (child) {
    if (child === parent)
      return true;
    child = child.parentElement;
  }
  return false;
}

// node_modules/material-ui-popup-state/es/index.mjs
function PopupState({
  children,
  popupId,
  variant,
  parentPopupState,
  disableAutoFocus
}) {
  const popupState = usePopupState({
    popupId,
    variant,
    parentPopupState,
    disableAutoFocus
  });
  const result = children(popupState);
  return result != null ? result : null;
}
PopupState.propTypes = {
  /**
   * The render function.
   *
   * @param {object} props the properties injected by `PopupState`:
   * <ul>
   *   <li>`open(eventOrAnchorEl)`: opens the popup</li>
   *   <li>`close()`: closes the popup</li>
   *   <li>`toggle(eventOrAnchorEl)`: opens the popup if it is closed, or
   *     closes the popup if it is open.
   *   </li>
   *   <li>`setOpen(open, [eventOrAnchorEl])`: sets whether the popup is open.
   *     `eventOrAnchorEl` is required if `open` is truthy.
   *   </li>
   *   <li>`isOpen`: `true`/`false` if the popup is open/closed</li>
   *   <li>`anchorEl`: the current anchor element (`null` the popup is closed)</li>
   *   <li>`popupId`: the `popupId` prop you passed</li>
   * </ul>
   *
   * @returns {React.Node} the content to display
   */
  children: import_prop_types4.default.func.isRequired,
  /**
   * The `id` property to use for the popup.  Will be passed to the render
   * function as `bindPopup.id`, and also used for the `aria-controls` property
   * passed to the trigger component via `bindTrigger`.
   */
  popupId: import_prop_types4.default.string,
  /**
   * Which type of popup you are controlling.  Use `'popover'` for `Popover`
   * and `Menu`; use `'popper'` for `Popper`s.  Right now this only affects
   * whether `aria-controls` or `aria-describedby` is used on the trigger
   * component.
   */
  variant: import_prop_types4.default.oneOf(["popover", "popper"]).isRequired,
  /**
   * The popupState of the parent menu (for cascading menus)
   */
  parentPopupState: import_prop_types4.default.object,
  /**
   * Will focus the popup when it opens unless disableAutoFocus is explicitly false.
   */
  disableAutoFocus: import_prop_types4.default.bool
};

// app/layout/MainLayout/Header/SearchSection/index.js
var import_prop_types6 = __toESM(require_prop_types());

// app/ui-component/extended/Transitions.js
var import_react9 = __toESM(require_react());
var import_prop_types5 = __toESM(require_prop_types());
var import_jsx_dev_runtime4 = __toESM(require_jsx_dev_runtime());
var Transitions = (0, import_react9.forwardRef)(({ children, position, type, direction, ...others }, ref) => {
  let positionSX = {
    transformOrigin: "0 0 0"
  };
  switch (position) {
    case "top-right":
      positionSX = {
        transformOrigin: "top right"
      };
      break;
    case "top":
      positionSX = {
        transformOrigin: "top"
      };
      break;
    case "bottom-left":
      positionSX = {
        transformOrigin: "bottom left"
      };
      break;
    case "bottom-right":
      positionSX = {
        transformOrigin: "bottom right"
      };
      break;
    case "bottom":
      positionSX = {
        transformOrigin: "bottom"
      };
      break;
    case "top-left":
    default:
      positionSX = {
        transformOrigin: "0 0 0"
      };
      break;
  }
  return /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Box_default, { ref, children: [
    type === "grow" && /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Grow_default, { ...others, children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Box_default, { sx: positionSX, children }, void 0, false, {
      fileName: "app/ui-component/extended/Transitions.js",
      lineNumber: 54,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/ui-component/extended/Transitions.js",
      lineNumber: 53,
      columnNumber: 17
    }, this),
    type === "collapse" && /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Collapse_default, { ...others, sx: positionSX, children }, void 0, false, {
      fileName: "app/ui-component/extended/Transitions.js",
      lineNumber: 58,
      columnNumber: 17
    }, this),
    type === "fade" && /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
      Fade_default,
      {
        ...others,
        timeout: {
          appear: 500,
          enter: 600,
          exit: 400
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Box_default, { sx: positionSX, children }, void 0, false, {
          fileName: "app/ui-component/extended/Transitions.js",
          lineNumber: 71,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/ui-component/extended/Transitions.js",
        lineNumber: 63,
        columnNumber: 17
      },
      this
    ),
    type === "slide" && /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(
      Slide_default,
      {
        ...others,
        timeout: {
          appear: 0,
          enter: 400,
          exit: 200
        },
        direction,
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Box_default, { sx: positionSX, children }, void 0, false, {
          fileName: "app/ui-component/extended/Transitions.js",
          lineNumber: 84,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/ui-component/extended/Transitions.js",
        lineNumber: 75,
        columnNumber: 17
      },
      this
    ),
    type === "zoom" && /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Zoom_default, { ...others, children: /* @__PURE__ */ (0, import_jsx_dev_runtime4.jsxDEV)(Box_default, { sx: positionSX, children }, void 0, false, {
      fileName: "app/ui-component/extended/Transitions.js",
      lineNumber: 89,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/ui-component/extended/Transitions.js",
      lineNumber: 88,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "app/ui-component/extended/Transitions.js",
    lineNumber: 51,
    columnNumber: 9
  }, this);
});
Transitions.propTypes = {
  children: import_prop_types5.default.node,
  type: import_prop_types5.default.oneOf(["grow", "fade", "collapse", "slide", "zoom"]),
  position: import_prop_types5.default.oneOf(["top-left", "top-right", "top", "bottom-left", "bottom-right", "bottom"]),
  direction: import_prop_types5.default.oneOf(["up", "down", "left", "right"])
};
Transitions.defaultProps = {
  type: "grow",
  position: "top-left",
  direction: "up"
};
var Transitions_default = Transitions;

// app/layout/MainLayout/Header/SearchSection/index.js
var import_jsx_dev_runtime5 = __toESM(require_jsx_dev_runtime());
var PopperStyle = styled_default(Popper_default, { shouldForwardProp })(({ theme: theme2 }) => ({
  zIndex: 1100,
  width: "99%",
  top: "-55px !important",
  padding: "0 12px",
  [theme2.breakpoints.down("sm")]: {
    padding: "0 10px"
  }
}));
var OutlineInputStyle = styled_default(OutlinedInput_default, { shouldForwardProp })(({ theme: theme2 }) => ({
  width: 434,
  marginLeft: 16,
  paddingLeft: 16,
  paddingRight: 16,
  "& input": {
    background: "transparent !important",
    paddingLeft: "4px !important"
  },
  [theme2.breakpoints.down("lg")]: {
    width: 250
  },
  [theme2.breakpoints.down("md")]: {
    width: "100%",
    marginLeft: 4,
    background: "#fff"
  }
}));
var HeaderAvatarStyle = styled_default(Avatar_default, { shouldForwardProp })(({ theme: theme2 }) => ({
  ...theme2.typography.commonAvatar,
  ...theme2.typography.mediumAvatar,
  background: theme2.palette.secondary.light,
  color: theme2.palette.secondary.dark,
  "&:hover": {
    background: theme2.palette.secondary.dark,
    color: theme2.palette.secondary.light
  }
}));
var MobileSearch = ({ value, setValue, popupState }) => {
  const theme2 = useTheme();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
    OutlineInputStyle,
    {
      id: "input-search-header",
      value,
      onChange: (e) => setValue(e.target.value),
      placeholder: "Search",
      startAdornment: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(InputAdornment_default, { position: "start", children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(IconSearch, { stroke: 1.5, size: "1rem", color: theme2.palette.grey[500] }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 74,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 73,
        columnNumber: 17
      }, this),
      endAdornment: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(InputAdornment_default, { position: "end", children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(ButtonBase_default, { sx: { borderRadius: "12px" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(HeaderAvatarStyle, { variant: "rounded", children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(IconAdjustmentsHorizontal, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 81,
          columnNumber: 29
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 80,
          columnNumber: 25
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 79,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Box_default, { sx: { ml: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(ButtonBase_default, { sx: { borderRadius: "12px" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
          Avatar_default,
          {
            variant: "rounded",
            sx: {
              ...theme2.typography.commonAvatar,
              ...theme2.typography.mediumAvatar,
              background: theme2.palette.orange.light,
              color: theme2.palette.orange.dark,
              "&:hover": {
                background: theme2.palette.orange.dark,
                color: theme2.palette.orange.light
              }
            },
            ...bindToggle(popupState),
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(IconX, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
              lineNumber: 100,
              columnNumber: 33
            }, this)
          },
          void 0,
          false,
          {
            fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
            lineNumber: 86,
            columnNumber: 29
          },
          this
        ) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 85,
          columnNumber: 25
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 84,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 78,
        columnNumber: 17
      }, this),
      "aria-describedby": "search-helper-text",
      inputProps: { "aria-label": "weight" }
    },
    void 0,
    false,
    {
      fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
      lineNumber: 67,
      columnNumber: 9
    },
    this
  );
};
MobileSearch.propTypes = {
  value: import_prop_types6.default.string,
  setValue: import_prop_types6.default.func,
  popupState: PopupState
};
var SearchSection = () => {
  const theme2 = useTheme();
  const [value, setValue] = (0, import_react10.useState)("");
  return /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(import_jsx_dev_runtime5.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Box_default, { sx: { display: { xs: "block", md: "none" } }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(PopupState, { variant: "popper", popupId: "demo-popup-popper", children: (popupState) => /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(import_jsx_dev_runtime5.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Box_default, { sx: { ml: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(ButtonBase_default, { sx: { borderRadius: "12px" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(HeaderAvatarStyle, { variant: "rounded", ...bindToggle(popupState), children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(IconSearch, { stroke: 1.5, size: "1.2rem" }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 133,
        columnNumber: 41
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 132,
        columnNumber: 37
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 131,
        columnNumber: 33
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 130,
        columnNumber: 29
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(PopperStyle, { ...bindPopper(popupState), transition: true, children: ({ TransitionProps }) => /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(import_jsx_dev_runtime5.Fragment, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Transitions_default, { type: "zoom", ...TransitionProps, sx: { transformOrigin: "center left" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
        Card_default,
        {
          sx: {
            background: "#fff",
            [theme2.breakpoints.down("sm")]: {
              border: 0,
              boxShadow: "none"
            }
          },
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Box_default, { sx: { p: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Grid_default, { container: true, alignItems: "center", justifyContent: "space-between", children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Grid_default, { item: true, xs: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(MobileSearch, { value, setValue, popupState }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
            lineNumber: 153,
            columnNumber: 61
          }, this) }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
            lineNumber: 152,
            columnNumber: 57
          }, this) }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
            lineNumber: 151,
            columnNumber: 53
          }, this) }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
            lineNumber: 150,
            columnNumber: 49
          }, this)
        },
        void 0,
        false,
        {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 141,
          columnNumber: 45
        },
        this
      ) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 140,
        columnNumber: 41
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 139,
        columnNumber: 37
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 137,
        columnNumber: 29
      }, this)
    ] }, void 0, true, {
      fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
      lineNumber: 129,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
      lineNumber: 127,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
      lineNumber: 126,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(Box_default, { sx: { display: { xs: "none", md: "block" } }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(
      OutlineInputStyle,
      {
        id: "input-search-header",
        value,
        onChange: (e) => setValue(e.target.value),
        placeholder: "Search",
        startAdornment: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(InputAdornment_default, { position: "start", children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(IconSearch, { stroke: 1.5, size: "1rem", color: theme2.palette.grey[500] }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 174,
          columnNumber: 29
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 173,
          columnNumber: 25
        }, this),
        endAdornment: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(InputAdornment_default, { position: "end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(ButtonBase_default, { sx: { borderRadius: "12px" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(HeaderAvatarStyle, { variant: "rounded", children: /* @__PURE__ */ (0, import_jsx_dev_runtime5.jsxDEV)(IconAdjustmentsHorizontal, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 181,
          columnNumber: 37
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 180,
          columnNumber: 33
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 179,
          columnNumber: 29
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
          lineNumber: 178,
          columnNumber: 25
        }, this),
        "aria-describedby": "search-helper-text",
        inputProps: { "aria-label": "weight" }
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
        lineNumber: 167,
        columnNumber: 17
      },
      this
    ) }, void 0, false, {
      fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
      lineNumber: 166,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Header/SearchSection/index.js",
    lineNumber: 125,
    columnNumber: 9
  }, this);
};
var SearchSection_default = SearchSection;

// app/layout/MainLayout/Header/ProfileSection/index.js
var import_react12 = __toESM(require_react());
var import_react_perfect_scrollbar2 = __toESM(require_lib());

// app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js
var import_jsx_dev_runtime6 = __toESM(require_jsx_dev_runtime());
var CardStyle = styled_default(Card_default)(({ theme: theme2 }) => ({
  background: theme2.palette.warning.light,
  marginTop: "16px",
  marginBottom: "16px",
  overflow: "hidden",
  position: "relative",
  "&:after": {
    content: '""',
    position: "absolute",
    width: "200px",
    height: "200px",
    border: "19px solid ",
    borderColor: theme2.palette.warning.main,
    borderRadius: "50%",
    top: "65px",
    right: "-150px"
  },
  "&:before": {
    content: '""',
    position: "absolute",
    width: "200px",
    height: "200px",
    border: "3px solid ",
    borderColor: theme2.palette.warning.main,
    borderRadius: "50%",
    top: "145px",
    right: "-70px"
  }
}));
var UpgradePlanCard = () => /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(CardStyle, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(CardContent_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Grid_default, { container: true, direction: "column", spacing: 2, children: [
  /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Typography_default, { variant: "h4", children: "Upgrade your plan" }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 46,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 45,
    columnNumber: 17
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Typography_default, { variant: "subtitle2", color: "grey.900", sx: { opacity: 0.6 }, children: [
    "70% discount for 1 years ",
    /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)("br", {}, void 0, false, {
      fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
      lineNumber: 50,
      columnNumber: 50
    }, this),
    "subscriptions."
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 49,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 48,
    columnNumber: 17
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Stack_default, { direction: "row", children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(AnimateButton_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime6.jsxDEV)(Button_default, { variant: "contained", color: "warning", sx: { boxShadow: "none" }, children: "Go Premium" }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 57,
    columnNumber: 29
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 56,
    columnNumber: 25
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 55,
    columnNumber: 21
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
    lineNumber: 54,
    columnNumber: 17
  }, this)
] }, void 0, true, {
  fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
  lineNumber: 44,
  columnNumber: 13
}, this) }, void 0, false, {
  fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
  lineNumber: 43,
  columnNumber: 9
}, this) }, void 0, false, {
  fileName: "app/layout/MainLayout/Header/ProfileSection/UpgradePlanCard.js",
  lineNumber: 42,
  columnNumber: 5
}, this);
var UpgradePlanCard_default = UpgradePlanCard;

// app/assets/images/users/user-round.svg
var user_round_default = "/build/_assets/user-round-74RAIIOE.svg";

// app/layout/MainLayout/Header/ProfileSection/index.js
var import_jsx_dev_runtime7 = __toESM(require_jsx_dev_runtime());
var ProfileSection = () => {
  const theme2 = useTheme();
  const customization = useSelector((state) => state.customization);
  const navigate = useNavigate();
  const [sdm, setSdm] = (0, import_react12.useState)(true);
  const [value, setValue] = (0, import_react12.useState)("");
  const [notification, setNotification] = (0, import_react12.useState)(false);
  const [selectedIndex, setSelectedIndex] = (0, import_react12.useState)(-1);
  const [open, setOpen] = (0, import_react12.useState)(false);
  const anchorRef2 = (0, import_react12.useRef)(null);
  const handleLogout = async () => {
    console.log("Logout");
  };
  const handleClose = (event) => {
    if (anchorRef2.current && anchorRef2.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };
  const handleListItemClick = (event, index, route = "") => {
    setSelectedIndex(index);
    handleClose(event);
    if (route && route !== "") {
      navigate(route);
    }
  };
  const handleToggle = () => {
    setOpen((prevOpen2) => !prevOpen2);
  };
  const prevOpen = (0, import_react12.useRef)(open);
  (0, import_react12.useEffect)(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef2.current.focus();
    }
    prevOpen.current = open;
  }, [open]);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(import_jsx_dev_runtime7.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
      Chip_default,
      {
        sx: {
          height: "48px",
          alignItems: "center",
          borderRadius: "27px",
          transition: "all .2s ease-in-out",
          borderColor: theme2.palette.primary.light,
          backgroundColor: theme2.palette.primary.light,
          '&[aria-controls="menu-list-grow"], &:hover': {
            borderColor: theme2.palette.primary.main,
            background: `${theme2.palette.primary.main}!important`,
            color: theme2.palette.primary.light,
            "& svg": {
              stroke: theme2.palette.primary.light
            }
          },
          "& .MuiChip-label": {
            lineHeight: 0
          }
        },
        icon: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
          Avatar_default,
          {
            src: user_round_default,
            sx: {
              ...theme2.typography.mediumAvatar,
              margin: "8px 0 8px 8px !important",
              cursor: "pointer"
            },
            ref: anchorRef2,
            "aria-controls": open ? "menu-list-grow" : void 0,
            "aria-haspopup": "true",
            color: "inherit"
          },
          void 0,
          false,
          {
            fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
            lineNumber: 112,
            columnNumber: 21
          },
          this
        ),
        label: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(IconSettings, { stroke: 1.5, size: "1.5rem", color: theme2.palette.primary.main }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
          lineNumber: 125,
          columnNumber: 24
        }, this),
        variant: "outlined",
        ref: anchorRef2,
        "aria-controls": open ? "menu-list-grow" : void 0,
        "aria-haspopup": "true",
        onClick: handleToggle,
        color: "primary"
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
        lineNumber: 91,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
      Popper_default,
      {
        placement: "bottom-end",
        open,
        anchorEl: anchorRef2.current,
        role: void 0,
        transition: true,
        disablePortal: true,
        popperOptions: {
          modifiers: [
            {
              name: "offset",
              options: {
                offset: [0, 14]
              }
            }
          ]
        },
        children: ({ TransitionProps }) => /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Transitions_default, { in: open, ...TransitionProps, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Paper_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(ClickAwayListener_default, { onClickAway: handleClose, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(MainCard_default, { border: false, elevation: 16, content: false, boxShadow: true, shadow: theme2.shadows[16], children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Box_default, { sx: { p: 2 }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Stack_default, { children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Stack_default, { direction: "row", spacing: 0.5, alignItems: "center", children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "h4", children: "Good Morning," }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 159,
                  columnNumber: 49
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { component: "span", variant: "h4", sx: { fontWeight: 400 }, children: "Johne Doe" }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 160,
                  columnNumber: 49
                }, this)
              ] }, void 0, true, {
                fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                lineNumber: 158,
                columnNumber: 45
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "subtitle2", children: "Project Admin" }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                lineNumber: 164,
                columnNumber: 45
              }, this)
            ] }, void 0, true, {
              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
              lineNumber: 157,
              columnNumber: 41
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
              OutlinedInput_default,
              {
                sx: { width: "100%", pr: 1, pl: 2, my: 2 },
                id: "input-search-profile",
                value,
                onChange: (e) => setValue(e.target.value),
                placeholder: "Search profile options",
                startAdornment: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(InputAdornment_default, { position: "start", children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(IconSearch, { stroke: 1.5, size: "1rem", color: theme2.palette.grey[500] }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 174,
                  columnNumber: 53
                }, this) }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 173,
                  columnNumber: 49
                }, this),
                "aria-describedby": "search-helper-text",
                inputProps: {
                  "aria-label": "weight"
                }
              },
              void 0,
              false,
              {
                fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                lineNumber: 166,
                columnNumber: 41
              },
              this
            ),
            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Divider_default, {}, void 0, false, {
              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
              lineNumber: 182,
              columnNumber: 41
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
            lineNumber: 156,
            columnNumber: 37
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
            import_react_perfect_scrollbar2.default,
            {
              style: {
                height: "100%",
                maxHeight: "calc(100vh - 250px)",
                overflowX: "hidden"
              },
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Box_default, { sx: { p: 2 }, children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(UpgradePlanCard_default, {}, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 192,
                  columnNumber: 45
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Divider_default, {}, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 193,
                  columnNumber: 45
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                  Card_default,
                  {
                    sx: {
                      bgcolor: theme2.palette.primary.light,
                      my: 2
                    },
                    children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(CardContent_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { container: true, spacing: 3, direction: "column", children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, container: true, alignItems: "center", justifyContent: "space-between", children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "subtitle1", children: "Start DND Mode" }, void 0, false, {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 205,
                          columnNumber: 69
                        }, this) }, void 0, false, {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 204,
                          columnNumber: 65
                        }, this),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                          Switch_default,
                          {
                            color: "primary",
                            checked: sdm,
                            onChange: (e) => setSdm(e.target.checked),
                            name: "sdm",
                            size: "small"
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                            lineNumber: 208,
                            columnNumber: 69
                          },
                          this
                        ) }, void 0, false, {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 207,
                          columnNumber: 65
                        }, this)
                      ] }, void 0, true, {
                        fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                        lineNumber: 203,
                        columnNumber: 61
                      }, this) }, void 0, false, {
                        fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                        lineNumber: 202,
                        columnNumber: 57
                      }, this),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, container: true, alignItems: "center", justifyContent: "space-between", children: [
                        /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "subtitle1", children: "Allow Notifications" }, void 0, false, {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 221,
                          columnNumber: 69
                        }, this) }, void 0, false, {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 220,
                          columnNumber: 65
                        }, this),
                        /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                          Switch_default,
                          {
                            checked: notification,
                            onChange: (e) => setNotification(e.target.checked),
                            name: "sdm",
                            size: "small"
                          },
                          void 0,
                          false,
                          {
                            fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                            lineNumber: 224,
                            columnNumber: 69
                          },
                          this
                        ) }, void 0, false, {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 223,
                          columnNumber: 65
                        }, this)
                      ] }, void 0, true, {
                        fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                        lineNumber: 219,
                        columnNumber: 61
                      }, this) }, void 0, false, {
                        fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                        lineNumber: 218,
                        columnNumber: 57
                      }, this)
                    ] }, void 0, true, {
                      fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                      lineNumber: 201,
                      columnNumber: 53
                    }, this) }, void 0, false, {
                      fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                      lineNumber: 200,
                      columnNumber: 49
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                    lineNumber: 194,
                    columnNumber: 45
                  },
                  this
                ),
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Divider_default, {}, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                  lineNumber: 236,
                  columnNumber: 45
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                  List_default,
                  {
                    component: "nav",
                    sx: {
                      width: "100%",
                      maxWidth: 350,
                      minWidth: 300,
                      backgroundColor: theme2.palette.background.paper,
                      borderRadius: "10px",
                      [theme2.breakpoints.down("md")]: {
                        minWidth: "100%"
                      },
                      "& .MuiListItemButton-root": {
                        mt: 0.5
                      }
                    },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                        ListItemButton_default,
                        {
                          sx: {
                            borderRadius: `${customization.borderRadius}px`
                          },
                          selected: selectedIndex === 0,
                          onClick: (event) => handleListItemClick(event, 0, "#"),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(ListItemIcon_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(IconSettings, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 261,
                              columnNumber: 57
                            }, this) }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 260,
                              columnNumber: 53
                            }, this),
                            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(ListItemText_default, { primary: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "body2", children: "Account Settings" }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 263,
                              columnNumber: 76
                            }, this) }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 263,
                              columnNumber: 53
                            }, this)
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 253,
                          columnNumber: 49
                        },
                        this
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                        ListItemButton_default,
                        {
                          sx: {
                            borderRadius: `${customization.borderRadius}px`
                          },
                          selected: selectedIndex === 1,
                          onClick: (event) => handleListItemClick(event, 1, "#"),
                          children: [
                            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(ListItemIcon_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(IconUser, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 273,
                              columnNumber: 57
                            }, this) }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 272,
                              columnNumber: 53
                            }, this),
                            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                              ListItemText_default,
                              {
                                primary: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { container: true, spacing: 1, justifyContent: "space-between", children: [
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "body2", children: "Social Profile" }, void 0, false, {
                                    fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                                    lineNumber: 279,
                                    columnNumber: 69
                                  }, this) }, void 0, false, {
                                    fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                                    lineNumber: 278,
                                    columnNumber: 65
                                  }, this),
                                  /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                                    Chip_default,
                                    {
                                      label: "02",
                                      size: "small",
                                      sx: {
                                        bgcolor: theme2.palette.warning.dark,
                                        color: theme2.palette.background.default
                                      }
                                    },
                                    void 0,
                                    false,
                                    {
                                      fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                                      lineNumber: 282,
                                      columnNumber: 69
                                    },
                                    this
                                  ) }, void 0, false, {
                                    fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                                    lineNumber: 281,
                                    columnNumber: 65
                                  }, this)
                                ] }, void 0, true, {
                                  fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                                  lineNumber: 277,
                                  columnNumber: 61
                                }, this)
                              },
                              void 0,
                              false,
                              {
                                fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                                lineNumber: 275,
                                columnNumber: 53
                              },
                              this
                            )
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 265,
                          columnNumber: 49
                        },
                        this
                      ),
                      /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(
                        ListItemButton_default,
                        {
                          sx: {
                            borderRadius: `${customization.borderRadius}px`
                          },
                          selected: selectedIndex === 4,
                          onClick: handleLogout,
                          children: [
                            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(ListItemIcon_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(IconLogout, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 303,
                              columnNumber: 57
                            }, this) }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 302,
                              columnNumber: 53
                            }, this),
                            /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(ListItemText_default, { primary: /* @__PURE__ */ (0, import_jsx_dev_runtime7.jsxDEV)(Typography_default, { variant: "body2", children: "Logout" }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 305,
                              columnNumber: 76
                            }, this) }, void 0, false, {
                              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                              lineNumber: 305,
                              columnNumber: 53
                            }, this)
                          ]
                        },
                        void 0,
                        true,
                        {
                          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                          lineNumber: 295,
                          columnNumber: 49
                        },
                        this
                      )
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                    lineNumber: 237,
                    columnNumber: 45
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
                lineNumber: 191,
                columnNumber: 41
              }, this)
            },
            void 0,
            false,
            {
              fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
              lineNumber: 184,
              columnNumber: 37
            },
            this
          )
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
          lineNumber: 155,
          columnNumber: 33
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
          lineNumber: 154,
          columnNumber: 29
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
          lineNumber: 153,
          columnNumber: 25
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
          lineNumber: 152,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
        lineNumber: 133,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Header/ProfileSection/index.js",
    lineNumber: 90,
    columnNumber: 9
  }, this);
};
var ProfileSection_default = ProfileSection;

// app/layout/MainLayout/Header/NotificationSection/index.js
var import_react14 = __toESM(require_react());
var import_react_perfect_scrollbar3 = __toESM(require_lib());

// app/layout/MainLayout/Header/NotificationSection/NotificationList.js
var import_jsx_dev_runtime8 = __toESM(require_jsx_dev_runtime());
var ListItemWrapper = styled_default("div")(({ theme: theme2 }) => ({
  cursor: "pointer",
  padding: 16,
  "&:hover": {
    background: theme2.palette.primary?.light
  },
  "& .MuiListItem-root": {
    padding: 0
  }
}));
var NotificationList = () => {
  const theme2 = useTheme();
  const chipSX = {
    height: 24,
    padding: "0 6px"
  };
  const chipErrorSX = {
    ...chipSX,
    color: theme2.palette.orange?.dark,
    backgroundColor: theme2.palette.orange?.light,
    marginRight: "5px"
  };
  const chipWarningSX = {
    ...chipSX,
    color: theme2.palette.warning?.dark,
    backgroundColor: theme2.palette.warning?.light
  };
  const chipSuccessSX = {
    ...chipSX,
    color: theme2.palette.success?.dark,
    backgroundColor: theme2.palette.success?.light,
    height: 28
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
    List_default,
    {
      sx: {
        width: "100%",
        maxWidth: 330,
        py: 0,
        borderRadius: "10px",
        [theme2.breakpoints.down("md")]: {
          maxWidth: 300
        },
        "& .MuiListItemSecondaryAction-root": {
          top: 22
        },
        "& .MuiDivider-root": {
          my: 0
        },
        "& .list-container": {
          pl: 7
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemWrapper, { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItem_default, { alignItems: "center", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemAvatar_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Avatar_default, { alt: "John Doe", src: user_round_default }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 89,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 88,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemText_default, { primary: "John Doe" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 91,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemSecondaryAction_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, justifyContent: "flex-end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "caption", display: "block", gutterBottom: true, children: "2 min ago" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 95,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 94,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 93,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 92,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 87,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, direction: "column", className: "list-container", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, sx: { pb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle2", children: "It is a long established fact that a reader will be distracted" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 104,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 103,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Chip_default, { label: "Unread", sx: chipErrorSX }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 109,
                columnNumber: 33
              }, this) }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 108,
                columnNumber: 29
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Chip_default, { label: "New", sx: chipWarningSX }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 112,
                columnNumber: 33
              }, this) }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 111,
                columnNumber: 29
              }, this)
            ] }, void 0, true, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 107,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 106,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 102,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 86,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Divider_default, {}, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 118,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemWrapper, { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItem_default, { alignItems: "center", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemAvatar_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
              Avatar_default,
              {
                sx: {
                  color: theme2.palette.success?.dark,
                  backgroundColor: theme2.palette.success?.light,
                  border: "none",
                  borderColor: theme2.palette.success.main
                },
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(IconBuildingStore, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 130,
                  columnNumber: 29
                }, this)
              },
              void 0,
              false,
              {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 122,
                columnNumber: 25
              },
              this
            ) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 121,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemText_default, { primary: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle1", children: "Store Verification Done" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 133,
              columnNumber: 44
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 133,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemSecondaryAction_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, justifyContent: "flex-end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "caption", display: "block", gutterBottom: true, children: "2 min ago" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 137,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 136,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 135,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 134,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 120,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, direction: "column", className: "list-container", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, sx: { pb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle2", children: "We have successfully received your request." }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 146,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 145,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Chip_default, { label: "Unread", sx: chipErrorSX }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 151,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 150,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 149,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 148,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 144,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 119,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Divider_default, {}, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 157,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemWrapper, { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItem_default, { alignItems: "center", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemAvatar_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
              Avatar_default,
              {
                sx: {
                  color: theme2.palette.primary?.dark,
                  backgroundColor: theme2.palette.primary?.light,
                  border: "none",
                  borderColor: theme2.palette.primary.main
                },
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(IconMailbox, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 169,
                  columnNumber: 29
                }, this)
              },
              void 0,
              false,
              {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 161,
                columnNumber: 25
              },
              this
            ) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 160,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemText_default, { primary: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle1", children: "Check Your Mail." }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 172,
              columnNumber: 44
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 172,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemSecondaryAction_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, justifyContent: "flex-end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "caption", display: "block", gutterBottom: true, children: "2 min ago" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 176,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 175,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 174,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 173,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 159,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, direction: "column", className: "list-container", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, sx: { pb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle2", children: "All done! Now check your inbox as you're in for a sweet treat!" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 185,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 184,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
              Button_default,
              {
                variant: "contained",
                disableElevation: true,
                endIcon: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(import_jsx_dev_runtime8.Fragment, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(IconBrandTelegram, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 195,
                  columnNumber: 45
                }, this) }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 194,
                  columnNumber: 41
                }, this),
                children: "Mail"
              },
              void 0,
              false,
              {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 190,
                columnNumber: 33
              },
              this
            ) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 189,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 188,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 187,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 183,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 158,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Divider_default, {}, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 206,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemWrapper, { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItem_default, { alignItems: "center", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemAvatar_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Avatar_default, { alt: "John Doe", src: user_round_default }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 210,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 209,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemText_default, { primary: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle1", children: "John Doe" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 212,
              columnNumber: 44
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 212,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemSecondaryAction_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, justifyContent: "flex-end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "caption", display: "block", gutterBottom: true, children: "2 min ago" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 216,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 215,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 214,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 213,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 208,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, direction: "column", className: "list-container", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, sx: { pb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { component: "span", variant: "subtitle2", children: [
              "Uploaded two file on \xA0",
              /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { component: "span", variant: "h6", children: "21 Jan 2020" }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 227,
                columnNumber: 29
              }, this)
            ] }, void 0, true, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 225,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 224,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(
              Card_default,
              {
                sx: {
                  backgroundColor: theme2.palette.secondary?.light
                },
                children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(CardContent_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, direction: "column", children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Stack_default, { direction: "row", spacing: 2, children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(IconPhoto, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                    fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                    lineNumber: 244,
                    columnNumber: 53
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle1", children: "demo.jpg" }, void 0, false, {
                    fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                    lineNumber: 245,
                    columnNumber: 53
                  }, this)
                ] }, void 0, true, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 243,
                  columnNumber: 49
                }, this) }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 242,
                  columnNumber: 45
                }, this) }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 241,
                  columnNumber: 41
                }, this) }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                  lineNumber: 240,
                  columnNumber: 37
                }, this)
              },
              void 0,
              false,
              {
                fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
                lineNumber: 235,
                columnNumber: 33
              },
              this
            ) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 234,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 233,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 232,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 223,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 207,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Divider_default, {}, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 256,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemWrapper, { children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItem_default, { alignItems: "center", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemAvatar_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Avatar_default, { alt: "John Doe", src: user_round_default }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 260,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 259,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemText_default, { primary: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle1", children: "John Doe" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 262,
              columnNumber: 44
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 262,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(ListItemSecondaryAction_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, justifyContent: "flex-end", children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "caption", display: "block", gutterBottom: true, children: "2 min ago" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 266,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 265,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 264,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 263,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 258,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, direction: "column", className: "list-container", children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, sx: { pb: 2 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Typography_default, { variant: "subtitle2", children: "It is a long established fact that a reader will be distracted" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 275,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 274,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { container: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime8.jsxDEV)(Chip_default, { label: "Confirmation of Account.", sx: chipSuccessSX }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 280,
              columnNumber: 33
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 279,
              columnNumber: 29
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 278,
              columnNumber: 25
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
              lineNumber: 277,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
            lineNumber: 273,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
          lineNumber: 257,
          columnNumber: 13
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "app/layout/MainLayout/Header/NotificationSection/NotificationList.js",
      lineNumber: 66,
      columnNumber: 9
    },
    this
  );
};
var NotificationList_default = NotificationList;

// app/layout/MainLayout/Header/NotificationSection/index.js
var import_jsx_dev_runtime9 = __toESM(require_jsx_dev_runtime());
var status = [
  {
    value: "all",
    label: "All Notification"
  },
  {
    value: "new",
    label: "New"
  },
  {
    value: "unread",
    label: "Unread"
  },
  {
    value: "other",
    label: "Other"
  }
];
var NotificationSection = () => {
  const theme2 = useTheme();
  const matchesXs = useMediaQuery(theme2.breakpoints.down("md"));
  const [open, setOpen] = (0, import_react14.useState)(false);
  const [value, setValue] = (0, import_react14.useState)("");
  const anchorRef2 = (0, import_react14.useRef)(null);
  const handleToggle = () => {
    setOpen((prevOpen2) => !prevOpen2);
  };
  const handleClose = (event) => {
    if (anchorRef2.current && anchorRef2.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };
  const prevOpen = (0, import_react14.useRef)(open);
  (0, import_react14.useEffect)(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef2.current.focus();
    }
    prevOpen.current = open;
  }, [open]);
  const handleChange = (event) => {
    if (event?.target.value)
      setValue(event?.target.value);
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(import_jsx_dev_runtime9.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
      Box_default,
      {
        sx: {
          ml: 2,
          mr: 3,
          [theme2.breakpoints.down("md")]: {
            mr: 2
          }
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(ButtonBase_default, { sx: { borderRadius: "12px" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
          Avatar_default,
          {
            variant: "rounded",
            sx: {
              ...theme2.typography.commonAvatar,
              ...theme2.typography.mediumAvatar,
              transition: "all .2s ease-in-out",
              background: theme2.palette.secondary.light,
              color: theme2.palette.secondary.dark,
              '&[aria-controls="menu-list-grow"],&:hover': {
                background: theme2.palette.secondary.dark,
                color: theme2.palette.secondary.light
              }
            },
            ref: anchorRef2,
            "aria-controls": open ? "menu-list-grow" : void 0,
            "aria-haspopup": "true",
            onClick: handleToggle,
            color: "inherit",
            children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(IconBell, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
              lineNumber: 122,
              columnNumber: 25
            }, this)
          },
          void 0,
          false,
          {
            fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
            lineNumber: 103,
            columnNumber: 21
          },
          this
        ) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
          lineNumber: 102,
          columnNumber: 17
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
        lineNumber: 93,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
      Popper_default,
      {
        placement: matchesXs ? "bottom" : "bottom-end",
        open,
        anchorEl: anchorRef2.current,
        role: void 0,
        transition: true,
        disablePortal: true,
        popperOptions: {
          modifiers: [
            {
              name: "offset",
              options: {
                offset: [matchesXs ? 5 : 0, 20]
              }
            }
          ]
        },
        children: ({ TransitionProps }) => /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Transitions_default, { position: matchesXs ? "top" : "top-right", in: open, ...TransitionProps, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Paper_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(ClickAwayListener_default, { onClickAway: handleClose, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(MainCard_default, { border: false, elevation: 16, content: false, boxShadow: true, shadow: theme2.shadows[16], children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { container: true, direction: "column", spacing: 2, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { container: true, alignItems: "center", justifyContent: "space-between", sx: { pt: 2, px: 2 }, children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Stack_default, { direction: "row", spacing: 2, children: [
                /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Typography_default, { variant: "subtitle1", children: "All Notification" }, void 0, false, {
                  fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                  lineNumber: 154,
                  columnNumber: 57
                }, this),
                /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                  Chip_default,
                  {
                    size: "small",
                    label: "01",
                    sx: {
                      color: theme2.palette.background.default,
                      bgcolor: theme2.palette.warning.dark
                    }
                  },
                  void 0,
                  false,
                  {
                    fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                    lineNumber: 155,
                    columnNumber: 57
                  },
                  this
                )
              ] }, void 0, true, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                lineNumber: 153,
                columnNumber: 53
              }, this) }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                lineNumber: 152,
                columnNumber: 49
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Typography_default, { component: Link, to: "#", variant: "subtitle2", color: "primary", children: "Mark as all read" }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                lineNumber: 166,
                columnNumber: 53
              }, this) }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                lineNumber: 165,
                columnNumber: 49
              }, this)
            ] }, void 0, true, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
              lineNumber: 151,
              columnNumber: 45
            }, this) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
              lineNumber: 150,
              columnNumber: 41
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
              import_react_perfect_scrollbar3.default,
              {
                style: {
                  height: "100%",
                  maxHeight: "calc(100vh - 205px)",
                  overflowX: "hidden"
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { container: true, direction: "column", spacing: 2, children: [
                    /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Box_default, { sx: { px: 2, pt: 0.25 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(
                      TextField_default,
                      {
                        id: "outlined-select-currency-native",
                        select: true,
                        fullWidth: true,
                        value,
                        onChange: handleChange,
                        SelectProps: {
                          native: true
                        },
                        children: status.map((option) => /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)("option", { value: option.value, children: option.label }, option.value, false, {
                          fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                          lineNumber: 194,
                          columnNumber: 69
                        }, this))
                      },
                      void 0,
                      false,
                      {
                        fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                        lineNumber: 183,
                        columnNumber: 61
                      },
                      this
                    ) }, void 0, false, {
                      fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                      lineNumber: 182,
                      columnNumber: 57
                    }, this) }, void 0, false, {
                      fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                      lineNumber: 181,
                      columnNumber: 53
                    }, this),
                    /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Grid_default, { item: true, xs: 12, p: 0, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Divider_default, { sx: { my: 0 } }, void 0, false, {
                      fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                      lineNumber: 202,
                      columnNumber: 57
                    }, this) }, void 0, false, {
                      fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                      lineNumber: 201,
                      columnNumber: 53
                    }, this)
                  ] }, void 0, true, {
                    fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                    lineNumber: 180,
                    columnNumber: 49
                  }, this),
                  /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(NotificationList_default, {}, void 0, false, {
                    fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                    lineNumber: 205,
                    columnNumber: 49
                  }, this)
                ]
              },
              void 0,
              true,
              {
                fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
                lineNumber: 173,
                columnNumber: 45
              },
              this
            ) }, void 0, false, {
              fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
              lineNumber: 172,
              columnNumber: 41
            }, this)
          ] }, void 0, true, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
            lineNumber: 149,
            columnNumber: 37
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Divider_default, {}, void 0, false, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
            lineNumber: 209,
            columnNumber: 37
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(CardActions_default, { sx: { p: 1.25, justifyContent: "center" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime9.jsxDEV)(Button_default, { size: "small", disableElevation: true, children: "View All" }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
            lineNumber: 211,
            columnNumber: 41
          }, this) }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
            lineNumber: 210,
            columnNumber: 37
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
          lineNumber: 148,
          columnNumber: 33
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
          lineNumber: 147,
          columnNumber: 29
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
          lineNumber: 146,
          columnNumber: 25
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
          lineNumber: 145,
          columnNumber: 21
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
        lineNumber: 126,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Header/NotificationSection/index.js",
    lineNumber: 92,
    columnNumber: 9
  }, this);
};
var NotificationSection_default = NotificationSection;

// app/layout/MainLayout/Header/index.js
var import_prop_types7 = __toESM(require_prop_types());
var import_jsx_dev_runtime10 = __toESM(require_jsx_dev_runtime());
var Header = ({ handleLeftDrawerToggle }) => {
  const theme2 = useTheme();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(import_jsx_dev_runtime10.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
      Box_default,
      {
        sx: {
          width: 228,
          display: "flex",
          [theme2.breakpoints.down("md")]: {
            width: "auto"
          }
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(Box_default, { component: "span", sx: { display: { xs: "none", md: "block" }, flexGrow: 1 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(LogoSection_default, {}, void 0, false, {
            fileName: "app/layout/MainLayout/Header/index.js",
            lineNumber: 35,
            columnNumber: 21
          }, this) }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/index.js",
            lineNumber: 34,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(ButtonBase_default, { sx: { borderRadius: "12px", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(
            Avatar_default,
            {
              variant: "rounded",
              sx: {
                ...theme2.typography.commonAvatar,
                ...theme2.typography.mediumAvatar,
                transition: "all .2s ease-in-out",
                background: theme2.palette.secondary.light,
                color: theme2.palette.secondary.dark,
                "&:hover": {
                  background: theme2.palette.secondary.dark,
                  color: theme2.palette.secondary.light
                }
              },
              onClick: handleLeftDrawerToggle,
              color: "inherit",
              children: /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(IconMenu2, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
                fileName: "app/layout/MainLayout/Header/index.js",
                lineNumber: 54,
                columnNumber: 25
              }, this)
            },
            void 0,
            false,
            {
              fileName: "app/layout/MainLayout/Header/index.js",
              lineNumber: 38,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "app/layout/MainLayout/Header/index.js",
            lineNumber: 37,
            columnNumber: 17
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "app/layout/MainLayout/Header/index.js",
        lineNumber: 25,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(SearchSection_default, {}, void 0, false, {
      fileName: "app/layout/MainLayout/Header/index.js",
      lineNumber: 60,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(Box_default, { sx: { flexGrow: 1 } }, void 0, false, {
      fileName: "app/layout/MainLayout/Header/index.js",
      lineNumber: 61,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(Box_default, { sx: { flexGrow: 1 } }, void 0, false, {
      fileName: "app/layout/MainLayout/Header/index.js",
      lineNumber: 62,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(NotificationSection_default, {}, void 0, false, {
      fileName: "app/layout/MainLayout/Header/index.js",
      lineNumber: 65,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime10.jsxDEV)(ProfileSection_default, {}, void 0, false, {
      fileName: "app/layout/MainLayout/Header/index.js",
      lineNumber: 66,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Header/index.js",
    lineNumber: 23,
    columnNumber: 9
  }, this);
};
Header.propTypes = {
  handleLeftDrawerToggle: import_prop_types7.default.func
};
var Header_default = Header;

// app/layout/MainLayout/Sidebar/index.js
var import_react_perfect_scrollbar4 = __toESM(require_lib());
var import_react_device_detect = __toESM(require_lib2());
var import_prop_types12 = __toESM(require_prop_types());

// app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js
var import_react16 = __toESM(require_react());
var import_prop_types8 = __toESM(require_prop_types());
var import_FiberManualRecord = __toESM(require_FiberManualRecord());
var import_jsx_dev_runtime11 = __toESM(require_jsx_dev_runtime());
var NavItem = ({ item, level }) => {
  const theme2 = useTheme();
  const dispatch = useDispatch();
  const customization = useSelector((state) => state.customization);
  const matchesSM = useMediaQuery(theme2.breakpoints.down("lg"));
  const Icon = item.icon;
  const itemIcon = item?.icon ? /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(Icon, { stroke: 1.5, size: "1.3rem" }, void 0, false, {
    fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
    lineNumber: 28,
    columnNumber: 9
  }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(
    import_FiberManualRecord.default,
    {
      sx: {
        width: customization.isOpen.findIndex((id) => id === item?.id) > -1 ? 8 : 6,
        height: customization.isOpen.findIndex((id) => id === item?.id) > -1 ? 8 : 6
      },
      fontSize: level > 0 ? "inherit" : "medium"
    },
    void 0,
    false,
    {
      fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
      lineNumber: 30,
      columnNumber: 9
    },
    this
  );
  let itemTarget = "_self";
  if (item.target) {
    itemTarget = "_blank";
  }
  let listItemProps = {
    component: (0, import_react16.forwardRef)((props, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(Link, { ref, ...props, to: item.url, target: itemTarget }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
      lineNumber: 45,
      columnNumber: 47
    }, this))
  };
  if (item?.external) {
    listItemProps = { component: "a", href: item.url, target: itemTarget };
  }
  const itemHandler = (id) => {
    dispatch({ type: MENU_OPEN, id });
    if (matchesSM)
      dispatch({ type: SET_MENU, opened: false });
  };
  (0, import_react16.useEffect)(() => {
    const currentIndex = document.location.pathname.toString().split("/").findIndex((id) => id === item.id);
    if (currentIndex > -1) {
      dispatch({ type: MENU_OPEN, id: item.id });
    }
  }, []);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(
    ListItemButton_default,
    {
      ...listItemProps,
      disabled: item.disabled,
      sx: {
        borderRadius: `${customization.borderRadius}px`,
        mb: 0.5,
        alignItems: "flex-start",
        backgroundColor: level > 1 ? "transparent !important" : "inherit",
        py: level > 1 ? 1 : 1.25,
        pl: `${level * 24}px`
      },
      selected: customization.isOpen.findIndex((id) => id === item.id) > -1,
      onClick: () => itemHandler(item.id),
      children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(ListItemIcon_default, { sx: { my: "auto", minWidth: !item?.icon ? 18 : 36 }, children: itemIcon }, void 0, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
          lineNumber: 83,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(
          ListItemText_default,
          {
            primary: /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(Typography_default, { variant: customization.isOpen.findIndex((id) => id === item.id) > -1 ? "h5" : "body1", color: "inherit", children: item.title }, void 0, false, {
              fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
              lineNumber: 86,
              columnNumber: 21
            }, this),
            secondary: item.caption && /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(Typography_default, { variant: "caption", sx: { ...theme2.typography.subMenuCaption }, display: "block", gutterBottom: true, children: item.caption }, void 0, false, {
              fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
              lineNumber: 92,
              columnNumber: 25
            }, this)
          },
          void 0,
          false,
          {
            fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
            lineNumber: 84,
            columnNumber: 13
          },
          this
        ),
        item.chip && /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(
          Chip_default,
          {
            color: item.chip.color,
            variant: item.chip.variant,
            size: item.chip.size,
            label: item.chip.label,
            avatar: item.chip.avatar && /* @__PURE__ */ (0, import_jsx_dev_runtime11.jsxDEV)(Avatar_default, { children: item.chip.avatar }, void 0, false, {
              fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
              lineNumber: 104,
              columnNumber: 49
            }, this)
          },
          void 0,
          false,
          {
            fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
            lineNumber: 99,
            columnNumber: 17
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "app/layout/MainLayout/Sidebar/MenuList/NavItem/index.js",
      lineNumber: 69,
      columnNumber: 9
    },
    this
  );
};
NavItem.propTypes = {
  item: import_prop_types8.default.object,
  level: import_prop_types8.default.number
};
var NavItem_default = NavItem;

// app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js
var import_react18 = __toESM(require_react());
var import_prop_types9 = __toESM(require_prop_types());
var import_FiberManualRecord2 = __toESM(require_FiberManualRecord());
var import_jsx_dev_runtime12 = __toESM(require_jsx_dev_runtime());
var NavCollapse = ({ menu, level }) => {
  const theme2 = useTheme();
  const customization = useSelector((state) => state.customization);
  const [open, setOpen] = (0, import_react18.useState)(false);
  const [selected, setSelected] = (0, import_react18.useState)(null);
  const handleClick = () => {
    setOpen(!open);
    setSelected(!selected ? menu.id : null);
  };
  const { pathname } = useLocation();
  const checkOpenForParent = (child, id) => {
    child.forEach((item) => {
      if (item.url === pathname) {
        setOpen(true);
        setSelected(id);
      }
    });
  };
  (0, import_react18.useEffect)(() => {
    setOpen(false);
    setSelected(null);
    if (menu.children) {
      menu.children.forEach((item) => {
        if (item.children?.length) {
          checkOpenForParent(item.children, menu.id);
        }
        if (item.url === pathname) {
          setSelected(menu.id);
          setOpen(true);
        }
      });
    }
  }, [pathname, menu.children]);
  const menus = menu.children?.map((item) => {
    switch (item.type) {
      case "collapse":
        return /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(NavCollapse, { menu: item, level: level + 1 }, item.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
          lineNumber: 66,
          columnNumber: 24
        }, this);
      case "item":
        return /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(NavItem_default, { item, level: level + 1 }, item.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
          lineNumber: 68,
          columnNumber: 24
        }, this);
      default:
        return /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(Typography_default, { variant: "h6", color: "error", align: "center", children: "Menu Items Error" }, item.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
          lineNumber: 71,
          columnNumber: 21
        }, this);
    }
  });
  const Icon = menu.icon;
  const menuIcon = menu.icon ? /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(Icon, { strokeWidth: 1.5, size: "1.3rem", style: { marginTop: "auto", marginBottom: "auto" } }, void 0, false, {
    fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
    lineNumber: 80,
    columnNumber: 9
  }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(
    import_FiberManualRecord2.default,
    {
      sx: {
        width: selected === menu.id ? 8 : 6,
        height: selected === menu.id ? 8 : 6
      },
      fontSize: level > 0 ? "inherit" : "medium"
    },
    void 0,
    false,
    {
      fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
      lineNumber: 82,
      columnNumber: 9
    },
    this
  );
  return /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(import_jsx_dev_runtime12.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(
      ListItemButton_default,
      {
        sx: {
          borderRadius: `${customization.borderRadius}px`,
          mb: 0.5,
          alignItems: "flex-start",
          backgroundColor: level > 1 ? "transparent !important" : "inherit",
          py: level > 1 ? 1 : 1.25,
          pl: `${level * 24}px`
        },
        selected: selected === menu.id,
        onClick: handleClick,
        children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(ListItemIcon_default, { sx: { my: "auto", minWidth: !menu.icon ? 18 : 36 }, children: menuIcon }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
            lineNumber: 105,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(
            ListItemText_default,
            {
              primary: /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(Typography_default, { variant: selected === menu.id ? "h5" : "body1", color: "inherit", sx: { my: "auto" }, children: menu.title }, void 0, false, {
                fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
                lineNumber: 108,
                columnNumber: 25
              }, this),
              secondary: menu.caption && /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(Typography_default, { variant: "caption", sx: { ...theme2.typography.subMenuCaption }, display: "block", gutterBottom: true, children: menu.caption }, void 0, false, {
                fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
                lineNumber: 114,
                columnNumber: 29
              }, this)
            },
            void 0,
            false,
            {
              fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
              lineNumber: 106,
              columnNumber: 17
            },
            this
          ),
          open ? /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(IconChevronUp, { stroke: 1.5, size: "1rem", style: { marginTop: "auto", marginBottom: "auto" } }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
            lineNumber: 121,
            columnNumber: 21
          }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(IconChevronDown, { stroke: 1.5, size: "1rem", style: { marginTop: "auto", marginBottom: "auto" } }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
            lineNumber: 123,
            columnNumber: 21
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
        lineNumber: 93,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(Collapse_default, { in: open, timeout: "auto", unmountOnExit: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime12.jsxDEV)(
      List_default,
      {
        component: "div",
        disablePadding: true,
        sx: {
          position: "relative",
          "&:after": {
            content: "''",
            position: "absolute",
            left: "32px",
            top: 0,
            height: "100%",
            width: "1px",
            opacity: 1,
            background: theme2.palette.primary.light
          }
        },
        children: menus
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
        lineNumber: 127,
        columnNumber: 17
      },
      this
    ) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
      lineNumber: 126,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Sidebar/MenuList/NavCollapse/index.js",
    lineNumber: 92,
    columnNumber: 9
  }, this);
};
NavCollapse.propTypes = {
  menu: import_prop_types9.default.object,
  level: import_prop_types9.default.number
};
var NavCollapse_default = NavCollapse;

// app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js
var import_prop_types10 = __toESM(require_prop_types());
var import_jsx_dev_runtime13 = __toESM(require_jsx_dev_runtime());
var NavGroup = ({ item }) => {
  const theme2 = useTheme();
  const items = item.children?.map((menu) => {
    switch (menu.type) {
      case "collapse":
        return /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(NavCollapse_default, { menu, level: 1 }, menu.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
          lineNumber: 21,
          columnNumber: 24
        }, this);
      case "item":
        return /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(NavItem_default, { item: menu, level: 1 }, menu.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
          lineNumber: 23,
          columnNumber: 24
        }, this);
      default:
        return /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(Typography_default, { variant: "h6", color: "error", align: "center", children: "Menu Items Error" }, menu.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
          lineNumber: 26,
          columnNumber: 21
        }, this);
    }
  });
  return /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(import_jsx_dev_runtime13.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(
      List_default,
      {
        subheader: item.title && /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(Typography_default, { variant: "caption", sx: { ...theme2.typography.menuCaption }, display: "block", gutterBottom: true, children: [
          item.title,
          item.caption && /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(Typography_default, { variant: "caption", sx: { ...theme2.typography.subMenuCaption }, display: "block", gutterBottom: true, children: item.caption }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
            lineNumber: 41,
            columnNumber: 33
          }, this)
        ] }, void 0, true, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
          lineNumber: 38,
          columnNumber: 25
        }, this),
        children: items
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
        lineNumber: 35,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime13.jsxDEV)(Divider_default, { sx: { mt: 0.25, mb: 1.25 } }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
      lineNumber: 53,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Sidebar/MenuList/NavGroup/index.js",
    lineNumber: 34,
    columnNumber: 9
  }, this);
};
NavGroup.propTypes = {
  item: import_prop_types10.default.object
};
var NavGroup_default = NavGroup;

// app/layout/MainLayout/Sidebar/MenuList/index.js
var import_jsx_dev_runtime14 = __toESM(require_jsx_dev_runtime());
var MenuList = () => {
  const navItems = menu_items_default.items.map((item) => {
    switch (item.type) {
      case "group":
        return /* @__PURE__ */ (0, import_jsx_dev_runtime14.jsxDEV)(NavGroup_default, { item }, item.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/index.js",
          lineNumber: 14,
          columnNumber: 24
        }, this);
      default:
        return /* @__PURE__ */ (0, import_jsx_dev_runtime14.jsxDEV)(Typography_default, { variant: "h6", color: "error", align: "center", children: "Menu Items Error" }, item.id, false, {
          fileName: "app/layout/MainLayout/Sidebar/MenuList/index.js",
          lineNumber: 17,
          columnNumber: 21
        }, this);
    }
  });
  return /* @__PURE__ */ (0, import_jsx_dev_runtime14.jsxDEV)(import_jsx_dev_runtime14.Fragment, { children: navItems }, void 0, false, {
    fileName: "app/layout/MainLayout/Sidebar/MenuList/index.js",
    lineNumber: 24,
    columnNumber: 12
  }, this);
};
var MenuList_default = MenuList;

// app/layout/MainLayout/Sidebar/MenuCard/index.js
var import_prop_types11 = __toESM(require_prop_types());
var import_TableChartOutlined = __toESM(require_TableChartOutlined());
var import_jsx_dev_runtime15 = __toESM(require_jsx_dev_runtime());
var BorderLinearProgress = styled_default(LinearProgress_default)(({ theme: theme2 }) => ({
  height: 10,
  borderRadius: 30,
  [`&.${linearProgressClasses_default.colorPrimary}`]: {
    backgroundColor: "#fff"
  },
  [`& .${linearProgressClasses_default.bar}`]: {
    borderRadius: 5,
    backgroundColor: theme2.palette.primary.main
  }
}));
var CardStyle2 = styled_default(Card_default)(({ theme: theme2 }) => ({
  background: theme2.palette.primary.light,
  marginBottom: "22px",
  overflow: "hidden",
  position: "relative",
  "&:after": {
    content: '""',
    position: "absolute",
    width: "157px",
    height: "157px",
    background: theme2.palette.primary[200],
    borderRadius: "50%",
    top: "-105px",
    right: "-96px"
  }
}));
function LinearProgressWithLabel({ value, ...others }) {
  const theme2 = useTheme();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Grid_default, { container: true, direction: "column", spacing: 1, sx: { mt: 1.5 }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Grid_default, { container: true, justifyContent: "space-between", children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Typography_default, { variant: "h6", sx: { color: theme2.palette.primary[800] }, children: "Progress" }, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
        lineNumber: 63,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
        lineNumber: 62,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Typography_default, { variant: "h6", color: "inherit", children: `${Math.round(value)}%` }, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
        lineNumber: 68,
        columnNumber: 25
      }, this) }, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
        lineNumber: 67,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 61,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 60,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Grid_default, { item: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(BorderLinearProgress, { variant: "determinate", value, ...others }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 73,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 72,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
    lineNumber: 59,
    columnNumber: 9
  }, this);
}
LinearProgressWithLabel.propTypes = {
  value: import_prop_types11.default.number
};
var MenuCard = () => {
  const theme2 = useTheme();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(CardStyle2, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(CardContent_default, { sx: { p: 2 }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(List_default, { sx: { p: 0, m: 0 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(ListItem_default, { alignItems: "flex-start", disableGutters: true, sx: { p: 0 }, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(ListItemAvatar_default, { sx: { mt: 0 }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(
        Avatar_default,
        {
          variant: "rounded",
          sx: {
            ...theme2.typography.commonAvatar,
            ...theme2.typography.largeAvatar,
            color: theme2.palette.primary.main,
            border: "none",
            borderColor: theme2.palette.primary.main,
            background: "#fff",
            marginRight: "12px"
          },
          children: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(import_TableChartOutlined.default, { fontSize: "inherit" }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
            lineNumber: 106,
            columnNumber: 33
          }, this)
        },
        void 0,
        false,
        {
          fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
          lineNumber: 94,
          columnNumber: 29
        },
        this
      ) }, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
        lineNumber: 93,
        columnNumber: 25
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(
        ListItemText_default,
        {
          sx: { mt: 0 },
          primary: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Typography_default, { variant: "subtitle1", sx: { color: theme2.palette.primary[800] }, children: "Get Extra Space" }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
            lineNumber: 112,
            columnNumber: 33
          }, this),
          secondary: /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(Typography_default, { variant: "caption", children: " 28/23 GB" }, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
            lineNumber: 116,
            columnNumber: 40
          }, this)
        },
        void 0,
        false,
        {
          fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
          lineNumber: 109,
          columnNumber: 25
        },
        this
      )
    ] }, void 0, true, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 92,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 91,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime15.jsxDEV)(LinearProgressWithLabel, { value: 80 }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
      lineNumber: 120,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
    lineNumber: 90,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/layout/MainLayout/Sidebar/MenuCard/index.js",
    lineNumber: 89,
    columnNumber: 9
  }, this);
};
var MenuCard_default = MenuCard;

// app/layout/MainLayout/Sidebar/index.js
var import_jsx_dev_runtime16 = __toESM(require_jsx_dev_runtime());
var Sidebar = ({ drawerOpen, drawerToggle, window: window2 }) => {
  const theme2 = useTheme();
  const matchUpMd = useMediaQuery(theme2.breakpoints.up("md"));
  const drawer = /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(import_jsx_dev_runtime16.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(Box_default, { sx: { display: { xs: "block", md: "none" } }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(Box_default, { sx: { display: "flex", p: 2, mx: "auto" }, children: /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(LogoSection_default, {}, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 28,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 27,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 26,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(import_react_device_detect.BrowserView, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(
      import_react_perfect_scrollbar4.default,
      {
        component: "div",
        style: {
          height: !matchUpMd ? "calc(100vh - 56px)" : "calc(100vh - 88px)",
          paddingLeft: "16px",
          paddingRight: "16px"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(MenuList_default, {}, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/index.js",
            lineNumber: 40,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(MenuCard_default, {}, void 0, false, {
            fileName: "app/layout/MainLayout/Sidebar/index.js",
            lineNumber: 41,
            columnNumber: 21
          }, this)
        ]
      },
      void 0,
      true,
      {
        fileName: "app/layout/MainLayout/Sidebar/index.js",
        lineNumber: 32,
        columnNumber: 17
      },
      this
    ) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 31,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(import_react_device_detect.MobileView, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(Box_default, { sx: { px: 2 }, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(MenuList_default, {}, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/index.js",
        lineNumber: 46,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(MenuCard_default, {}, void 0, false, {
        fileName: "app/layout/MainLayout/Sidebar/index.js",
        lineNumber: 47,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 45,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 44,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/Sidebar/index.js",
    lineNumber: 25,
    columnNumber: 9
  }, this);
  const container = window2 !== void 0 ? () => window2.document.body : void 0;
  return /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(Box_default, { component: "nav", sx: { flexShrink: { md: 0 }, width: matchUpMd ? drawerWidth : "auto" }, "aria-label": "mailbox folders", children: /* @__PURE__ */ (0, import_jsx_dev_runtime16.jsxDEV)(
    Drawer_default,
    {
      container,
      variant: matchUpMd ? "persistent" : "temporary",
      anchor: "left",
      open: drawerOpen,
      onClose: drawerToggle,
      sx: {
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          background: theme2.palette.background.default,
          color: theme2.palette.text.primary,
          borderRight: "none",
          [theme2.breakpoints.up("md")]: {
            top: "88px"
          }
        }
      },
      ModalProps: { keepMounted: true },
      color: "inherit",
      children: drawer
    },
    void 0,
    false,
    {
      fileName: "app/layout/MainLayout/Sidebar/index.js",
      lineNumber: 57,
      columnNumber: 13
    },
    this
  ) }, void 0, false, {
    fileName: "app/layout/MainLayout/Sidebar/index.js",
    lineNumber: 56,
    columnNumber: 9
  }, this);
};
Sidebar.propTypes = {
  drawerOpen: import_prop_types12.default.bool,
  drawerToggle: import_prop_types12.default.func,
  window: import_prop_types12.default.object
};
var Sidebar_default = Sidebar;

// app/layout/MainLayout/index.js
var import_jsx_dev_runtime17 = __toESM(require_jsx_dev_runtime());
var Main = styled_default("main", { shouldForwardProp: (prop) => prop !== "open" })(({ theme: theme2, open }) => ({
  ...theme2.typography.mainContent,
  ...!open && {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    transition: theme2.transitions.create("margin", {
      easing: theme2.transitions.easing.sharp,
      duration: theme2.transitions.duration.leavingScreen
    }),
    [theme2.breakpoints.up("md")]: {
      marginLeft: -(drawerWidth - 20),
      width: `calc(100% - ${drawerWidth}px)`
    },
    [theme2.breakpoints.down("md")]: {
      marginLeft: "20px",
      width: `calc(100% - ${drawerWidth}px)`,
      padding: "16px"
    },
    [theme2.breakpoints.down("sm")]: {
      marginLeft: "10px",
      width: `calc(100% - ${drawerWidth}px)`,
      padding: "16px",
      marginRight: "10px"
    }
  },
  ...open && {
    transition: theme2.transitions.create("margin", {
      easing: theme2.transitions.easing.easeOut,
      duration: theme2.transitions.duration.enteringScreen
    }),
    marginLeft: 0,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    width: `calc(100% - ${drawerWidth}px)`,
    [theme2.breakpoints.down("md")]: {
      marginLeft: "20px"
    },
    [theme2.breakpoints.down("sm")]: {
      marginLeft: "10px"
    }
  }
}));
var MainLayout = () => {
  const theme2 = useTheme();
  const matchDownMd = useMediaQuery(theme2.breakpoints.down("md"));
  const leftDrawerOpened = useSelector((state) => state.customization.opened);
  const dispatch = useDispatch();
  const handleLeftDrawerToggle = () => {
    dispatch({ type: SET_MENU, opened: !leftDrawerOpened });
  };
  return /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Box_default, { sx: { display: "flex" }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(CssBaseline_default, {}, void 0, false, {
      fileName: "app/layout/MainLayout/index.js",
      lineNumber: 78,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(
      AppBar_default,
      {
        enableColorOnDark: true,
        position: "fixed",
        color: "inherit",
        elevation: 0,
        sx: {
          bgcolor: theme2.palette.background.default,
          transition: leftDrawerOpened ? theme2.transitions.create("width") : "none"
        },
        children: /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Toolbar_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Header_default, { handleLeftDrawerToggle }, void 0, false, {
          fileName: "app/layout/MainLayout/index.js",
          lineNumber: 91,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "app/layout/MainLayout/index.js",
          lineNumber: 90,
          columnNumber: 17
        }, this)
      },
      void 0,
      false,
      {
        fileName: "app/layout/MainLayout/index.js",
        lineNumber: 80,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Sidebar_default, { drawerOpen: !matchDownMd ? leftDrawerOpened : !leftDrawerOpened, drawerToggle: handleLeftDrawerToggle }, void 0, false, {
      fileName: "app/layout/MainLayout/index.js",
      lineNumber: 96,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Main, { theme: theme2, open: leftDrawerOpened, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Breadcrumbs_default2, { separator: IconChevronRight, navigation: menu_items_default, icon: true, title: true, rightAlign: true }, void 0, false, {
        fileName: "app/layout/MainLayout/index.js",
        lineNumber: 101,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Outlet, {}, void 0, false, {
        fileName: "app/layout/MainLayout/index.js",
        lineNumber: 102,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "app/layout/MainLayout/index.js",
      lineNumber: 99,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime17.jsxDEV)(Customization_default, {}, void 0, false, {
      fileName: "app/layout/MainLayout/index.js",
      lineNumber: 104,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/layout/MainLayout/index.js",
    lineNumber: 77,
    columnNumber: 9
  }, this);
};
var MainLayout_default = MainLayout;

// app/layout/MinimalLayout/index.js
var import_jsx_dev_runtime18 = __toESM(require_jsx_dev_runtime());
var MinimalLayout = () => /* @__PURE__ */ (0, import_jsx_dev_runtime18.jsxDEV)(import_jsx_dev_runtime18.Fragment, { children: [
  /* @__PURE__ */ (0, import_jsx_dev_runtime18.jsxDEV)(Outlet, {}, void 0, false, {
    fileName: "app/layout/MinimalLayout/index.js",
    lineNumber: 9,
    columnNumber: 9
  }, this),
  /* @__PURE__ */ (0, import_jsx_dev_runtime18.jsxDEV)(Customization_default, {}, void 0, false, {
    fileName: "app/layout/MinimalLayout/index.js",
    lineNumber: 10,
    columnNumber: 9
  }, this)
] }, void 0, true, {
  fileName: "app/layout/MinimalLayout/index.js",
  lineNumber: 8,
  columnNumber: 5
}, this);
var MinimalLayout_default = MinimalLayout;

// app/error/errorPage.js
var import_HomeTwoTone2 = __toESM(require_HomeTwoTone());

// app/assets/images/maintenance/img-error-bg.svg
var img_error_bg_default = "/build/_assets/img-error-bg-YDE5PQYE.svg";

// app/assets/images/maintenance/img-error-bg-dark.svg
var img_error_bg_dark_default = "/build/_assets/img-error-bg-dark-GLKLQHTV.svg";

// app/assets/images/maintenance/img-error-blue.svg
var img_error_blue_default = "/build/_assets/img-error-blue-2UMDCNY7.svg";

// app/assets/images/maintenance/img-error-text.svg
var img_error_text_default = "/build/_assets/img-error-text-SW7CPOPG.svg";

// app/assets/images/maintenance/img-error-purple.svg
var img_error_purple_default = "/build/_assets/img-error-purple-TSTXIUKS.svg";

// app/error/errorPage.js
var import_jsx_dev_runtime19 = __toESM(require_jsx_dev_runtime());
var CardMediaWrapper = styled_default("div")({
  maxWidth: 720,
  margin: "0 auto",
  position: "relative"
});
var ErrorWrapper = styled_default("div")({
  maxWidth: 350,
  margin: "0 auto",
  textAlign: "center"
});
var ErrorCard = styled_default(Card_default)({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
});
var CardMediaBlock = styled_default("img")({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  animation: "3s bounce ease-in-out infinite"
});
var CardMediaBlue = styled_default("img")({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  animation: "15s wings ease-in-out infinite"
});
var CardMediaPurple = styled_default("img")({
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  animation: "12s wings ease-in-out infinite"
});
var ErrorPage = () => {
  const theme2 = useTheme();
  const navigate = useNavigate();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(ErrorCard, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(CardContent_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { container: true, justifyContent: "center", spacing: gridSpacing, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(CardMediaWrapper, { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(
        CardMedia_default,
        {
          component: "img",
          image: theme2.palette.mode === "dark" ? img_error_bg_dark_default : img_error_bg_default,
          title: "Slider5 image"
        },
        void 0,
        false,
        {
          fileName: "app/error/errorPage.js",
          lineNumber: 76,
          columnNumber: 29
        },
        this
      ),
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(CardMediaBlock, { src: img_error_text_default, title: "Slider 1 image" }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 81,
        columnNumber: 29
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(CardMediaBlue, { src: img_error_blue_default, title: "Slider 2 image" }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 82,
        columnNumber: 29
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(CardMediaPurple, { src: img_error_purple_default, title: "Slider 3 image" }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 83,
        columnNumber: 29
      }, this)
    ] }, void 0, true, {
      fileName: "app/error/errorPage.js",
      lineNumber: 75,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "app/error/errorPage.js",
      lineNumber: 74,
      columnNumber: 21
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(ErrorWrapper, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { container: true, spacing: gridSpacing, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Typography_default, { variant: "h1", component: "div", children: "Something is wrong" }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 90,
        columnNumber: 37
      }, this) }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 89,
        columnNumber: 33
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Typography_default, { variant: "body2", children: [
        "The page you are looking was moved, removed, renamed, or might never exist!",
        " "
      ] }, void 0, true, {
        fileName: "app/error/errorPage.js",
        lineNumber: 95,
        columnNumber: 37
      }, this) }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 94,
        columnNumber: 33
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(Grid_default, { item: true, xs: 12, children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(AnimateButton_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(
        Button_default,
        {
          variant: "contained",
          size: "large",
          onClick: () => {
            navigate(-1);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime19.jsxDEV)(import_HomeTwoTone2.default, { sx: { fontSize: "1.3rem", mr: 0.75 } }, void 0, false, {
              fileName: "app/error/errorPage.js",
              lineNumber: 110,
              columnNumber: 45
            }, this),
            " Home"
          ]
        },
        void 0,
        true,
        {
          fileName: "app/error/errorPage.js",
          lineNumber: 101,
          columnNumber: 41
        },
        this
      ) }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 100,
        columnNumber: 37
      }, this) }, void 0, false, {
        fileName: "app/error/errorPage.js",
        lineNumber: 99,
        columnNumber: 33
      }, this)
    ] }, void 0, true, {
      fileName: "app/error/errorPage.js",
      lineNumber: 88,
      columnNumber: 29
    }, this) }, void 0, false, {
      fileName: "app/error/errorPage.js",
      lineNumber: 87,
      columnNumber: 25
    }, this) }, void 0, false, {
      fileName: "app/error/errorPage.js",
      lineNumber: 86,
      columnNumber: 21
    }, this)
  ] }, void 0, true, {
    fileName: "app/error/errorPage.js",
    lineNumber: 73,
    columnNumber: 17
  }, this) }, void 0, false, {
    fileName: "app/error/errorPage.js",
    lineNumber: 72,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/error/errorPage.js",
    lineNumber: 71,
    columnNumber: 9
  }, this);
};
var errorPage_default = ErrorPage;

// app/error/index.js
var import_jsx_dev_runtime20 = __toESM(require_jsx_dev_runtime());
var Error2 = () => {
  const customization = useSelector((state) => state.customization);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime20.jsxDEV)(StyledEngineProvider, { injectfirst: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime20.jsxDEV)(ThemeProvider_default, { theme: themes_default(customization), children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime20.jsxDEV)(CssBaseline_default, {}, void 0, false, {
      fileName: "app/error/index.js",
      lineNumber: 17,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime20.jsxDEV)(NavigationScroll_default, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime20.jsxDEV)(errorPage_default, {}, void 0, false, {
      fileName: "app/error/index.js",
      lineNumber: 19,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "app/error/index.js",
      lineNumber: 18,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "app/error/index.js",
    lineNumber: 16,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/error/index.js",
    lineNumber: 15,
    columnNumber: 9
  }, this);
};
var error_default = Error2;

// node_modules/react-perfect-scrollbar/dist/css/styles.css
var styles_default = "/build/_assets/styles-4OMEAWC7.css";

// public/favicon.svg
var favicon_default = "/build/_assets/favicon-UK4KV4VO.svg";

// app/root.js
var import_jsx_dev_runtime21 = __toESM(require_jsx_dev_runtime());
var links = () => [
  {
    rel: "icon",
    href: favicon_default,
    type: "image/svg"
  },
  {
    rel: "stylesheet",
    href: style_default
  },
  {
    rel: "stylesheet",
    href: styles_default
  },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com"
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap"
  }
];
var meta = () => ({
  charset: "utf-8",
  title: "Pilot Testers",
  viewport: "width=device-width,initial-scale=1",
  description: "Start your next React project with Berry admin template. It build with Reactjs, Material-UI, Redux, and Hook for faster web development."
});
function App() {
  return /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("html", { lang: "en", children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("head", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Meta, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 61,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { name: "theme-color", content: "#2296f3" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 62,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(
        "meta",
        {
          name: "keywords",
          content: "react admin template, material-ui react dashboard template, reactjs admin template, reactjs dashboard, react backend template"
        },
        void 0,
        false,
        {
          fileName: "app/root.js",
          lineNumber: 63,
          columnNumber: 17
        },
        this
      ),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { name: "author", content: "CodedThemes" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 67,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "og:locale", content: "en_US" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 68,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "og:type", content: "website" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 69,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "og:url", content: "https://berrydashboard.com/" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 70,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "og:site_name", content: "berrydashboard.com" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 71,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "article:publisher", content: "https://www.facebook.com/codedthemes" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 72,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "og:title", content: "Pilot Testers" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 73,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(
        "meta",
        {
          property: "og:description",
          content: "Berry Dashboard is made for the faster web application development built using Material-UI, Reactjs, Redux & Hook API."
        },
        void 0,
        false,
        {
          fileName: "app/root.js",
          lineNumber: 74,
          columnNumber: 17
        },
        this
      ),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "og:image", content: "https://berrydashboard.com/og-image/og-facebook.png" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 78,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "twitter:card", content: "summary_large_image" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 79,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "twitter:url", content: "https://berrydashboard.com" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 80,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "twitter:title", content: "Pilot Testers" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 81,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(
        "meta",
        {
          property: "twitter:description",
          content: "Berry Dashboard is made for the faster web application development built using Material-UI, Reactjs, Redux & Hook API."
        },
        void 0,
        false,
        {
          fileName: "app/root.js",
          lineNumber: 82,
          columnNumber: 17
        },
        this
      ),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { property: "twitter:image", content: "https://berrydashboard.com/og-image/og-twitter.png" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 86,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("meta", { name: "twitter:creator", content: "@codedthemes" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 87,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Links, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 88,
        columnNumber: 17
      }, this),
      " ",
      typeof document === "undefined" ? "__STYLES__" : null
    ] }, void 0, true, {
      fileName: "app/root.js",
      lineNumber: 60,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("body", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Provider_default, { store, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Free, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 92,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(ScrollRestoration, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 93,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Scripts, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 94,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(LiveReload, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 95,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "app/root.js",
      lineNumber: 91,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/root.js",
      lineNumber: 90,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/root.js",
    lineNumber: 59,
    columnNumber: 5
  }, this);
}
function CatchBoundary() {
  const caught = useCatch();
  return /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("html", { children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("head", { children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("title", { children: "Oops!" }, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 108,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Meta, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 109,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Links, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 110,
        columnNumber: 17
      }, this),
      typeof document === "undefined" ? "__STYLES__" : null
    ] }, void 0, true, {
      fileName: "app/root.js",
      lineNumber: 107,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)("body", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Provider_default, { store, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(error_default, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 115,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(Scripts, {}, void 0, false, {
        fileName: "app/root.js",
        lineNumber: 116,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "app/root.js",
      lineNumber: 114,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "app/root.js",
      lineNumber: 113,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "app/root.js",
    lineNumber: 106,
    columnNumber: 5
  }, this);
}
var Free = () => {
  const location = useLocation();
  const customization = useSelector((state) => state.customization);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(StyledEngineProvider, { injectfirst: true, children: /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(ThemeProvider_default, { theme: themes_default(customization), children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(CssBaseline_default, {}, void 0, false, {
      fileName: "app/root.js",
      lineNumber: 129,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(NavigationScroll_default, { children: location.pathname.startsWith("/pages") ? /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(MinimalLayout_default, {}, void 0, false, {
      fileName: "app/root.js",
      lineNumber: 130,
      columnNumber: 77
    }, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime21.jsxDEV)(MainLayout_default, {}, void 0, false, {
      fileName: "app/root.js",
      lineNumber: 130,
      columnNumber: 97
    }, this) }, void 0, false, {
      fileName: "app/root.js",
      lineNumber: 130,
      columnNumber: 17
    }, this)
  ] }, void 0, true, {
    fileName: "app/root.js",
    lineNumber: 128,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "app/root.js",
    lineNumber: 127,
    columnNumber: 5
  }, this);
};
export {
  CatchBoundary,
  App as default,
  links,
  meta
};
/*! Bundled license information:

perfect-scrollbar/dist/perfect-scrollbar.esm.js:
  (*!
   * perfect-scrollbar v1.5.3
   * Copyright 2021 Hyunje Jun, MDBootstrap and Contributors
   * Licensed under MIT
   *)
*/
//# sourceMappingURL=/build/root-MGOEJDOA.js.map
