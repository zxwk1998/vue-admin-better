/*!
 * vue-admin-better
 * GitHub: https://github.com/zxwk1998/vue-admin-better
 * Gitee: https://gitee.com/chu1204505056/vue-admin-better
 *
 * 版权所有 (c) 2025 vue-admin-better
 * 本项目使用 MIT 许可证
 * 构建时间: 2026-12-17 06:26:15
 */
(function() {
var __webpack_modules__ = ({
14287: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _utils_request__rspack_import_0 = __webpack_require__(34648);

function getList() {
  return (0,_utils_request__rspack_import_0["default"])({
    url: 'https://api.vuejs-core.cn/getAd',
    method: 'get'
  });
}
__webpack_require__.d(__webpack_exports__, {
}, {
  getList: getList
});


}),
14204: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _utils_request__rspack_import_0 = __webpack_require__(34648);

function getPublicKey() {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/publicKey',
    method: 'post'
  });
}
__webpack_require__.d(__webpack_exports__, {
}, {
  getPublicKey: getPublicKey
});


}),
8715: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _utils_request__rspack_import_0 = __webpack_require__(34648);

function getRouterList(data) {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/menu/navigate',
    method: 'post',
    data
  });
}
__webpack_require__.d(__webpack_exports__, {
}, {
  getRouterList: getRouterList
});


}),
55413: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _utils_request__rspack_import_0 = __webpack_require__(34648);
/* import */ var _utils_encrypt__rspack_import_1 = __webpack_require__(12156);
/* import */ var _config__rspack_import_2 = __webpack_require__(10786);



async function login(data) {
  if (_config__rspack_import_2.loginRSA) {
    data = await _utils_encrypt__rspack_import_1.encryptedData(data);
  }
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/login',
    method: 'post',
    data
  });
}
function getUserInfo(accessToken) {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/userInfo',
    method: 'post',
    data: {
      [_config__rspack_import_2.tokenName]: accessToken
    }
  });
}
function logout() {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/logout',
    method: 'post'
  });
}
function register() {
  return (0,_utils_request__rspack_import_0["default"])({
    url: '/register',
    method: 'post'
  });
}
__webpack_require__.d(__webpack_exports__, {
}, {
  getUserInfo: getUserInfo,
  login: login,
  logout: logout,
  register: register
});


}),
10786: (function (module, __unused_rspack_exports, __webpack_require__) {
/**
 * @description 3个子配置，通用配置|主题配置|网络配置导出
 */
const setting = __webpack_require__(71988);
const theme = __webpack_require__(81559);
const network = __webpack_require__(15409);
module.exports = Object.assign({}, setting, theme, network);

}),
15409: (function (module) {
/**
 * @description 导出默认网路配置
 **/
const network = {
  // 默认的接口地址 如果是开发环境和生产环境走vab-mock-server，当然你也可以选择自己配置成需要的接口地址
  baseURL:  false ? 0 : '/vab-mock-server',
  //配后端数据的接收方式application/json;charset=UTF-8或者application/x-www-form-urlencoded;charset=UTF-8
  contentType: 'application/json;charset=UTF-8',
  //消息框消失时间
  messageDuration: 3000,
  //最长请求时间
  requestTimeout: 15000,
  //操作正常code，支持String、Array、int多种类型
  successCode: [200, 0],
  //登录失效code
  invalidCode: 402,
  //无权限code
  noPermissionCode: 401
};
module.exports = network;

}),
57611: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_iterator_constructor_js__rspack_import_0 = __webpack_require__(65649);
/* import */ var core_js_modules_es_iterator_for_each_js__rspack_import_1 = __webpack_require__(62922);
/* import */ var _router__rspack_import_2 = __webpack_require__(22797);
/* import */ var _store__rspack_import_3 = __webpack_require__(15017);
/* import */ var nprogress__rspack_import_4 = __webpack_require__(58744);
/* import */ var nprogress__rspack_import_4_default = /*#__PURE__*/__webpack_require__.n(nprogress__rspack_import_4);
/* import */ var nprogress_nprogress_css__rspack_import_5 = __webpack_require__(5056);
/* import */ var _utils_pageTitle__rspack_import_6 = __webpack_require__(46994);
/* import */ var _config__rspack_import_7 = __webpack_require__(10786);


/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 路由守卫，目前两种模式：all模式与intelligence模式
 */






nprogress__rspack_import_4_default().configure({
  easing: 'ease',
  speed: 500,
  trickleSpeed: 200,
  showSpinner: false
});
_router__rspack_import_2["default"].beforeResolve(async (to, from, next) => {
  if (_config__rspack_import_7.progressBar) nprogress__rspack_import_4_default().start();

  // 标记 publicAccess 的页面（对外公开、免登录）优先放行：
  // 不读取 token、不拉取用户信息，避免外部访客带过期 token 时被卡在空白页
  if (to.meta && to.meta.publicAccess) {
    document.title = _utils_pageTitle__rspack_import_6["default"](to.meta.title);
    if (_config__rspack_import_7.progressBar) nprogress__rspack_import_4_default().done();
    return next();
  }
  let hasToken = _store__rspack_import_3["default"].getters["user/accessToken"];
  if (!_config__rspack_import_7.loginInterception) hasToken = true;
  if (hasToken) {
    if (to.path === '/login') {
      next({
        path: '/'
      });
      if (_config__rspack_import_7.progressBar) nprogress__rspack_import_4_default().done();
    } else {
      const hasPermissions = _store__rspack_import_3["default"].getters["user/permissions"] && _store__rspack_import_3["default"].getters["user/permissions"].length > 0;
      if (hasPermissions) {
        next();
      } else {
        try {
          let permissions;
          if (!_config__rspack_import_7.loginInterception) {
            //settings.js loginInterception为false时，创建虚拟权限
            await _store__rspack_import_3["default"].dispatch('user/setPermissions', ['admin']);
            permissions = ['admin'];
          } else {
            permissions = await _store__rspack_import_3["default"].dispatch('user/getUserInfo');
          }
          let accessRoutes = [];
          if (_config__rspack_import_7.authentication === 'intelligence') {
            accessRoutes = await _store__rspack_import_3["default"].dispatch('routes/setRoutes', permissions);
          } else if (_config__rspack_import_7.authentication === 'all') {
            accessRoutes = await _store__rspack_import_3["default"].dispatch('routes/setAllRoutes');
          }
          accessRoutes.forEach(item => {
            _router__rspack_import_2["default"].addRoute(item);
          });
          next({
            ...to,
            replace: true
          });
        } catch {
          await _store__rspack_import_3["default"].dispatch('user/resetAccessToken');
          if (_config__rspack_import_7.progressBar) nprogress__rspack_import_4_default().done();
        }
      }
    }
  } else {
    if (_config__rspack_import_7.routesWhiteList.indexOf(to.path) !== -1) {
      next();
    } else {
      if (_config__rspack_import_7.recordRoute) {
        next(`/login?redirect=${to.path}`);
      } else {
        next('/login');
      }
      if (_config__rspack_import_7.progressBar) nprogress__rspack_import_4_default().done();
    }
  }
  document.title = _utils_pageTitle__rspack_import_6["default"](to.meta.title);
});
_router__rspack_import_2["default"].afterEach(() => {
  if (_config__rspack_import_7.progressBar) nprogress__rspack_import_4_default().done();
});

}),
71988: (function (module) {
/**
 * @description 导出默认通用配置
 */
const setting = {
  // 开发以及部署时的URL
  publicPath: '',
  // 生产环境构建文件的目录名
  outputDir: 'dist',
  // 放置生成的静态资源 (js、css、img、fonts) 的 (相对于 outputDir 的) 目录。
  assetsDir: 'static',
  // 开发环境每次保存时是否输出为eslint编译警告
  lintOnSave: true,
  // 进行编译的依赖
  transpileDependencies: [],
  //标题 （包括初次加载雪花屏的标题 页面的标题 浏览器的标题）
  title: 'Admin Better',
  //简写
  abbreviation: 'vab',
  //开发环境端口号
  devPort: '8090',
  //copyright
  copyright: 'zxwk1998',
  //是否显示页面底部自定义版权信息
  footerCopyright: true,
  //是否显示顶部进度条
  progressBar: true,
  //缓存路由的最大数量
  keepAliveMaxNum: 99,
  // 路由模式，可选值为 history 或 hash
  routerMode: 'hash',
  //不经过token校验的路由
  routesWhiteList: ['/login', '/register', '/404', '/401', '/piracy-evidence'],
  //加载时显示文字
  loadingText: '正在加载中...',
  //token名称
  tokenName: 'accessToken',
  //token在localStorage、sessionStorage存储的key的名称
  tokenTableName: 'vue-admin-better-2024',
  //token存储位置localStorage sessionStorage
  storage: 'localStorage',
  //token失效回退到登录页时是否记录本次的路由
  recordRoute: true,
  //是否显示logo，不显示时设置false，显示时请填写remixIcon图标名称，暂时只支持设置remixIcon
  logo: 'vuejs-fill',
  //是否显示在页面高亮错误
  errorLog: ['development'],
  //是否开启登录拦截
  loginInterception: true,
  //是否开启登录RSA加密
  loginRSA: true,
  //intelligence和all两种方式，前者后端权限只控制permissions不控制view文件的import（前后端配合，减轻后端工作量），all方式完全交给后端前端只负责加载
  authentication: 'intelligence',
  //vertical布局时是否只保持一个子菜单的展开
  uniqueOpened: true,
  //vertical布局时默认展开的菜单path，使用逗号隔开建议只展开一个
  defaultOopeneds: ['/vab'],
  //需要加loading层的请求，防止重复提交
  debounce: ['doEdit'],
  //需要自动注入并加载的模块
  providePlugin: {},
  //代码生成机生成在view下的文件夹名称
  templateFolder: 'project',
  //是否显示终端donation打印
  donation: true
};
module.exports = setting;

}),
81559: (function (module) {
/**
 * @description 导出默认主题配置
 */
const theme = {
  //是否国定头部 固定fixed 不固定noFixed
  header: 'fixed',
  //横纵布局 horizontal vertical
  layout: 'vertical',
  //是否开启主题配置按钮
  themeBar: true,
  //是否显示多标签页
  tabsBar: true
};
module.exports = theme;

}),
97150: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var vue__rspack_import_6 = __webpack_require__(15091);
/* import */ var _App__rspack_import_0 = __webpack_require__(32903);
/* import */ var _store__rspack_import_1 = __webpack_require__(15017);
/* import */ var _router__rspack_import_2 = __webpack_require__(22797);
/* import */ var _plugins__rspack_import_3 = __webpack_require__(16144);
/* import */ var _layouts_export__rspack_import_4 = __webpack_require__(75713);
/* import */ var _utils_printInfo__rspack_import_5 = __webpack_require__(44226);








/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 生产环境默认都使用mock，如果正式用于生产环境时，记得去掉
 */

// 检测环境变量或默认使用mock
const useMock = (/* unused pure expression or super */ null && ( true || 0));
if (true) {
  // 使用动态import替代require
  Promise.all(/* import() */ [__webpack_require__.e(8447), __webpack_require__.e(9208)]).then(__webpack_require__.bind(__webpack_require__, 49723)).then(({
    mockXHR
  }) => {
    mockXHR();
    console.log('已启用Mock拦截，所有接口请求将被Mock拦截');
    // 打印layouts/index.js中的信息到控制台
    _utils_printInfo__rspack_import_5.printLayoutsInfo();
    vue__rspack_import_6["default"].config.productionTip = false;
    new vue__rspack_import_6["default"]({
      el: '#vue-admin-better',
      router: _router__rspack_import_2["default"],
      store: _store__rspack_import_1["default"],
      render: h => h(_App__rspack_import_0["default"])
    });
  });
} else {}

}),
85588: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var vue__rspack_import_2 = __webpack_require__(15091);
/* import */ var element_ui__rspack_import_0 = __webpack_require__(61093);
/* import */ var element_ui__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(element_ui__rspack_import_0);
/* import */ var element_ui_lib_theme_chalk_index_css__rspack_import_1 = __webpack_require__(22443);



vue__rspack_import_2["default"].use((element_ui__rspack_import_0_default()), {
  size: 'small'
});

}),
16144: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var vue__rspack_import_8 = __webpack_require__(15091);
/* import */ var _element__rspack_import_0 = __webpack_require__(85588);
/* import */ var _support__rspack_import_1 = __webpack_require__(36151);
/* import */ var _styles_vab_scss__rspack_import_2 = __webpack_require__(70590);
/* import */ var _config_permission__rspack_import_3 = __webpack_require__(57611);
/* import */ var _utils_errorLog__rspack_import_4 = __webpack_require__(94477);
/* import */ var _vabIcon__rspack_import_5 = __webpack_require__(18512);
/* import */ var layouts_Permissions__rspack_import_6 = __webpack_require__(99889);
/* import */ var _utils_vab__rspack_import_7 = __webpack_require__(17992);
/* 公共引入,勿随意修改,修改时需经过确认 */









vue__rspack_import_8["default"].use(_utils_vab__rspack_import_7["default"]);
vue__rspack_import_8["default"].use(layouts_Permissions__rspack_import_6["default"]);

}),
36151: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var element_ui__rspack_import_0 = __webpack_require__(61093);

if (!!window.ActiveXObject || 'ActiveXObject' in window) {
  (0,element_ui__rspack_import_0.MessageBox)({
    title: '温馨提示',
    message: '自2015年3月起，微软已宣布弃用IE，且不再对IE提供任何更新维护，请<a target="_blank" style="color:blue" href="https://www.microsoft.com/zh-cn/edge/">点击此处</a>访问微软官网更新浏览器，如果您使用的是双核浏览器,请您切换浏览器内核为极速模式',
    type: 'warning',
    showClose: false,
    showConfirmButton: false,
    closeOnClickModal: false,
    closeOnPressEscape: false,
    closeOnHashChange: false,
    dangerouslyUseHTMLString: true
  });
}

}),
18512: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var vue__rspack_import_1 = __webpack_require__(15091);
/* import */ var vab_icon__rspack_import_0 = __webpack_require__(70568);
/* import */ var vab_icon__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(vab_icon__rspack_import_0);


vue__rspack_import_1["default"].component('VabIcon', (vab_icon__rspack_import_0_default()));

}),
22797: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var vue__rspack_import_3 = __webpack_require__(15091);
/* import */ var vue_router__rspack_import_4 = __webpack_require__(82666);
/* import */ var _layouts__rspack_import_0 = __webpack_require__(9482);
/* import */ var _layouts_EmptyLayout__rspack_import_1 = __webpack_require__(69255);
/* import */ var _config__rspack_import_2 = __webpack_require__(10786);
/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description router全局配置，如有必要可分文件抽离，其中asyncRoutes只有在intelligence模式下才会用到，vip文档中已提供路由的基础图标与小清新图标的配置方案，请仔细阅读
 */






vue__rspack_import_3["default"].use(vue_router__rspack_import_4["default"]);
const constantRoutes = [{
  path: '/login',
  component: () => __webpack_require__.e(/* import() */ 4413).then(__webpack_require__.bind(__webpack_require__, 40044)),
  hidden: true
}, {
  path: '/register',
  component: () => __webpack_require__.e(/* import() */ 4460).then(__webpack_require__.bind(__webpack_require__, 96407)),
  hidden: true
}, {
  path: '/401',
  name: '401',
  component: () => __webpack_require__.e(/* import() */ 9281).then(__webpack_require__.bind(__webpack_require__, 93272)),
  hidden: true
}, {
  path: '/404',
  name: '404',
  component: () => __webpack_require__.e(/* import() */ 151).then(__webpack_require__.bind(__webpack_require__, 64346)),
  hidden: true
},
// 对外公开路由：无需登录即可访问（不带后台布局，独立页面）
{
  path: '/piracy-evidence',
  name: 'PiracyEvidencePublic',
  component: () => __webpack_require__.e(/* import() */ 6810).then(__webpack_require__.bind(__webpack_require__, 94465)),
  // publicAccess：免登录直达，路由守卫优先放行，不依赖 token
  meta: {
    title: '盗版取证',
    publicAccess: true
  }
}];
const asyncRoutes = [{
  path: '/',
  component: _layouts__rspack_import_0["default"],
  redirect: '/index',
  children: [{
    path: 'index',
    name: 'Index',
    component: () => Promise.all(/* import() */ [__webpack_require__.e(3322), __webpack_require__.e(2865), __webpack_require__.e(1728), __webpack_require__.e(4375), __webpack_require__.e(3238), __webpack_require__.e(6589), __webpack_require__.e(4684), __webpack_require__.e(2643), __webpack_require__.e(8226), __webpack_require__.e(6185), __webpack_require__.e(9505), __webpack_require__.e(9898), __webpack_require__.e(9367), __webpack_require__.e(7590)]).then(__webpack_require__.bind(__webpack_require__, 57669)),
    meta: {
      title: '首页',
      icon: 'home',
      affix: true
    }
  }]
}, {
  path: '/stock',
  component: _layouts__rspack_import_0["default"],
  redirect: 'noRedirect',
  name: 'Stock',
  meta: {
    title: '天天养基',
    icon: 'chart-line',
    permissions: ['admin']
  },
  children: [{
    path: 'https://qdii.vuejs-core.cn',
    name: 'Qdii',
    meta: {
      title: '天天养基',
      icon: 'chart-line',
      target: '_blank'
    }
  }]
},
/* {
  path: "/test",
  component: Layout,
  redirect: "noRedirect",
  children: [
    {
      path: "test",
      name: "Test",
      component: () => import("@/views/test/index"),
      meta: {
        title: "test",
        icon: "marker",
        permissions: ["admin"],
      },
    },
  ],
}, */

{
  path: '/vab',
  component: _layouts__rspack_import_0["default"],
  redirect: 'noRedirect',
  name: 'Vab',
  alwaysShow: true,
  meta: {
    title: '组件',
    icon: 'box-open'
  },
  children: [{
    path: 'permissions',
    name: 'Permission',
    component: () => __webpack_require__.e(/* import() */ 6275).then(__webpack_require__.bind(__webpack_require__, 81566)),
    meta: {
      title: '角色权限',
      permissions: ['admin', 'editor']
    }
  }, {
    path: 'icon',
    component: _layouts_EmptyLayout__rspack_import_1["default"],
    redirect: 'noRedirect',
    name: 'Icon',
    meta: {
      title: '图标',
      permissions: ['admin']
    },
    children: [{
      path: 'awesomeIcon',
      name: 'AwesomeIcon',
      component: () => Promise.all(/* import() */ [__webpack_require__.e(3322), __webpack_require__.e(2865), __webpack_require__.e(1728), __webpack_require__.e(4375), __webpack_require__.e(3238), __webpack_require__.e(6589), __webpack_require__.e(4684), __webpack_require__.e(2643), __webpack_require__.e(8226), __webpack_require__.e(6185), __webpack_require__.e(9505), __webpack_require__.e(9898), __webpack_require__.e(9367), __webpack_require__.e(3389)]).then(__webpack_require__.bind(__webpack_require__, 54140)),
      meta: {
        title: '常规图标'
      }
    }, {
      path: 'colorfulIcon',
      name: 'ColorfulIcon',
      component: () => Promise.all(/* import() */ [__webpack_require__.e(3322), __webpack_require__.e(2865), __webpack_require__.e(1728), __webpack_require__.e(4375), __webpack_require__.e(3238), __webpack_require__.e(6589), __webpack_require__.e(4684), __webpack_require__.e(2643), __webpack_require__.e(8226), __webpack_require__.e(6185), __webpack_require__.e(9505), __webpack_require__.e(9898), __webpack_require__.e(9367), __webpack_require__.e(3081)]).then(__webpack_require__.bind(__webpack_require__, 50992)),
      meta: {
        title: '多彩图标'
      }
    }]
  }, {
    path: 'table',
    component: () => __webpack_require__.e(/* import() */ 8184).then(__webpack_require__.bind(__webpack_require__, 78763)),
    name: 'Table',
    meta: {
      title: '表格',
      permissions: ['admin']
    }
  }, {
    path: 'webSocket',
    name: 'WebSocket',
    component: () => __webpack_require__.e(/* import() */ 9921).then(__webpack_require__.bind(__webpack_require__, 98088)),
    meta: {
      title: 'webSocket',
      permissions: ['admin']
    }
  }, {
    path: 'form',
    name: 'Form',
    component: () => __webpack_require__.e(/* import() */ 9291).then(__webpack_require__.bind(__webpack_require__, 64582)),
    meta: {
      title: '表单',
      permissions: ['admin']
    }
  }, {
    path: 'element',
    name: 'Element',
    component: () => __webpack_require__.e(/* import() */ 1172).then(__webpack_require__.bind(__webpack_require__, 91423)),
    meta: {
      title: '常用组件',
      permissions: ['admin']
    }
  }, {
    path: 'tree',
    name: 'Tree',
    component: () => __webpack_require__.e(/* import() */ 8175).then(__webpack_require__.bind(__webpack_require__, 84786)),
    meta: {
      title: '树',
      permissions: ['admin']
    }
  }, {
    path: 'menu1',
    component: () => __webpack_require__.e(/* import() */ 2424).then(__webpack_require__.bind(__webpack_require__, 34203)),
    name: 'Menu1',
    alwaysShow: true,
    meta: {
      title: '嵌套路由 1',
      permissions: ['admin']
    },
    children: [{
      path: 'menu1-1',
      name: 'Menu1-1',
      alwaysShow: true,
      meta: {
        title: '嵌套路由 1-1'
      },
      component: () => __webpack_require__.e(/* import() */ 8330).then(__webpack_require__.bind(__webpack_require__, 89905)),
      children: [{
        path: 'menu1-1-1',
        name: 'Menu1-1-1',
        meta: {
          title: '嵌套路由 1-1-1'
        },
        component: () => __webpack_require__.e(/* import() */ 8359).then(__webpack_require__.bind(__webpack_require__, 69514))
      }]
    }]
  }, {
    path: 'loading',
    name: 'Loading',
    component: () => __webpack_require__.e(/* import() */ 5394).then(__webpack_require__.bind(__webpack_require__, 48025)),
    meta: {
      title: 'loading',
      permissions: ['admin']
    }
  }, {
    path: 'backToTop',
    name: 'BackToTop',
    component: () => __webpack_require__.e(/* import() */ 5488).then(__webpack_require__.bind(__webpack_require__, 43059)),
    meta: {
      title: '返回顶部',
      permissions: ['admin']
    }
  }, {
    path: 'lodash',
    name: 'Lodash',
    component: () => __webpack_require__.e(/* import() */ 684).then(__webpack_require__.bind(__webpack_require__, 44199)),
    meta: {
      title: 'lodash',
      permissions: ['admin']
    }
  }, {
    path: 'upload',
    name: 'Upload',
    component: () => __webpack_require__.e(/* import() */ 5742).then(__webpack_require__.bind(__webpack_require__, 53517)),
    meta: {
      title: '上传',
      permissions: ['admin']
    }
  }, {
    path: 'log',
    name: 'Log',
    component: () => __webpack_require__.e(/* import() */ 5773).then(__webpack_require__.bind(__webpack_require__, 51564)),
    meta: {
      title: '错误日志模拟',
      permissions: ['admin']
    }
  }, {
    path: 'external-link',
    component: _layouts_EmptyLayout__rspack_import_1["default"],
    redirect: 'noRedirect',
    meta: {
      title: '外链'
    },
    children: [{
      path: 'https://github.com/zxwk1998/vue-admin-better/',
      name: 'ExternalLink',
      meta: {
        title: '外链',
        target: '_blank',
        permissions: ['admin', 'editor'],
        badge: 'New'
      }
    }]
  }, {
    path: 'more',
    name: 'More',
    component: () => __webpack_require__.e(/* import() */ 5252).then(__webpack_require__.bind(__webpack_require__, 85087)),
    meta: {
      title: '关于',
      permissions: ['admin']
    }
  }, {
    path: 'chart',
    name: 'Chart',
    component: () => Promise.all(/* import() */ [__webpack_require__.e(3322), __webpack_require__.e(2865), __webpack_require__.e(1728), __webpack_require__.e(4375), __webpack_require__.e(3238), __webpack_require__.e(6589), __webpack_require__.e(4684), __webpack_require__.e(2643), __webpack_require__.e(8226), __webpack_require__.e(6185), __webpack_require__.e(9505), __webpack_require__.e(9898), __webpack_require__.e(9367), __webpack_require__.e(9374)]).then(__webpack_require__.bind(__webpack_require__, 52317)),
    meta: {
      title: '图表',
      permissions: ['admin']
    }
  }, {
    path: 'tab',
    name: 'Tab',
    component: () => __webpack_require__.e(/* import() */ 9059).then(__webpack_require__.bind(__webpack_require__, 87086)),
    meta: {
      title: '选项卡',
      permissions: ['admin']
    }
  }, {
    path: 'editor',
    name: 'Editor',
    component: () => Promise.all(/* import() */ [__webpack_require__.e(4710), __webpack_require__.e(8188)]).then(__webpack_require__.bind(__webpack_require__, 20103)),
    meta: {
      title: '编辑器',
      permissions: ['admin']
    }
  }, {
    path: 'qrCode',
    name: 'QrCode',
    component: () => Promise.all(/* import() */ [__webpack_require__.e(5582), __webpack_require__.e(6137)]).then(__webpack_require__.bind(__webpack_require__, 33168)),
    meta: {
      title: '二维码',
      permissions: ['admin']
    }
  }]
}, {
  path: '/personnelManagement',
  component: _layouts__rspack_import_0["default"],
  redirect: 'noRedirect',
  name: 'PersonnelManagement',
  meta: {
    title: '配置',
    icon: 'users-cog',
    permissions: ['admin']
  },
  children: [{
    path: 'userManagement',
    name: 'UserManagement',
    component: () => __webpack_require__.e(/* import() */ 5542).then(__webpack_require__.bind(__webpack_require__, 75557)),
    meta: {
      title: '用户管理'
    }
  }, {
    path: 'roleManagement',
    name: 'RoleManagement',
    component: () => __webpack_require__.e(/* import() */ 96).then(__webpack_require__.bind(__webpack_require__, 15539)),
    meta: {
      title: '角色管理'
    }
  }, {
    path: 'menuManagement',
    name: 'MenuManagement',
    component: () => __webpack_require__.e(/* import() */ 4501).then(__webpack_require__.bind(__webpack_require__, 41220)),
    meta: {
      title: '菜单管理',
      badge: 'New'
    }
  }]
}, {
  path: '/rights',
  component: _layouts__rspack_import_0["default"],
  redirect: 'noRedirect',
  name: 'Rights',
  meta: {
    title: '维权',
    icon: 'shield-alt',
    permissions: ['admin']
  },
  children: [{
    // 菜单入口统一跳转到免登录的独立页面，避免出现「同一页面两个地址、一个有菜单一个没有」
    path: 'piracyEvidence',
    name: 'PiracyEvidence',
    redirect: '/piracy-evidence',
    meta: {
      title: '盗版取证',
      badge: 'New'
    }
  }]
}, {
  path: '/mall',
  component: _layouts__rspack_import_0["default"],
  redirect: 'noRedirect',
  name: 'Mall',
  meta: {
    title: '商城',
    icon: 'shopping-cart',
    permissions: ['admin']
  },
  children: [{
    path: 'pay',
    name: 'Pay',
    component: () => __webpack_require__.e(/* import() */ 498).then(__webpack_require__.bind(__webpack_require__, 25513)),
    meta: {
      title: '支付',
      noKeepAlive: true
    },
    children: null
  }, {
    path: 'goodsList',
    name: 'GoodsList',
    component: () => __webpack_require__.e(/* import() */ 9574).then(__webpack_require__.bind(__webpack_require__, 49685)),
    meta: {
      title: '商品列表'
    }
  }]
}, {
  path: '/error',
  component: _layouts_EmptyLayout__rspack_import_1["default"],
  redirect: 'noRedirect',
  name: 'Error',
  meta: {
    title: '错误页',
    icon: 'bug'
  },
  children: [{
    path: '401',
    name: 'Error401',
    component: () => __webpack_require__.e(/* import() */ 9281).then(__webpack_require__.bind(__webpack_require__, 93272)),
    meta: {
      title: '401'
    }
  }, {
    path: '404',
    name: 'Error404',
    component: () => __webpack_require__.e(/* import() */ 151).then(__webpack_require__.bind(__webpack_require__, 64346)),
    meta: {
      title: '404'
    }
  }]
}, {
  path: '/store',
  component: _layouts__rspack_import_0["default"],
  meta: {
    title: '',
    icon: ''
  },
  children: [{
    path: 'https://vuejs-core.cn/store',
    meta: {
      title: '模板市场',
      target: '_blank',
      icon: 'mortar-pestle',
      badge: 'Hot'
    }
  }]
}, {
  path: '/external-job',
  component: _layouts__rspack_import_0["default"],
  meta: {
    title: '',
    icon: ''
  },
  children: [{
    path: 'https://qdii.vuejs-core.cn',
    meta: {
      title: '天天养基',
      target: '_blank',
      icon: 'horse-head',
      badge: 'New'
    }
  }]
}, {
  path: '/donate-menu',
  component: _layouts__rspack_import_0["default"],
  meta: {
    title: '支持我们',
    icon: 'heart'
  },
  children: [{
    path: '/donate',
    component: () => __webpack_require__.e(/* import() */ 8252).then(__webpack_require__.bind(__webpack_require__, 7495)),
    meta: {
      title: '支持我们',
      icon: 'heart',
      badge: 'Donate'
    }
  }]
}, {
  path: '*',
  redirect: '/404',
  hidden: true
}];
const router = new vue_router__rspack_import_4["default"]({
  base: _config__rspack_import_2.publicPath,
  mode: _config__rspack_import_2.routerMode,
  scrollBehavior: () => ({
    y: 0
  }),
  routes: constantRoutes
});
function resetRouter() {
  location.reload();
}
/* export default */ __webpack_exports__["default"] = (router);
__webpack_require__.d(__webpack_exports__, {
}, {
  asyncRoutes: asyncRoutes,
  constantRoutes: constantRoutes,
  resetRouter: resetRouter
});


}),
15017: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_iterator_constructor_js__rspack_import_0 = __webpack_require__(65649);
/* import */ var core_js_modules_es_iterator_for_each_js__rspack_import_1 = __webpack_require__(62922);
/* import */ var vue__rspack_import_2 = __webpack_require__(15091);
/* import */ var vuex__rspack_import_3 = __webpack_require__(50651);


/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 导入所有 vuex 模块，自动加入namespaced:true，用于解决vuex命名冲突，请勿修改。
 */



vue__rspack_import_2["default"].use(vuex__rspack_import_3["default"]);
const files = __webpack_require__(78043);
const modules = {};
files.keys().forEach(key => {
  modules[key.replace(/(\.\/|\.js)/g, '')] = files(key).default;
});
Object.keys(modules).forEach(key => {
  modules[key]['namespaced'] = true;
});
const store = new vuex__rspack_import_3["default"].Store({
  modules
});
/* export default */ __webpack_exports__["default"] = (store);

}),
19411: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_array_push_js__rspack_import_0 = __webpack_require__(99260);

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 异常捕获的状态拦截，请勿修改
 */

const state = () => ({
  errorLogs: []
});
const getters = {
  errorLogs: state => state.errorLogs
};
const mutations = {
  addErrorLog(state, errorLog) {
    state.errorLogs.push(errorLog);
  },
  clearErrorLog: state => {
    state.errorLogs.splice(0);
  }
};
const actions = {
  addErrorLog({
    commit
  }, errorLog) {
    commit('addErrorLog', errorLog);
  },
  clearErrorLog({
    commit
  }) {
    commit('clearErrorLog');
  }
};
/* export default */ __webpack_exports__["default"] = ({
  state,
  getters,
  mutations,
  actions
});

}),
59461: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _router__rspack_import_0 = __webpack_require__(22797);
/* import */ var _api_router__rspack_import_1 = __webpack_require__(8715);
/* import */ var _utils_handleRoutes__rspack_import_2 = __webpack_require__(25965);
/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 路由拦截状态管理，目前两种模式：all模式与intelligence模式
 */



const state = () => ({
  routes: [],
  partialRoutes: []
});
const getters = {
  routes: state => state.routes,
  partialRoutes: state => state.partialRoutes
};
const mutations = {
  setRoutes(state, routes) {
    state.routes = _router__rspack_import_0.constantRoutes.concat(routes);
  },
  setAllRoutes(state, routes) {
    state.routes = _router__rspack_import_0.constantRoutes.concat(routes);
  }
};
const actions = {
  /**
   * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
   * @description intelligence模式设置路由
   * @param {*} { commit }
   * @param {*} permissions
   * @returns
   */
  async setRoutes({
    commit
  }, permissions) {
    //根据permissions做路由筛选
    let accessedRoutes = _utils_handleRoutes__rspack_import_2.filterAsyncRoutes(_router__rspack_import_0.asyncRoutes, permissions);
    commit('setRoutes', accessedRoutes);
    return accessedRoutes;
  },
  /**
   * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
   * @description all模式设置路由
   * @param {*} { commit }
   * @returns
   */
  async setAllRoutes({
    commit
  }) {
    try {
      let {
        data
      } = await _api_router__rspack_import_1.getRouterList();
      if (!data || !Array.isArray(data)) {
        console.error('后端返回的路由数据格式不正确', data);
        data = [];
      }
      const accessedRoutes = _utils_handleRoutes__rspack_import_2.convertRouter(data);
      commit('setAllRoutes', accessedRoutes);
      return accessedRoutes;
    } catch (error) {
      console.error('获取路由列表失败', error);
      commit('setAllRoutes', []);
      return [];
    }
  }
};
/* export default */ __webpack_exports__["default"] = ({
  state,
  getters,
  mutations,
  actions
});

}),
16590: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _config__rspack_import_0 = __webpack_require__(10786);
/* import */ var _config__rspack_import_0_default = /*#__PURE__*/__webpack_require__.n(_config__rspack_import_0);
/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 所有全局配置的状态管理，如无必要请勿修改
 */


const {
  tabsBar,
  logo,
  layout,
  header,
  themeBar
} = (_config__rspack_import_0_default());
const theme = JSON.parse(localStorage.getItem('vue-admin-better-theme')) || '';
const state = () => ({
  tabsBar: theme.tabsBar || tabsBar,
  logo,
  collapse: false,
  layout: theme.layout || layout,
  header: theme.header || header,
  device: 'desktop',
  themeBar
});
const getters = {
  collapse: state => state.collapse,
  device: state => state.device,
  header: state => state.header,
  layout: state => state.layout,
  logo: state => state.logo,
  tabsBar: state => state.tabsBar,
  themeBar: state => state.themeBar
};
const mutations = {
  changeLayout: (state, layout) => {
    if (layout) state.layout = layout;
  },
  changeHeader: (state, header) => {
    if (header) state.header = header;
  },
  changeTabsBar: (state, tabsBar) => {
    if (tabsBar) state.tabsBar = tabsBar;
  },
  changeCollapse: state => {
    state.collapse = !state.collapse;
  },
  foldSideBar: state => {
    state.collapse = true;
  },
  openSideBar: state => {
    state.collapse = false;
  },
  toggleDevice: (state, device) => {
    state.device = device;
  }
};
const actions = {
  changeLayout({
    commit
  }, layout) {
    commit('changeLayout', layout);
  },
  changeHeader({
    commit
  }, header) {
    commit('changeHeader', header);
  },
  changeTabsBar({
    commit
  }, tabsBar) {
    commit('changeTabsBar', tabsBar);
  },
  changeCollapse({
    commit
  }) {
    commit('changeCollapse');
  },
  foldSideBar({
    commit
  }) {
    commit('foldSideBar');
  },
  openSideBar({
    commit
  }) {
    commit('openSideBar');
  },
  toggleDevice({
    commit
  }, device) {
    commit('toggleDevice', device);
  }
};
/* export default */ __webpack_exports__["default"] = ({
  state,
  getters,
  mutations,
  actions
});

}),
72435: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 代码生成机状态管理
 */

const state = () => ({
  srcCode: ''
});
const getters = {
  srcTableCode: state => state.srcCode
};
const mutations = {
  setTableCode(state, srcCode) {
    state.srcCode = srcCode;
  }
};
const actions = {
  setTableCode({
    commit
  }, srcCode) {
    commit('setTableCode', srcCode);
  }
};
/* export default */ __webpack_exports__["default"] = ({
  state,
  getters,
  mutations,
  actions
});

}),
56578: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_array_push_js__rspack_import_0 = __webpack_require__(99260);
/* import */ var core_js_modules_es_iterator_constructor_js__rspack_import_1 = __webpack_require__(65649);
/* import */ var core_js_modules_es_iterator_filter_js__rspack_import_2 = __webpack_require__(47399);
/* import */ var core_js_modules_es_iterator_find_js__rspack_import_3 = __webpack_require__(60522);
/* import */ var core_js_modules_es_iterator_for_each_js__rspack_import_4 = __webpack_require__(62922);





/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description tabsBar多标签页逻辑，前期借鉴了很多开源项目发现都有个共同的特点很繁琐并不符合框架设计的初衷，后来在github用户hipi的启发下完成了重构，请勿修改
 */

const state = () => ({
  visitedRoutes: []
});
const getters = {
  visitedRoutes: state => state.visitedRoutes
};
const mutations = {
  addVisitedRoute(state, route) {
    let target = state.visitedRoutes.find(item => item.path === route.path);
    if (target) {
      if (route.fullPath !== target.fullPath) Object.assign(target, route);
      return;
    }
    state.visitedRoutes.push(Object.assign({}, route));
  },
  delVisitedRoute(state, route) {
    state.visitedRoutes.forEach((item, index) => {
      if (item.path === route.path) state.visitedRoutes.splice(index, 1);
    });
  },
  delOthersVisitedRoute(state, route) {
    state.visitedRoutes = state.visitedRoutes.filter(item => item.meta.affix || item.path === route.path);
  },
  delLeftVisitedRoute(state, route) {
    let index = state.visitedRoutes.length;
    state.visitedRoutes = state.visitedRoutes.filter(item => {
      if (item.name === route.name) index = state.visitedRoutes.indexOf(item);
      return item.meta.affix || index <= state.visitedRoutes.indexOf(item);
    });
  },
  delRightVisitedRoute(state, route) {
    let index = state.visitedRoutes.length;
    state.visitedRoutes = state.visitedRoutes.filter(item => {
      if (item.name === route.name) index = state.visitedRoutes.indexOf(item);
      return item.meta.affix || index >= state.visitedRoutes.indexOf(item);
    });
  },
  delAllVisitedRoutes(state) {
    state.visitedRoutes = state.visitedRoutes.filter(item => item.meta.affix);
  },
  updateVisitedRoute(state, route) {
    state.visitedRoutes.forEach(item => {
      if (item.path === route.path) item = Object.assign(item, route);
    });
  }
};
const actions = {
  addVisitedRoute({
    commit
  }, route) {
    commit('addVisitedRoute', route);
  },
  async delRoute({
    dispatch,
    state
  }, route) {
    await dispatch('delVisitedRoute', route);
    return {
      visitedRoutes: [...state.visitedRoutes]
    };
  },
  delVisitedRoute({
    commit,
    state
  }, route) {
    commit('delVisitedRoute', route);
    return [...state.visitedRoutes];
  },
  async delOthersRoutes({
    dispatch,
    state
  }, route) {
    await dispatch('delOthersVisitedRoute', route);
    return {
      visitedRoutes: [...state.visitedRoutes]
    };
  },
  async delLeftRoutes({
    dispatch,
    state
  }, route) {
    await dispatch('delLeftVisitedRoute', route);
    return {
      visitedRoutes: [...state.visitedRoutes]
    };
  },
  async delRightRoutes({
    dispatch,
    state
  }, route) {
    await dispatch('delRightVisitedRoute', route);
    return {
      visitedRoutes: [...state.visitedRoutes]
    };
  },
  delOthersVisitedRoute({
    commit,
    state
  }, route) {
    commit('delOthersVisitedRoute', route);
    return [...state.visitedRoutes];
  },
  delLeftVisitedRoute({
    commit,
    state
  }, route) {
    commit('delLeftVisitedRoute', route);
    return [...state.visitedRoutes];
  },
  delRightVisitedRoute({
    commit,
    state
  }, route) {
    commit('delRightVisitedRoute', route);
    return [...state.visitedRoutes];
  },
  async delAllRoutes({
    dispatch,
    state
  }, route) {
    await dispatch('delAllVisitedRoutes', route);
    return {
      visitedRoutes: [...state.visitedRoutes]
    };
  },
  delAllVisitedRoutes({
    commit,
    state
  }) {
    commit('delAllVisitedRoutes');
    return [...state.visitedRoutes];
  },
  updateVisitedRoute({
    commit
  }, route) {
    commit('updateVisitedRoute', route);
  }
};
/* export default */ __webpack_exports__["default"] = ({
  state,
  getters,
  mutations,
  actions
});

}),
77328: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var vue__rspack_import_4 = __webpack_require__(15091);
/* import */ var _api_user__rspack_import_0 = __webpack_require__(55413);
/* import */ var _utils_accessToken__rspack_import_1 = __webpack_require__(2470);
/* import */ var _router__rspack_import_2 = __webpack_require__(22797);
/* import */ var _config__rspack_import_3 = __webpack_require__(10786);
/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 登录、获取用户信息、退出登录、清除accessToken逻辑，不建议修改
 */






const state = () => ({
  accessToken: _utils_accessToken__rspack_import_1.getAccessToken(),
  username: '',
  avatar: '',
  permissions: []
});
const getters = {
  accessToken: state => state.accessToken,
  username: state => state.username,
  avatar: state => state.avatar,
  permissions: state => state.permissions
};
const mutations = {
  setAccessToken(state, accessToken) {
    state.accessToken = accessToken;
    _utils_accessToken__rspack_import_1.setAccessToken(accessToken);
  },
  setUsername(state, username) {
    state.username = username;
  },
  setAvatar(state, avatar) {
    state.avatar = avatar;
  },
  setPermissions(state, permissions) {
    state.permissions = permissions;
  }
};
const actions = {
  setPermissions({
    commit
  }, permissions) {
    commit('setPermissions', permissions);
  },
  async login({
    commit
  }, userInfo) {
    const {
      data
    } = await _api_user__rspack_import_0.login(userInfo);
    const accessToken = data[_config__rspack_import_3.tokenName];
    if (accessToken) {
      commit('setAccessToken', accessToken);
      const hour = new Date().getHours();
      const thisTime = hour < 8 ? '早上好' : hour <= 11 ? '上午好' : hour <= 13 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
      vue__rspack_import_4["default"].prototype.$baseNotify(`欢迎登录${_config__rspack_import_3.title}`, `${thisTime}！`);
    } else {
      vue__rspack_import_4["default"].prototype.$baseMessage(`登录接口异常，未正确返回${_config__rspack_import_3.tokenName}...`, 'error');
    }
  },
  async getUserInfo({
    commit,
    state
  }) {
    const {
      data
    } = await _api_user__rspack_import_0.getUserInfo(state.accessToken);
    if (!data) {
      vue__rspack_import_4["default"].prototype.$baseMessage('验证失败，请重新登录...', 'error');
      return false;
    }
    let {
      permissions,
      username,
      avatar
    } = data;
    if (permissions && username && Array.isArray(permissions)) {
      commit('setPermissions', permissions);
      commit('setUsername', username);
      commit('setAvatar', avatar);
      return permissions;
    } else {
      vue__rspack_import_4["default"].prototype.$baseMessage('用户信息接口异常', 'error');
      return false;
    }
  },
  async logout({
    dispatch
  }) {
    await _api_user__rspack_import_0.logout(state.accessToken);
    await dispatch('resetAccessToken');
    await _router__rspack_import_2.resetRouter();
  },
  resetAccessToken({
    commit
  }) {
    commit('setPermissions', []);
    commit('setAccessToken', '');
    _utils_accessToken__rspack_import_1.removeAccessToken();
  }
};
/* export default */ __webpack_exports__["default"] = ({
  state,
  getters,
  mutations,
  actions
});

}),
2470: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _config__rspack_import_0 = __webpack_require__(10786);


/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 获取accessToken
 * @returns {string|ActiveX.IXMLDOMNode|Promise<any>|any|IDBRequest<any>|MediaKeyStatus|FormDataEntryValue|Function|Promise<Credential | null>}
 */
function getAccessToken() {
  if (_config__rspack_import_0.storage) {
    if ('localStorage' === _config__rspack_import_0.storage) {
      return localStorage.getItem(_config__rspack_import_0.tokenTableName);
    } else if ('sessionStorage' === _config__rspack_import_0.storage) {
      return sessionStorage.getItem(_config__rspack_import_0.tokenTableName);
    } else {
      return localStorage.getItem(_config__rspack_import_0.tokenTableName);
    }
  } else {
    return localStorage.getItem(_config__rspack_import_0.tokenTableName);
  }
}

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 存储accessToken
 * @param accessToken
 * @returns {void|*}
 */
function setAccessToken(accessToken) {
  if (_config__rspack_import_0.storage) {
    if ('localStorage' === _config__rspack_import_0.storage) {
      return localStorage.setItem(_config__rspack_import_0.tokenTableName, accessToken);
    } else if ('sessionStorage' === _config__rspack_import_0.storage) {
      return sessionStorage.setItem(_config__rspack_import_0.tokenTableName, accessToken);
    } else {
      return localStorage.setItem(_config__rspack_import_0.tokenTableName, accessToken);
    }
  } else {
    return localStorage.setItem(_config__rspack_import_0.tokenTableName, accessToken);
  }
}

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 移除accessToken
 * @returns {void|Promise<void>}
 */
function removeAccessToken() {
  if (_config__rspack_import_0.storage) {
    if ('localStorage' === _config__rspack_import_0.storage) {
      return localStorage.removeItem(_config__rspack_import_0.tokenTableName);
    } else if ('sessionStorage' === _config__rspack_import_0.storage) {
      return sessionStorage.clear();
    } else {
      return localStorage.removeItem(_config__rspack_import_0.tokenTableName);
    }
  } else {
    return localStorage.removeItem(_config__rspack_import_0.tokenTableName);
  }
}
__webpack_require__.d(__webpack_exports__, {
}, {
  getAccessToken: getAccessToken,
  removeAccessToken: removeAccessToken,
  setAccessToken: setAccessToken
});


}),
12156: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var jsencrypt__rspack_import_1 = __webpack_require__(71744);
/* import */ var _api_publicKey__rspack_import_0 = __webpack_require__(14204);


const privateKey = 'MIICdwIBADANBgkqhkiG9w0BAQEFAASCAmEwggJdAgEAAoGBAMFPa+v52FkSUXvcUnrGI/XzW3EpZRI0s9BCWJ3oNQmEYA5luWW5p8h0uadTIoTyYweFPdH4hveyxlwmS7oefvbIdiP+o+QIYW/R4Wjsb4Yl8MhR4PJqUE3RCy6IT9fM8ckG4kN9ECs6Ja8fQFc6/mSl5dJczzJO3k1rWMBhKJD/AgMBAAECgYEAucMakH9dWeryhrYoRHcXo4giPVJsH9ypVt4KzmOQY/7jV7KFQK3x//27UoHfUCak51sxFw9ek7UmTPM4HjikA9LkYeE7S381b4QRvFuf3L6IbMP3ywJnJ8pPr2l5SqQ00W+oKv+w/VmEsyUHr+k4Z+4ik+FheTkVWp566WbqFsECQQDjYaMcaKw3j2Zecl8T6eUe7fdaRMIzp/gcpPMfT/9rDzIQk+7ORvm1NI9AUmFv/FAlfpuAMrdL2n7p9uznWb7RAkEA2aP934kbXg5bdV0R313MrL+7WTK/qdcYxATUbMsMuWWQBoS5irrt80WCZbG48hpocJavLNjbtrjmUX3CuJBmzwJAOJg8uP10n/+ZQzjEYXh+BszEHDuw+pp8LuT/fnOy5zrJA0dO0RjpXijO3vuiNPVgHXT9z1LQPJkNrb5ACPVVgQJBALPeb4uV0bNrJDUb5RB4ghZnIxv18CcaqNIft7vuGCcFBAIPIRTBprR+RuVq+xHDt3sNXdsvom4h49+Hky1b0ksCQBBwUtVaqH6ztCtwUF1j2c/Zcrt5P/uN7IHAd44K0gIJc1+Csr3qPG+G2yoqRM8KVqLI8Z2ZYn9c+AvEE+L9OQY=';

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description RSA加密
 * @param data
 * @returns {Promise<{param: PromiseLike<ArrayBuffer>}|*>}
 */
async function encryptedData(data) {
  let publicKey = '';
  const res = await _api_publicKey__rspack_import_0.getPublicKey();
  publicKey = res.data.publicKey;
  if (res.data.mockServer) {
    publicKey = '';
  }
  if (publicKey == '') {
    return data;
  }
  const encrypt = new jsencrypt__rspack_import_1["default"]();
  encrypt.setPublicKey(`-----BEGIN PUBLIC KEY-----${publicKey}-----END PUBLIC KEY-----`);
  data = encrypt.encrypt(JSON.stringify(data));
  return {
    param: data
  };
}

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description RSA解密
 * @param data
 * @returns {PromiseLike<ArrayBuffer>}
 */
function decryptedData(data) {
  const decrypt = new jsencrypt__rspack_import_1["default"]();
  decrypt.setPrivateKey(`-----BEGIN RSA PRIVATE KEY-----${privateKey}-----END RSA PRIVATE KEY-----`);
  data = decrypt.decrypt(JSON.stringify(data));
  return data;
}
__webpack_require__.d(__webpack_exports__, {
}, {
  decryptedData: decryptedData,
  encryptedData: encryptedData
});


}),
94477: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_array_includes_js__rspack_import_0 = __webpack_require__(19945);
/* import */ var vue__rspack_import_4 = __webpack_require__(15091);
/* import */ var _store__rspack_import_1 = __webpack_require__(15017);
/* import */ var _utils_validate__rspack_import_3 = __webpack_require__(69359);
/* import */ var _config__rspack_import_2 = __webpack_require__(10786);





const needErrorLog = _config__rspack_import_2.errorLog;
const checkNeed = () => {
  const env = "production";
  if (_utils_validate__rspack_import_3.isString(needErrorLog)) {
    return env === needErrorLog;
  }
  if (_utils_validate__rspack_import_3.isArray(needErrorLog)) {
    return needErrorLog.includes(env);
  }
  return false;
};

// 检查是否是Chrome扩展相关错误
const isChromeExtensionError = err => {
  if (!err) return false;

  // 错误消息是字符串
  if (typeof err.message === 'string') {
    return err.message.includes('runtime.lastError') || err.message.includes('message port closed') || err.message.includes('The message port closed');
  }

  // 错误本身是字符串
  if (typeof err === 'string') {
    return err.includes('runtime.lastError') || err.includes('message port closed') || err.includes('The message port closed');
  }
  return false;
};
if (checkNeed()) {
  vue__rspack_import_4["default"].config.errorHandler = (err, vm, info) => {
    // 过滤Chrome扩展相关错误
    if (isChromeExtensionError(err)) {
      return;
    }
    console.error('vue-admin-better错误拦截:', err, vm, info);
    const url = window.location.href;
    vue__rspack_import_4["default"].nextTick(() => {
      _store__rspack_import_1["default"].dispatch('errorLog/addErrorLog', {
        err,
        vm,
        info,
        url
      });
    });
  };
}

}),
25965: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_array_includes_js__rspack_import_0 = __webpack_require__(19945);
/* import */ var core_js_modules_es_array_push_js__rspack_import_1 = __webpack_require__(99260);
/* import */ var core_js_modules_es_iterator_constructor_js__rspack_import_2 = __webpack_require__(65649);
/* import */ var core_js_modules_es_iterator_filter_js__rspack_import_3 = __webpack_require__(47399);
/* import */ var core_js_modules_es_iterator_for_each_js__rspack_import_4 = __webpack_require__(62922);
/* import */ var core_js_modules_es_iterator_map_js__rspack_import_5 = __webpack_require__(14167);
/* import */ var core_js_modules_es_iterator_some_js__rspack_import_6 = __webpack_require__(70705);







/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description all模式渲染后端返回路由
 * @param constantRoutes
 * @returns {*}
 */
function convertRouter(asyncRoutes) {
  // 处理空值情况
  if (!asyncRoutes || !Array.isArray(asyncRoutes)) {
    console.warn('后端返回的路由格式不正确或为空');
    return [];
  }
  return asyncRoutes.map(route => {
    if (!route) return null;
    if (route.component) {
      if (route.component === 'Layout') {
        route.component = () => Promise.resolve(/* import() */).then(__webpack_require__.bind(__webpack_require__, 9482));
      } else if (route.component === 'EmptyLayout') {
        route.component = () => Promise.resolve(/* import() */).then(__webpack_require__.bind(__webpack_require__, 69255));
      } else {
        try {
          const index = route.component.indexOf('views');
          const path = index > 0 ? route.component.slice(index) : `views/${route.component}`;
          route.component = () => __webpack_require__(15192)(`./${path}`).catch(err => {
            console.error(`路由组件加载失败: @/${path}`, err);
            return __webpack_require__.e(/* import() */ 151).then(__webpack_require__.bind(__webpack_require__, 64346));
          });
        } catch (err) {
          console.error(`路由组件解析失败: ${route.component}`, err);
          route.component = () => __webpack_require__.e(/* import() */ 151).then(__webpack_require__.bind(__webpack_require__, 64346));
        }
      }
    }
    if (route.children) {
      if (Array.isArray(route.children) && route.children.length) {
        route.children = convertRouter(route.children);
        // 过滤掉空路由
        route.children = route.children.filter(child => child !== null);
      }
      if (!route.children || route.children.length === 0) delete route.children;
    }
    return route;
  }).filter(route => route !== null); // 过滤掉无效路由
}

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 判断当前路由是否包含权限
 * @param permissions
 * @param route
 * @returns {boolean|*}
 */
function hasPermission(permissions, route) {
  // 确保permissions是数组
  if (!permissions || !Array.isArray(permissions)) {
    return false;
  }
  if (route.meta && route.meta.permissions) {
    return permissions.some(role => route.meta.permissions.includes(role));
  } else {
    return true;
  }
}

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description intelligence模式根据permissions数组拦截路由
 * @param routes
 * @param permissions
 * @returns {[]}
 */
function filterAsyncRoutes(routes, permissions) {
  // 处理无效参数
  if (!routes || !Array.isArray(routes)) {
    return [];
  }
  if (!permissions || !Array.isArray(permissions)) {
    return [];
  }
  const finallyRoutes = [];
  routes.forEach(route => {
    if (!route) return;
    const item = {
      ...route
    };
    if (hasPermission(permissions, item)) {
      if (item.children && Array.isArray(item.children)) {
        item.children = filterAsyncRoutes(item.children, permissions);
      }
      finallyRoutes.push(item);
    }
  });
  return finallyRoutes;
}
__webpack_require__.d(__webpack_exports__, {
}, {
  convertRouter: convertRouter,
  filterAsyncRoutes: filterAsyncRoutes
});


}),
46994: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _config__rspack_import_0 = __webpack_require__(10786);


/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 设置标题
 * @param pageTitle
 * @returns {string}
 */
function getPageTitle(pageTitle) {
  if (pageTitle) return `${pageTitle}-${_config__rspack_import_0.title}`;
  return `${_config__rspack_import_0.title}`;
}
__webpack_require__.d(__webpack_exports__, {
}, {
  "default": getPageTitle
});


}),
44226: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var layouts__rspack_import_0 = __webpack_require__(36369);
/**
 * @description 只在控制台打印layouts/index.js中的内容
 */

function printLayoutsInfo() {
  // 只在控制台打印
  (0,layouts__rspack_import_0.donationConsole)();
}
__webpack_require__.d(__webpack_exports__, {
}, {
  printLayoutsInfo: printLayoutsInfo
});


}),
34648: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var core_js_modules_es_array_includes_js__rspack_import_0 = __webpack_require__(19945);
/* import */ var core_js_modules_es_array_push_js__rspack_import_1 = __webpack_require__(99260);
/* import */ var core_js_modules_es_iterator_constructor_js__rspack_import_2 = __webpack_require__(65649);
/* import */ var core_js_modules_es_iterator_some_js__rspack_import_3 = __webpack_require__(70705);
/* import */ var vue__rspack_import_7 = __webpack_require__(15091);
/* import */ var axios__rspack_import_8 = __webpack_require__(82544);
/* import */ var _config__rspack_import_4 = __webpack_require__(10786);
/* import */ var _store__rspack_import_5 = __webpack_require__(15017);
/* import */ var qs__rspack_import_9 = __webpack_require__(87058);
/* import */ var qs__rspack_import_9_default = /*#__PURE__*/__webpack_require__.n(qs__rspack_import_9);
/* import */ var _router__rspack_import_6 = __webpack_require__(22797);
/* import */ var _utils_validate__rspack_import_10 = __webpack_require__(69359);











let loadingInstance;

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 处理code异常
 * @param {*} code
 * @param {*} msg
 */
const handleCode = (code, msg) => {
  switch (code) {
    case _config__rspack_import_4.invalidCode:
      vue__rspack_import_7["default"].prototype.$baseMessage(msg || `后端接口${code}异常`, 'error');
      _store__rspack_import_5["default"].dispatch('user/resetAccessToken').catch(() => {});
      if (_config__rspack_import_4.loginInterception) {
        location.reload();
      }
      break;
    case _config__rspack_import_4.noPermissionCode:
      _router__rspack_import_6["default"].push({
        path: '/401'
      }).catch(() => {});
      break;
    default:
      vue__rspack_import_7["default"].prototype.$baseMessage(msg || `后端接口${code}异常`, 'error');
      break;
  }
};

// 请求重试配置
const retryConfig = {
  retry: 3,
  // 重试次数
  retryDelay: 1000 // 重试间隔时间
};

// 创建axios实例
const instance = axios__rspack_import_8["default"].create({
  baseURL: _config__rspack_import_4.baseURL,
  timeout: _config__rspack_import_4.requestTimeout,
  headers: {
    'Content-Type': _config__rspack_import_4.contentType
  }
});

// 请求重试方法
instance.defaults.retry = retryConfig.retry;
instance.defaults.retryDelay = retryConfig.retryDelay;

// 请求拦截器
instance.interceptors.request.use(config => {
  if (_store__rspack_import_5["default"].getters["user/accessToken"]) {
    config.headers[_config__rspack_import_4.tokenName] = _store__rspack_import_5["default"].getters["user/accessToken"];
  }
  //这里会过滤所有为空、0、false的key，如果不需要请自行注释
  if (config.data) config.data = vue__rspack_import_7["default"].prototype.$baseLodash.pickBy(config.data, vue__rspack_import_7["default"].prototype.$baseLodash.identity);
  if (config.data && config.headers['Content-Type'] === 'application/x-www-form-urlencoded;charset=UTF-8') config.data = qs__rspack_import_9_default().stringify(config.data);
  if (_config__rspack_import_4.debounce.some(item => config.url.includes(item))) loadingInstance = vue__rspack_import_7["default"].prototype.$baseLoading();
  return config;
}, error => {
  return Promise.reject(error);
});

// 响应拦截器
instance.interceptors.response.use(response => {
  if (loadingInstance) loadingInstance.close();
  const {
    data,
    config
  } = response;

  // 判断data是否为undefined或null
  if (data === undefined || data === null) {
    vue__rspack_import_7["default"].prototype.$baseMessage('后端接口返回数据为空', 'error');
    return Promise.reject('后端接口返回数据为空');
  }

  // 安全地解构code和msg，避免undefined异常
  const code = data.code !== undefined ? data.code : null;
  const msg = data.msg !== undefined ? data.msg : '未知错误';

  // 操作正常Code数组
  const codeVerificationArray = _utils_validate__rspack_import_10.isArray(_config__rspack_import_4.successCode) ? [..._config__rspack_import_4.successCode] : [...[_config__rspack_import_4.successCode]];

  // 是否操作正常
  if (code !== null && codeVerificationArray.includes(code)) {
    return data;
  } else {
    handleCode(code, msg);
    return Promise.reject(`vue-admin-better请求异常拦截:${JSON.stringify({
      url: config.url,
      code,
      msg
    })}` || 'Error');
  }
}, error => {
  if (loadingInstance) loadingInstance.close();

  // 处理请求重试
  const {
    config
  } = error;
  if (config && config.retry) {
    // 设置当前重试次数
    config.__retryCount = config.__retryCount || 0;

    // 检查是否可以重试
    if (config.__retryCount < config.retry) {
      // 增加重试次数
      config.__retryCount += 1;

      // 创建新的Promise进行重试
      const backoff = new Promise(resolve => {
        setTimeout(() => {
          console.log(`重试请求: ${config.url}, 尝试次数: ${config.__retryCount}`);
          resolve();
        }, config.retryDelay || 1000);
      });

      // 重新发起请求
      return backoff.then(() => instance(config));
    }
  }

  // 处理undefined或无法解析的错误情况
  if (!error) {
    vue__rspack_import_7["default"].prototype.$baseMessage('发生未知错误', 'error');
    return Promise.reject('发生未知错误');
  }
  const {
    response,
    message
  } = error;
  if (response && response.data) {
    const {
      status,
      data
    } = response;
    handleCode(status, data.msg || message || '未知错误');
    return Promise.reject(error);
  } else {
    let errorMsg = '后端接口未知异常';
    if (message) {
      if (message === 'Network Error') {
        errorMsg = '后端接口连接异常';
      } else if (message.includes('timeout')) {
        errorMsg = '后端接口请求超时';
      } else if (message.includes('Request failed with status code')) {
        const code = message.substr(message.length - 3);
        errorMsg = `后端接口${code}异常`;
      }
    }
    vue__rspack_import_7["default"].prototype.$baseMessage(errorMsg, 'error');
    return Promise.reject(error);
  }
});
/* export default */ __webpack_exports__["default"] = (instance);

}),
17992: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/* import */ var _config__rspack_import_0 = __webpack_require__(10786);
/* import */ var lodash__rspack_import_1 = __webpack_require__(24365);
/* import */ var element_ui__rspack_import_2 = __webpack_require__(61093);
/* import */ var _store__rspack_import_3 = __webpack_require__(15017);
/* import */ var _utils_accessToken__rspack_import_4 = __webpack_require__(2470);





const accessToken = _store__rspack_import_3["default"].getters["user/accessToken"];
const layout = _store__rspack_import_3["default"].getters["settings/layout"];
const install = Vue => {
  /* 全局accessToken */
  Vue.prototype.$baseAccessToken = () => {
    return accessToken || _utils_accessToken__rspack_import_4.getAccessToken();
  };
  /* 全局标题 */
  Vue.prototype.$baseTitle = (() => {
    return _config__rspack_import_0.title;
  })();
  /* 全局加载层 */
  Vue.prototype.$baseLoading = (index, text) => {
    let loading;
    if (!index) {
      loading = element_ui__rspack_import_2.Loading.service({
        lock: true,
        text: text || _config__rspack_import_0.loadingText,
        background: 'hsla(0,0%,100%,.8)'
      });
    } else {
      loading = element_ui__rspack_import_2.Loading.service({
        lock: true,
        text: text || _config__rspack_import_0.loadingText,
        spinner: `vab-loading-type${index}`,
        background: 'hsla(0,0%,100%,.8)'
      });
    }
    return loading;
  };
  /* 全局多彩加载层 */
  Vue.prototype.$baseColorfullLoading = (index, text) => {
    let loading;
    if (!index) {
      loading = element_ui__rspack_import_2.Loading.service({
        lock: true,
        text: text || _config__rspack_import_0.loadingText,
        spinner: 'dots-loader',
        background: 'hsla(0,0%,100%,.8)'
      });
    } else {
      switch (index) {
        case 1:
          index = 'dots';
          break;
        case 2:
          index = 'gauge';
          break;
        case 3:
          index = 'inner-circles';
          break;
        case 4:
          index = 'plus';
          break;
      }
      loading = element_ui__rspack_import_2.Loading.service({
        lock: true,
        text: text || _config__rspack_import_0.loadingText,
        spinner: `${index}-loader`,
        background: 'hsla(0,0%,100%,.8)'
      });
    }
    return loading;
  };
  /* 全局Message */
  Vue.prototype.$baseMessage = (message, type) => {
    (0,element_ui__rspack_import_2.Message)({
      offset: 60,
      showClose: true,
      message: message,
      type: type,
      dangerouslyUseHTMLString: true,
      duration: _config__rspack_import_0.messageDuration
    });
  };

  /* 全局Alert */
  Vue.prototype.$baseAlert = (content, title, callback) => {
    element_ui__rspack_import_2.MessageBox.alert(content, title || '温馨提示', {
      confirmButtonText: '确定',
      dangerouslyUseHTMLString: true,
      callback: () => {
        if (callback) {
          callback();
        }
      }
    });
  };

  /* 全局Confirm */
  Vue.prototype.$baseConfirm = (content, title, callback1, callback2) => {
    element_ui__rspack_import_2.MessageBox.confirm(content, title || '温馨提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      closeOnClickModal: false,
      type: 'warning'
    }).then(() => {
      if (callback1) {
        callback1();
      }
    }).catch(() => {
      if (callback2) {
        callback2();
      }
    });
  };

  /* 全局Notification */
  Vue.prototype.$baseNotify = (message, title, type, position) => {
    (0,element_ui__rspack_import_2.Notification)({
      title: title,
      message: message,
      position: position || 'top-right',
      type: type || 'success',
      duration: _config__rspack_import_0.messageDuration
    });
  };

  /* 全局TableHeight */
  Vue.prototype.$baseTableHeight = formType => {
    let height = window.innerHeight;
    let paddingHeight = 400;
    const formHeight = 50;
    if (layout === 'vertical') {
      paddingHeight = 365;
    }
    if ('number' == typeof formType) {
      height = height - paddingHeight - formHeight * formType;
    } else {
      height = height - paddingHeight;
    }
    return height;
  };

  /* 全局lodash */
  Vue.prototype.$baseLodash = lodash__rspack_import_1;
  /* 全局事件总线 */
  Vue.prototype.$baseEventBus = new Vue();
};
if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue);
}
/* export default */ __webpack_exports__["default"] = (install);

}),
69359: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
__webpack_require__.r(__webpack_exports__);
/**
 * @author zxwk1998  （不想保留author可删除）
 * @description 判读是否为外链
 * @param path
 * @returns {boolean}
 */
function isExternal(path) {
  return /^(https?:|mailto:|tel:)/.test(path);
}

/**
 * @author https://github.com/zxwk1998/vue-admin-better （不想保留author可删除）
 * @description 校验密码是否小于6位
 * @param str
 * @returns {boolean}
 */
function isPassword(str) {
  return str.length >= 6;
}

/**
 * @author zxwk1998  （不想保留author可删除）
 * @description 判断是否是字符串
 * @param str
 * @returns {boolean}
 */
function isString(str) {
  return typeof str === 'string' || str instanceof String;
}

/**
 * @author zxwk1998  （不想保留author可删除）
 * @description 判断是否是数组
 * @param arg
 * @returns {arg is any[]|boolean}
 */
function isArray(arg) {
  if (typeof Array.isArray === 'undefined') {
    return Object.prototype.toString.call(arg) === '[object Array]';
  }
  return Array.isArray(arg);
}

/**
 * @author zxwk1998  （不想保留author可删除）
 * @description 判断是否是手机号
 * @param str
 * @returns {boolean}
 */
function isPhone(str) {
  const reg = /^1\d{10}$/;
  return reg.test(str);
}
__webpack_require__.d(__webpack_exports__, {
}, {
  isArray: isArray,
  isExternal: isExternal,
  isPassword: isPassword,
  isPhone: isPhone,
  isString: isString
});


}),
32903: (function (__unused_rspack_module, __webpack_exports__, __webpack_require__) {
"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ App; }
});

;// CONCATENATED MODULE: ./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/index.js??vue-loader-options!./src/App.vue?vue&type=template&id=0607e7a4&
var render = function () {var _vm=this;var _h=_vm.$createElement;var _c=_vm._self._c||_h;return _c('div',{attrs:{"id":"vue-admin-better"}},[_c('router-view')],1)}
var staticRenderFns = []


;// CONCATENATED MODULE: ./node_modules/.pnpm/babel-loader@10.1.1_@babel+core@7.29.7_supports-color@8.1.1__@rspack+core@2.3.7_webpack_b1224a16e3de6b2c0e34dfa9a8882e3d/node_modules/babel-loader/lib/index.js??clonedRuleSet-1[0].rules[0].use!./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/index.js??vue-loader-options!./src/App.vue?vue&type=script&lang=js&
//
//
//
//
//
//

/* export default */ var Appvue_type_script_lang_js_ = ({
  name: 'App',
  mounted() {}
});
;// CONCATENATED MODULE: ./src/App.vue?vue&type=script&lang=js&
 /* export default */ var src_Appvue_type_script_lang_js_ = (Appvue_type_script_lang_js_); 
// EXTERNAL MODULE: ./node_modules/.pnpm/vue-loader@15.9.8_@vue+compiler-sfc@3.5.44_css-loader@7.1.5_@rspack+core@2.3.7_webpack@_cd471a4d19dbb5ed8e73029219520e8c/node_modules/vue-loader/lib/runtime/componentNormalizer.js
var componentNormalizer = __webpack_require__(30677);
;// CONCATENATED MODULE: ./src/App.vue





/* normalize component */
;
var component = componentNormalizer["default"](
  src_Appvue_type_script_lang_js_,
  render,
  staticRenderFns,
  false,
  null,
  null,
  null
  
)

/* export default */ var App = (component.exports);

}),
5268: (function (module, __unused_rspack_exports, __webpack_require__) {
var map = {
  "./VabAd/index.vue": "58834",
  "./VabAppMain/index.vue": "27975",
  "./VabAvatar/index.vue": "47779",
  "./VabBreadcrumb/index.vue": "30741",
  "./VabColorfullIcon/index.vue": "29963",
  "./VabErrorLog/index.vue": "24860",
  "./VabFullScreen/index.vue": "70926",
  "./VabGithubCorner/index.vue": "13682",
  "./VabLogo/index.vue": "65231",
  "./VabNav/index.vue": "2966",
  "./VabQueryForm/VabQueryFormBottomPanel.vue": "4062",
  "./VabQueryForm/VabQueryFormLeftPanel.vue": "30587",
  "./VabQueryForm/VabQueryFormRightPanel.vue": "31232",
  "./VabQueryForm/VabQueryFormTopPanel.vue": "38115",
  "./VabQueryForm/index.vue": "79903",
  "./VabSide/components/VabMenuItem.vue": "21231",
  "./VabSide/components/VabSideItem.vue": "74739",
  "./VabSide/components/VabSubmenu.vue": "27821",
  "./VabSide/index.vue": "3517",
  "./VabTabs/index.vue": "54608",
  "./VabTheme/index.vue": "72583",
  "./VabTop/index.vue": "21317"
};


function __rspack_context_module(req) {
  var id = __rspack_context_module_resolve(req);
  return __webpack_require__(id);
}
function __rspack_context_module_resolve(req) {
  if(!__webpack_require__.o(map, req)) {
    var e = new Error("Cannot find module '" + req + "'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
  }
  return map[req];
}
__rspack_context_module.keys = function() { return Object.keys(map); };
__rspack_context_module.resolve = __rspack_context_module_resolve;
module.exports = __rspack_context_module;
__rspack_context_module.id = 5268;


}),
78043: (function (module, __unused_rspack_exports, __webpack_require__) {
var map = {
  "./errorLog.js": "19411",
  "./routes.js": "59461",
  "./settings.js": "16590",
  "./table.js": "72435",
  "./tabsBar.js": "56578",
  "./user.js": "77328"
};


function __rspack_context_module(req) {
  var id = __rspack_context_module_resolve(req);
  return __webpack_require__(id);
}
function __rspack_context_module_resolve(req) {
  if(!__webpack_require__.o(map, req)) {
    var e = new Error("Cannot find module '" + req + "'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
  }
  return map[req];
}
__rspack_context_module.keys = function() { return Object.keys(map); };
__rspack_context_module.resolve = __rspack_context_module_resolve;
module.exports = __rspack_context_module;
__rspack_context_module.id = 78043;


}),
25605: (function (module, __unused_rspack_exports, __webpack_require__) {
var map = {
  "./default.scss": "30021"
};


function __rspack_context_module(req) {
  var id = __rspack_context_module_resolve(req);
  return __webpack_require__(id);
}
function __rspack_context_module_resolve(req) {
  if(!__webpack_require__.o(map, req)) {
    var e = new Error("Cannot find module '" + req + "'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
  }
  return map[req];
}
__rspack_context_module.keys = function() { return Object.keys(map); };
__rspack_context_module.resolve = __rspack_context_module_resolve;
module.exports = __rspack_context_module;
__rspack_context_module.id = 25605;


}),
15192: (function (module, __unused_rspack_exports, __webpack_require__) {
var map = {
  "./layouts/components/VabAd": [
    "58834",
    9,
    []
  ],
  "./assets/evidence/22.jpg": [
    "4712",
    1,
    [
      2817
    ]
  ],
  "./assets/evidence/4.jpg": [
    "53398",
    1,
    [
      9947
    ]
  ],
  "./views/vab/webSocket/index.vue": [
    "98088",
    9,
    [
      9921
    ]
  ],
  "./views/vab/table/index.vue": [
    "78763",
    9,
    [
      8184
    ]
  ],
  "./views/stock/": [
    "90616",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7537
    ]
  ],
  "./views/vab/table/": [
    "78763",
    9,
    [
      8184
    ]
  ],
  "./views/vab/errorLog/components/ErrorTest.vue": [
    "73619",
    9,
    [
      5968
    ]
  ],
  "./api/personalCenter.js": [
    "79939",
    9,
    [
      448
    ]
  ],
  "./layouts/components/VabSide/": [
    "3517",
    9,
    []
  ],
  "./views/personnelManagement/userManagement/index.vue": [
    "75557",
    9,
    [
      5542
    ]
  ],
  "./views/vab/chart/": [
    "52317",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      9374
    ]
  ],
  "./views/vab/nested/menu1": [
    "34203",
    9,
    [
      2424
    ]
  ],
  "./views/vab/tab": [
    "87086",
    9,
    [
      9059
    ]
  ],
  "./views/personnelManagement/roleManagement/index.vue": [
    "15539",
    9,
    [
      96
    ]
  ],
  "./assets/evidence/thumb/20.jpg": [
    "21057",
    1,
    [
      5210
    ]
  ],
  "./layouts/components/VabGithubCorner": [
    "13682",
    9,
    []
  ],
  "./layouts/components/VabAppMain/": [
    "27975",
    9,
    []
  ],
  "./layouts/components/VabBreadcrumb": [
    "30741",
    9,
    []
  ],
  "./layouts/components/VabLogo/index": [
    "65231",
    9,
    []
  ],
  "./api/user.js": [
    "55413",
    9,
    []
  ],
  "./styles/spinner/inner-circles.css": [
    "53843",
    9,
    [
      4014
    ]
  ],
  "./assets/evidence/30.jpg": [
    "13841",
    1,
    [
      266
    ]
  ],
  "./layouts/components/VabColorfullIcon/": [
    "29963",
    9,
    []
  ],
  "./layouts/components/VabFullScreen": [
    "70926",
    9,
    []
  ],
  "./views/vab/tree/": [
    "84786",
    9,
    [
      8175
    ]
  ],
  "./assets/evidence/21.jpg": [
    "15639",
    1,
    [
      6540
    ]
  ],
  "./layouts/components/VabErrorLog/": [
    "24860",
    9,
    []
  ],
  "./views/vab/chart": [
    "52317",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      9374
    ]
  ],
  "./views/vab/tab/": [
    "87086",
    9,
    [
      9059
    ]
  ],
  "./views/vab/permissions": [
    "81566",
    9,
    [
      6275
    ]
  ],
  "./utils/handleRoutes.js": [
    "25965",
    9,
    []
  ],
  "./store/modules/tabsBar.js": [
    "56578",
    9,
    []
  ],
  "./views/index": [
    "57669",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7590
    ]
  ],
  "./assets/evidence/18.jpg": [
    "96647",
    1,
    [
      1807
    ]
  ],
  "./views/vab/backToTop": [
    "43059",
    9,
    [
      5488
    ]
  ],
  "./views/mall/pay/components/Step2.vue": [
    "16564",
    9,
    [
      2933
    ]
  ],
  "./layouts/components/VabErrorLog/index": [
    "24860",
    9,
    []
  ],
  "./layouts/components/VabSide/components/VabSubmenu.vue": [
    "27821",
    9,
    []
  ],
  "./config/setting.config": [
    "71988",
    7,
    []
  ],
  "./views/personnelManagement/menuManagement/components/MenuManagementEdit": [
    "91711",
    9,
    [
      9364
    ]
  ],
  "./config/index": [
    "10786",
    7,
    []
  ],
  "./views/vab/element/index.vue": [
    "91423",
    9,
    [
      1172
    ]
  ],
  "./components/SelectTree/index.vue": [
    "744",
    9,
    [
      7841
    ]
  ],
  "./assets/evidence/15.jpg": [
    "5126",
    1,
    [
      7371
    ]
  ],
  "./layouts/components/VabLogo": [
    "65231",
    9,
    []
  ],
  "./store/modules/table.js": [
    "72435",
    9,
    []
  ],
  "./assets/evidence/24.png": [
    "95994",
    1,
    [
      55
    ]
  ],
  "./components/VabPageHeader/index": [
    "28353",
    9,
    [
      4234
    ]
  ],
  "./plugins/index": [
    "16144",
    9,
    []
  ],
  "./views/rights/piracyEvidence/": [
    "94465",
    9,
    [
      6810
    ]
  ],
  "./views/vab/upload/index.vue": [
    "53517",
    9,
    [
      5742
    ]
  ],
  "./assets/error_images/cloud.png": [
    "69369",
    1,
    [
      5970
    ]
  ],
  "./assets/evidence/thumb/23.jpg": [
    "31478",
    1,
    [
      6427
    ]
  ],
  "./utils/static": [
    "49723",
    9,
    [
      8447,
      9208
    ]
  ],
  "./layouts/components/VabErrorLog": [
    "24860",
    9,
    []
  ],
  "./utils/request.js": [
    "34648",
    9,
    []
  ],
  "./views/vab/more/index.vue": [
    "85087",
    9,
    [
      5252
    ]
  ],
  "./assets/comparison/right.jpg": [
    "36560",
    1,
    [
      2313
    ]
  ],
  "./assets/evidence/20.jpg": [
    "44474",
    1,
    [
      7991
    ]
  ],
  "./layouts/components/VabNav/index.vue": [
    "2966",
    9,
    []
  ],
  "./store/index": [
    "15017",
    9,
    []
  ],
  "./store/modules/errorLog.js": [
    "19411",
    9,
    []
  ],
  "./store/modules/user": [
    "77328",
    9,
    []
  ],
  "./store/modules/user.js": [
    "77328",
    9,
    []
  ],
  "./layouts/components/VabQueryForm/index": [
    "79903",
    9,
    []
  ],
  "./styles/spinner/dots.css": [
    "36187",
    9,
    [
      4014
    ]
  ],
  "./views/mall/pay/index.vue": [
    "25513",
    9,
    [
      498
    ]
  ],
  "./api/personalCenter": [
    "79939",
    9,
    [
      448
    ]
  ],
  "./layouts/components/VabQueryForm/VabQueryFormLeftPanel": [
    "30587",
    9,
    []
  ],
  "./views/personalCenter/index.vue": [
    "95343",
    9,
    [
      2628
    ]
  ],
  "./views/personnelManagement/roleManagement/components/RoleManagementEdit.vue": [
    "96812",
    9,
    [
      8253
    ]
  ],
  "./main.js": [
    "97150",
    9,
    []
  ],
  "./layouts/components/VabLogo/index.vue": [
    "65231",
    9,
    []
  ],
  "./assets/evidence/3.jpg": [
    "59741",
    1,
    [
      6046
    ]
  ],
  "./components/SelectTree/": [
    "744",
    9,
    [
      7841
    ]
  ],
  "./utils/validate": [
    "69359",
    9,
    []
  ],
  "./views/rights/piracyEvidence": [
    "94465",
    9,
    [
      6810
    ]
  ],
  "./utils/accessToken.js": [
    "2470",
    9,
    []
  ],
  "./views/vab/upload/index": [
    "53517",
    9,
    [
      5742
    ]
  ],
  "./assets/evidence/thumb/36.jpg": [
    "20124",
    1,
    [
      477
    ]
  ],
  "./layouts/components/VabLogo/": [
    "65231",
    9,
    []
  ],
  "./utils/vab.js": [
    "17992",
    9,
    []
  ],
  "./views/vab/more": [
    "85087",
    9,
    [
      5252
    ]
  ],
  "./plugins/support.js": [
    "36151",
    9,
    []
  ],
  "./assets/evidence/10.jpg": [
    "86335",
    1,
    [
      5188
    ]
  ],
  "./layouts/components/VabQueryForm/index.vue": [
    "79903",
    9,
    []
  ],
  "./assets/evidence/thumb/24.jpg": [
    "62941",
    1,
    [
      6702
    ]
  ],
  "./assets/evidence/38.png": [
    "18657",
    1,
    [
      1306
    ]
  ],
  "./utils/clipboard": [
    "2383",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      2468
    ]
  ],
  "./views/vab/table/components/TableEdit": [
    "96161",
    9,
    [
      3834
    ]
  ],
  "./config/settings.js": [
    "60305",
    7,
    [
      8442
    ]
  ],
  "./views/vab/more/": [
    "85087",
    9,
    [
      5252
    ]
  ],
  "./components/VabUpload/": [
    "51197",
    9,
    [
      8734
    ]
  ],
  "./assets/evidence/thumb/13.jpg": [
    "13887",
    1,
    [
      8052
    ]
  ],
  "./views/login/index.vue": [
    "40044",
    9,
    [
      4413
    ]
  ],
  "./config/net.config.js": [
    "15409",
    7,
    []
  ],
  "./utils/vab": [
    "17992",
    9,
    []
  ],
  "./store/modules/table": [
    "72435",
    9,
    []
  ],
  "./api/router.js": [
    "8715",
    9,
    []
  ],
  "./assets/evidence/25.jpg": [
    "86299",
    1,
    [
      9000
    ]
  ],
  "./layouts/components/VabAppMain": [
    "27975",
    9,
    []
  ],
  "./layouts/export": [
    "75713",
    9,
    []
  ],
  "./views/vab/chart/index.vue": [
    "52317",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      9374
    ]
  ],
  "./api/markdown.js": [
    "27531",
    9,
    [
      8600
    ]
  ],
  "./layouts/index.vue": [
    "9482",
    9,
    []
  ],
  "./views/mall/pay/components/Step1.vue": [
    "64271",
    9,
    [
      5668
    ]
  ],
  "./views/stock": [
    "90616",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7537
    ]
  ],
  "./layouts/components/VabAvatar/": [
    "47779",
    9,
    []
  ],
  "./layouts/components/VabQueryForm/VabQueryFormBottomPanel": [
    "4062",
    9,
    []
  ],
  "./assets/evidence/thumb/35.jpg": [
    "12107",
    1,
    [
      1752
    ]
  ],
  "./components/VabSnow/index.vue": [
    "46063",
    9,
    [
      5332
    ]
  ],
  "./assets/evidence/16.jpg": [
    "62897",
    1,
    [
      4298
    ]
  ],
  "./styles/normalize.scss": [
    "35704",
    9,
    [
      4014
    ]
  ],
  "./views/vab/errorLog/index": [
    "51564",
    9,
    [
      5773
    ]
  ],
  "./views/vab/tree/index": [
    "84786",
    9,
    [
      8175
    ]
  ],
  "./assets/error_images/404.png": [
    "78462",
    1,
    [
      4899
    ]
  ],
  "./assets/evidence/41.png": [
    "2225",
    1,
    [
      2362
    ]
  ],
  "./assets/evidence/35.png": [
    "67220",
    1,
    [
      4949
    ]
  ],
  "./utils/permission.js": [
    "48194",
    9,
    [
      5599
    ]
  ],
  "./assets/evidence/34.jpg": [
    "21517",
    1,
    [
      750
    ]
  ],
  "./views/personalCenter/index": [
    "95343",
    9,
    [
      2628
    ]
  ],
  "./views/vab/tree/index.vue": [
    "84786",
    9,
    [
      8175
    ]
  ],
  "./views/vab/tab/index.vue": [
    "87086",
    9,
    [
      9059
    ]
  ],
  "./layouts/components/VabTop/index": [
    "21317",
    9,
    []
  ],
  "./config/theme.config.js": [
    "81559",
    7,
    []
  ],
  "./views/personnelManagement/userManagement/components/UserManagementEdit": [
    "3625",
    9,
    [
      1730
    ]
  ],
  "./views/vab/errorLog/index.vue": [
    "51564",
    9,
    [
      5773
    ]
  ],
  "./views/donate/index.vue": [
    "7495",
    9,
    [
      8252
    ]
  ],
  "./utils/accessToken": [
    "2470",
    9,
    []
  ],
  "./components/VabCharge/index.vue": [
    "94868",
    9,
    [
      6949
    ]
  ],
  "./views/vab/backToTop/": [
    "43059",
    9,
    [
      5488
    ]
  ],
  "./styles/variables.scss": [
    "72146",
    9,
    []
  ],
  "./views/vab/lodash/index": [
    "44199",
    9,
    [
      684
    ]
  ],
  "./assets/evidence/thumb/40.jpg": [
    "13851",
    1,
    [
      1864
    ]
  ],
  "./layouts/components/VabFullScreen/": [
    "70926",
    9,
    []
  ],
  "./views/vab/form": [
    "64582",
    9,
    [
      9291
    ]
  ],
  "./assets/error_images/401.png": [
    "27843",
    1,
    [
      4848
    ]
  ],
  "./layouts/components/VabSide/components/VabMenuItem": [
    "21231",
    9,
    []
  ],
  "./store/modules/routes.js": [
    "59461",
    9,
    []
  ],
  "./api/notice.js": [
    "98154",
    9,
    [
      6551
    ]
  ],
  "./layouts/components/VabBreadcrumb/index": [
    "30741",
    9,
    []
  ],
  "./main": [
    "97150",
    9,
    []
  ],
  "./views/vab/errorLog/": [
    "51564",
    9,
    [
      5773
    ]
  ],
  "./views/vab/nested/menu1/menu1-1/index": [
    "89905",
    9,
    [
      8330
    ]
  ],
  "./layouts/components/VabTabs/": [
    "54608",
    9,
    []
  ],
  "./utils/static.js": [
    "49723",
    9,
    [
      8447,
      9208
    ]
  ],
  "./api/github": [
    "76989",
    9,
    [
      5822
    ]
  ],
  "./views/vab/lodash/": [
    "44199",
    9,
    [
      684
    ]
  ],
  "./views/vab/loading/index": [
    "48025",
    9,
    [
      5394
    ]
  ],
  "./views/test": [
    "77406",
    9,
    [
      9587
    ]
  ],
  "./layouts/components/VabSide/index.vue": [
    "3517",
    9,
    []
  ],
  "./components/VabProfile": [
    "66289",
    9,
    [
      6858
    ]
  ],
  "./utils/errorLog.js": [
    "94477",
    9,
    []
  ],
  "./views/vab/editor/index.vue": [
    "20103",
    9,
    [
      4710,
      8188
    ]
  ],
  "./api/publicKey": [
    "14204",
    9,
    []
  ],
  "./assets/evidence/11.png": [
    "28518",
    1,
    [
      5755
    ]
  ],
  "./views/stock/index.vue": [
    "90616",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7537
    ]
  ],
  "./assets/evidence/thumb/16.jpg": [
    "32678",
    1,
    [
      6587
    ]
  ],
  "./layouts/components/VabTop": [
    "21317",
    9,
    []
  ],
  "./plugins/index.js": [
    "16144",
    9,
    []
  ],
  "./views/personnelManagement/roleManagement": [
    "15539",
    9,
    [
      96
    ]
  ],
  "./views/vab/form/": [
    "64582",
    9,
    [
      9291
    ]
  ],
  "./components/VabSnow": [
    "46063",
    9,
    [
      5332
    ]
  ],
  "./utils/errorLog": [
    "94477",
    9,
    []
  ],
  "./layouts/components/VabColorfullIcon/index": [
    "29963",
    9,
    []
  ],
  "./assets/evidence/thumb/28.jpg": [
    "31753",
    1,
    [
      690
    ]
  ],
  "./assets/evidence/thumb/17.jpg": [
    "71203",
    1,
    [
      8608
    ]
  ],
  "./utils/printInfo": [
    "44226",
    9,
    []
  ],
  "./api/notice": [
    "98154",
    9,
    [
      6551
    ]
  ],
  "./layouts/EmptyLayout.vue": [
    "69255",
    9,
    []
  ],
  "./assets/evidence/36.png": [
    "72335",
    1,
    [
      9204
    ]
  ],
  "./layouts/components/VabBreadcrumb/": [
    "30741",
    9,
    []
  ],
  "./layouts/components/VabAd/index": [
    "58834",
    9,
    []
  ],
  "./App": [
    "32903",
    9,
    []
  ],
  "./assets/evidence/26.jpg": [
    "9324",
    1,
    [
      5277
    ]
  ],
  "./store": [
    "15017",
    9,
    []
  ],
  "./api/ad": [
    "14287",
    9,
    []
  ],
  "./layouts/components/VabAvatar/index": [
    "47779",
    9,
    []
  ],
  "./layouts/components/VabGithubCorner/index": [
    "13682",
    9,
    []
  ],
  "./views/vab/webSocket": [
    "98088",
    9,
    [
      9921
    ]
  ],
  "./config/": [
    "10786",
    7,
    []
  ],
  "./layouts/export.js": [
    "75713",
    9,
    []
  ],
  "./layouts/components/VabGithubCorner/index.vue": [
    "13682",
    9,
    []
  ],
  "./layouts/components/VabTabs/index.vue": [
    "54608",
    9,
    []
  ],
  "./views/test/": [
    "77406",
    9,
    [
      9587
    ]
  ],
  "./views/vab/form/index": [
    "64582",
    9,
    [
      9291
    ]
  ],
  "./views/vab/permissions/index.vue": [
    "81566",
    9,
    [
      6275
    ]
  ],
  "./components/VabCharge": [
    "94868",
    9,
    [
      6949
    ]
  ],
  "./components/VabPageHeader/": [
    "28353",
    9,
    [
      4234
    ]
  ],
  "./views/vab/webSocket/index": [
    "98088",
    9,
    [
      9921
    ]
  ],
  "./layouts/components/VabGithubCorner/": [
    "13682",
    9,
    []
  ],
  "./views/vab/qrCode/index": [
    "33168",
    9,
    [
      5582,
      6137
    ]
  ],
  "./assets/evidence/thumb/39.jpg": [
    "94847",
    1,
    [
      2820
    ]
  ],
  "./views/stock/index": [
    "90616",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7537
    ]
  ],
  "./views/personnelManagement/menuManagement/index.vue": [
    "41220",
    9,
    [
      4501
    ]
  ],
  "./views/vab/tree": [
    "84786",
    9,
    [
      8175
    ]
  ],
  "./assets/evidence/17.jpg": [
    "49172",
    1,
    [
      5077
    ]
  ],
  "./components/VabCharge/": [
    "94868",
    9,
    [
      6949
    ]
  ],
  "./config/setting.config.js": [
    "71988",
    7,
    []
  ],
  "./views/vab/webSocket/": [
    "98088",
    9,
    [
      9921
    ]
  ],
  "./views/vab/loading": [
    "48025",
    9,
    [
      5394
    ]
  ],
  "./layouts/components/VabNav/index": [
    "2966",
    9,
    []
  ],
  "./layouts/components/VabQueryForm/VabQueryFormTopPanel": [
    "38115",
    9,
    []
  ],
  "./layouts/components/VabSide/components/VabSubmenu": [
    "27821",
    9,
    []
  ],
  "./layouts/components/VabTop/": [
    "21317",
    9,
    []
  ],
  "./views/login/": [
    "40044",
    9,
    [
      4413
    ]
  ],
  "./assets/evidence/23.jpg": [
    "48677",
    1,
    [
      7193
    ]
  ],
  "./App.vue": [
    "32903",
    9,
    []
  ],
  "./views/personnelManagement/menuManagement": [
    "41220",
    9,
    [
      4501
    ]
  ],
  "./views/donate": [
    "7495",
    9,
    [
      8252
    ]
  ],
  "./api/tree.js": [
    "23662",
    9,
    [
      8387
    ]
  ],
  "./api/remixIcon.js": [
    "26832",
    9,
    [
      8905
    ]
  ],
  "./assets/evidence/thumb/22.jpg": [
    "78291",
    1,
    [
      816
    ]
  ],
  "./views/vab/upload": [
    "53517",
    9,
    [
      5742
    ]
  ],
  "./components/VabCharge/index": [
    "94868",
    9,
    [
      6949
    ]
  ],
  "./layouts/components/VabAvatar/index.vue": [
    "47779",
    9,
    []
  ],
  "./layouts/components/VabQueryForm/VabQueryFormRightPanel": [
    "31232",
    9,
    []
  ],
  "./utils/printInfo.js": [
    "44226",
    9,
    []
  ],
  "./views/vab/element": [
    "91423",
    9,
    [
      1172
    ]
  ],
  "./views/vab/icon/index": [
    "54140",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      3389
    ]
  ],
  "./assets/evidence/40.png": [
    "62280",
    1,
    [
      7617
    ]
  ],
  "./views/personnelManagement/menuManagement/index": [
    "41220",
    9,
    [
      4501
    ]
  ],
  "./assets/login_images/background.jpg": [
    "52789",
    1,
    [
      7734
    ]
  ],
  "./styles/spinner/gauge.css": [
    "98634",
    9,
    [
      4014
    ]
  ],
  "./layouts/components/VabAd/index.vue": [
    "58834",
    9,
    []
  ],
  "./assets/evidence/39.png": [
    "97528",
    1,
    [
      2737
    ]
  ],
  "./assets/evidence/thumb/26.jpg": [
    "20975",
    1,
    [
      6612
    ]
  ],
  "./utils/permission": [
    "48194",
    9,
    [
      5599
    ]
  ],
  "./api/colorfulIcon": [
    "56501",
    9,
    [
      4358
    ]
  ],
  "./layouts/components/VabTheme": [
    "72583",
    9,
    []
  ],
  "./api/goodsList.js": [
    "12022",
    9,
    [
      2427
    ]
  ],
  "./views/personnelManagement/userManagement/components/UserManagementEdit.vue": [
    "3625",
    9,
    [
      1730
    ]
  ],
  "./layouts/components/VabQueryForm/VabQueryFormBottomPanel.vue": [
    "4062",
    9,
    []
  ],
  "./styles/themes/default.scss": [
    "30021",
    9,
    []
  ],
  "./store/": [
    "15017",
    9,
    []
  ],
  "./layouts/components/VabSide": [
    "3517",
    9,
    []
  ],
  "./assets/vuejs-fill.svg": [
    "55762",
    1,
    [
      2591
    ]
  ],
  "./config": [
    "10786",
    7,
    []
  ],
  "./views/vab/errorLog": [
    "51564",
    9,
    [
      5773
    ]
  ],
  "./assets/evidence/27.png": [
    "26161",
    1,
    [
      3802
    ]
  ],
  "./views/register/index.vue": [
    "96407",
    9,
    [
      4460
    ]
  ],
  "./layouts/components/VabAvatar": [
    "47779",
    9,
    []
  ],
  "./components/VabUpload": [
    "51197",
    9,
    [
      8734
    ]
  ],
  "./layouts/components/VabAppMain/index": [
    "27975",
    9,
    []
  ],
  "./layouts/components/VabSide/index": [
    "3517",
    9,
    []
  ],
  "./views/mall/goodsList": [
    "49685",
    9,
    [
      9574
    ]
  ],
  "./views/register/index": [
    "96407",
    9,
    [
      4460
    ]
  ],
  "./api/ad.js": [
    "14287",
    9,
    []
  ],
  "./views/register/": [
    "96407",
    9,
    [
      4460
    ]
  ],
  "./api/icon": [
    "84367",
    9,
    [
      9140
    ]
  ],
  "./assets/evidence/thumb/41.jpg": [
    "28894",
    1,
    [
      2963
    ]
  ],
  "./components/VabProfile/index.vue": [
    "66289",
    9,
    [
      6858
    ]
  ],
  "./views/personnelManagement/roleManagement/index": [
    "15539",
    9,
    [
      96
    ]
  ],
  "./plugins": [
    "16144",
    9,
    []
  ],
  "./assets/evidence/thumb/29.jpg": [
    "70028",
    1,
    [
      3549
    ]
  ],
  "./views/vab/tab/index": [
    "87086",
    9,
    [
      9059
    ]
  ],
  "./utils/validate.js": [
    "69359",
    9,
    []
  ],
  "./views/vab/loading/": [
    "48025",
    9,
    [
      5394
    ]
  ],
  "./layouts/components/VabAd/": [
    "58834",
    9,
    []
  ],
  "./components/SelectTree/index": [
    "744",
    9,
    [
      7841
    ]
  ],
  "./views/mall/goodsList/index.vue": [
    "49685",
    9,
    [
      9574
    ]
  ],
  "./layouts/components/VabTop/index.vue": [
    "21317",
    9,
    []
  ],
  "./components/SelectTree": [
    "744",
    9,
    [
      7841
    ]
  ],
  "./views/vab/nested/menu1/menu1-1/": [
    "89905",
    9,
    [
      8330
    ]
  ],
  "./assets/evidence/thumb/37.jpg": [
    "41177",
    1,
    [
      7570
    ]
  ],
  "./layouts/components/VabSide/components/VabMenuItem.vue": [
    "21231",
    9,
    []
  ],
  "./utils/encrypt.js": [
    "12156",
    9,
    []
  ],
  "./layouts": [
    "9482",
    9,
    []
  ],
  "./views/personnelManagement/userManagement/": [
    "75557",
    9,
    [
      5542
    ]
  ],
  "./plugins/echarts": [
    "48162",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      4127
    ]
  ],
  "./views/personnelManagement/userManagement/index": [
    "75557",
    9,
    [
      5542
    ]
  ],
  "./views/vab/chart/index": [
    "52317",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      9374
    ]
  ],
  "./views/vab/qrCode": [
    "33168",
    9,
    [
      5582,
      6137
    ]
  ],
  "./views/vab/table/components/TableEdit.vue": [
    "96161",
    9,
    [
      3834
    ]
  ],
  "./views/mall/pay/components/Step3": [
    "71238",
    9,
    [
      4283
    ]
  ],
  "./views/personnelManagement/roleManagement/components/RoleManagementEdit": [
    "96812",
    9,
    [
      8253
    ]
  ],
  "./api/table.js": [
    "51052",
    9,
    [
      3613
    ]
  ],
  "./views/mall/pay/index": [
    "25513",
    9,
    [
      498
    ]
  ],
  "./layouts/components/VabQueryForm/": [
    "79903",
    9,
    []
  ],
  "./api/markdown": [
    "27531",
    9,
    [
      8600
    ]
  ],
  "./views/vab/nested/menu1/": [
    "34203",
    9,
    [
      2424
    ]
  ],
  "./layouts/components/VabQueryForm": [
    "79903",
    9,
    []
  ],
  "./config/index.js": [
    "10786",
    7,
    []
  ],
  "./layouts/EmptyLayout": [
    "69255",
    9,
    []
  ],
  "./layouts/components/VabTheme/": [
    "72583",
    9,
    []
  ],
  "./utils/pageTitle.js": [
    "46994",
    9,
    []
  ],
  "./api/icon.js": [
    "84367",
    9,
    [
      9140
    ]
  ],
  "./views/index/index": [
    "57669",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7590
    ]
  ],
  "./assets/evidence/2.jpg": [
    "91648",
    1,
    [
      1145
    ]
  ],
  "./assets/evidence/thumb/38.jpg": [
    "3138",
    1,
    [
      6287
    ]
  ],
  "./assets/zfb_kf.jpg": [
    "93246",
    1,
    [
      1027
    ]
  ],
  "./views/index/": [
    "57669",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7590
    ]
  ],
  "./views/personnelManagement/userManagement": [
    "75557",
    9,
    [
      5542
    ]
  ],
  "./views/index/components/VersionInformation": [
    "47439",
    9,
    [
      9108
    ]
  ],
  "./assets/evidence/33.jpg": [
    "86086",
    1,
    [
      555
    ]
  ],
  "./api/roleManagement.js": [
    "98757",
    9,
    [
      8726
    ]
  ],
  "./layouts/components/VabSide/components/VabSideItem.vue": [
    "74739",
    9,
    []
  ],
  "./layouts/components/VabQueryForm/VabQueryFormRightPanel.vue": [
    "31232",
    9,
    []
  ],
  "./utils/index": [
    "47917",
    9,
    [
      4318
    ]
  ],
  "./views/vab/element/": [
    "91423",
    9,
    [
      1172
    ]
  ],
  "./views/personalCenter/": [
    "95343",
    9,
    [
      2628
    ]
  ],
  "./utils/request": [
    "34648",
    9,
    []
  ],
  "./views/mall/pay/components/Step2": [
    "16564",
    9,
    [
      2933
    ]
  ],
  "./views/donate/index": [
    "7495",
    9,
    [
      8252
    ]
  ],
  "./views/index/index.vue": [
    "57669",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      7590
    ]
  ],
  "./views/test/index": [
    "77406",
    9,
    [
      9587
    ]
  ],
  "./views/vab/icon/index.vue": [
    "54140",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      3389
    ]
  ],
  "./layouts/components/VabTheme/index.vue": [
    "72583",
    9,
    []
  ],
  "./assets/evidence/29.jpg": [
    "70159",
    1,
    [
      1364
    ]
  ],
  "./styles/transition.scss": [
    "83362",
    9,
    [
      4014
    ]
  ],
  "./utils/encrypt": [
    "12156",
    9,
    []
  ],
  "./api/roleManagement": [
    "98757",
    9,
    [
      8726
    ]
  ],
  "./views/index/components/VersionInformation.vue": [
    "47439",
    9,
    [
      9108
    ]
  ],
  "./plugins/element": [
    "85588",
    9,
    []
  ],
  "./utils/handleRoutes": [
    "25965",
    9,
    []
  ],
  "./layouts/components/VabQueryForm/VabQueryFormTopPanel.vue": [
    "38115",
    9,
    []
  ],
  "./plugins/support": [
    "36151",
    9,
    []
  ],
  "./api/publicKey.js": [
    "14204",
    9,
    []
  ],
  "./assets/comparison/left.jpg": [
    "50691",
    1,
    [
      976
    ]
  ],
  "./views/401.vue": [
    "93272",
    9,
    [
      9281
    ]
  ],
  "./components/VabSnow/": [
    "46063",
    9,
    [
      5332
    ]
  ],
  "./plugins/vabIcon.js": [
    "18512",
    9,
    []
  ],
  "./assets/evidence/thumb/30.jpg": [
    "70282",
    1,
    [
      743
    ]
  ],
  "./api/colorfulIcon.js": [
    "56501",
    9,
    [
      4358
    ]
  ],
  "./assets/evidence/7.jpg": [
    "29185",
    1,
    [
      5066
    ]
  ],
  "./styles/spinner/plus.css": [
    "90279",
    9,
    [
      4014
    ]
  ],
  "./assets/ewm.png": [
    "63671",
    1,
    [
      6364
    ]
  ],
  "./utils/": [
    "47917",
    9,
    [
      4318
    ]
  ],
  "./store/modules/errorLog": [
    "19411",
    9,
    []
  ],
  "./views/vab/icon/": [
    "54140",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      3389
    ]
  ],
  "./assets/evidence/thumb/33.jpg": [
    "96533",
    1,
    [
      1622
    ]
  ],
  "./views/personnelManagement/menuManagement/": [
    "41220",
    9,
    [
      4501
    ]
  ],
  "./assets/evidence/thumb/6.jpg": [
    "60145",
    1,
    [
      5402
    ]
  ],
  "./assets/evidence/thumb/21.jpg": [
    "43012",
    1,
    [
      9909
    ]
  ],
  "./components/VabProfile/index": [
    "66289",
    9,
    [
      6858
    ]
  ],
  "./store/modules/tabsBar": [
    "56578",
    9,
    []
  ],
  "./api/userManagement.js": [
    "36386",
    9,
    [
      671
    ]
  ],
  "./views/mall/pay": [
    "25513",
    9,
    [
      498
    ]
  ],
  "./views/rights/piracyEvidence/index": [
    "94465",
    9,
    [
      6810
    ]
  ],
  "./views/test/index.vue": [
    "77406",
    9,
    [
      9587
    ]
  ],
  "./assets/evidence/1.jpg": [
    "81967",
    1,
    [
      308
    ]
  ],
  "./layouts/components/VabQueryForm/VabQueryFormLeftPanel.vue": [
    "30587",
    9,
    []
  ],
  "./plugins/element.js": [
    "85588",
    9,
    []
  ],
  "./utils/index.js": [
    "47917",
    9,
    [
      4318
    ]
  ],
  "./layouts/": [
    "9482",
    9,
    []
  ],
  "./layouts/components/VabTabs/index": [
    "54608",
    9,
    []
  ],
  "./views/vab/nested/menu1/menu1-1/menu1-1-1": [
    "69514",
    9,
    [
      8359
    ]
  ],
  "./views/login": [
    "40044",
    9,
    [
      4413
    ]
  ],
  "./layouts/components/VabAppMain/index.vue": [
    "27975",
    9,
    []
  ],
  "./assets/evidence/31.jpg": [
    "99508",
    1,
    [
      3861
    ]
  ],
  "./api/stock.js": [
    "27742",
    9,
    [
      6371
    ]
  ],
  "./api/userManagement": [
    "36386",
    9,
    [
      671
    ]
  ],
  "./assets/evidence/37.jpg": [
    "59234",
    1,
    [
      7071
    ]
  ],
  "./assets/evidence/8.jpg": [
    "98810",
    1,
    [
      7559
    ]
  ],
  "./views/vab/nested/menu1/menu1-1/index.vue": [
    "89905",
    9,
    [
      8330
    ]
  ],
  "./views/vab/nested/menu1/index": [
    "34203",
    9,
    [
      2424
    ]
  ],
  "./views/mall/goodsList/index": [
    "49685",
    9,
    [
      9574
    ]
  ],
  "./views/vab/lodash/index.vue": [
    "44199",
    9,
    [
      684
    ]
  ],
  "./views/mall/goodsList/": [
    "49685",
    9,
    [
      9574
    ]
  ],
  "./views/vab/icon/colorfulIcon": [
    "50992",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      3081
    ]
  ],
  "./views/vab/nested/menu1/menu1-1/menu1-1-1/": [
    "69514",
    9,
    [
      8359
    ]
  ],
  "./views/vab/nested/menu1/menu1-1/menu1-1-1/index.vue": [
    "69514",
    9,
    [
      8359
    ]
  ],
  "./assets/evidence/13.jpg": [
    "2000",
    1,
    [
      6009
    ]
  ],
  "./views/vab/permissions/": [
    "81566",
    9,
    [
      6275
    ]
  ],
  "./assets/evidence/thumb/15.jpg": [
    "90449",
    1,
    [
      3514
    ]
  ],
  "./views/mall/pay/": [
    "25513",
    9,
    [
      498
    ]
  ],
  "./config/theme.config": [
    "81559",
    7,
    []
  ],
  "./views/register": [
    "96407",
    9,
    [
      4460
    ]
  ],
  "./layouts/components/VabColorfullIcon": [
    "29963",
    9,
    []
  ],
  "./layouts/components/VabBreadcrumb/index.vue": [
    "30741",
    9,
    []
  ],
  "./views/personnelManagement/roleManagement/": [
    "15539",
    9,
    [
      96
    ]
  ],
  "./styles/loading.scss": [
    "60995",
    9,
    [
      4014
    ]
  ],
  "./assets/evidence/thumb/31.jpg": [
    "26119",
    1,
    [
      4188
    ]
  ],
  "./views/vab/editor": [
    "20103",
    9,
    [
      4710,
      8188
    ]
  ],
  "./views/personnelManagement/menuManagement/components/MenuManagementEdit.vue": [
    "91711",
    9,
    [
      9364
    ]
  ],
  "./views/vab/icon/colorfulIcon.vue": [
    "50992",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      3081
    ]
  ],
  "./views/vab/icon": [
    "54140",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      3389
    ]
  ],
  "./utils": [
    "47917",
    9,
    [
      4318
    ]
  ],
  "./api/table": [
    "51052",
    9,
    [
      3613
    ]
  ],
  "./assets/evidence/thumb/27.jpg": [
    "53042",
    1,
    [
      3007
    ]
  ],
  "./components/VabSnow/index": [
    "46063",
    9,
    [
      5332
    ]
  ],
  "./views/401": [
    "93272",
    9,
    [
      9281
    ]
  ],
  "./assets/evidence/thumb/19.jpg": [
    "68885",
    1,
    [
      3126
    ]
  ],
  "./store/modules/settings.js": [
    "16590",
    9,
    []
  ],
  "./assets/evidence/6.jpg": [
    "55588",
    1,
    [
      3541
    ]
  ],
  "./assets/evidence/12.jpg": [
    "86573",
    1,
    [
      1566
    ]
  ],
  "./views/404": [
    "64346",
    9,
    [
      151
    ]
  ],
  "./views/vab/backToTop/index": [
    "43059",
    9,
    [
      5488
    ]
  ],
  "./views/vab/form/index.vue": [
    "64582",
    9,
    [
      9291
    ]
  ],
  "./views/vab/upload/": [
    "53517",
    9,
    [
      5742
    ]
  ],
  "./layouts/components/VabFullScreen/index.vue": [
    "70926",
    9,
    []
  ],
  "./assets/evidence/32.png": [
    "17131",
    1,
    [
      5928
    ]
  ],
  "./layouts/index": [
    "9482",
    9,
    []
  ],
  "./views/vab/nested/menu1/menu1-1/menu1-1-1/index": [
    "69514",
    9,
    [
      8359
    ]
  ],
  "./components/VabUpload/index.vue": [
    "51197",
    9,
    [
      8734
    ]
  ],
  "./config/permission.js": [
    "57611",
    9,
    []
  ],
  "./components/VabUpload/index": [
    "51197",
    9,
    [
      8734
    ]
  ],
  "./assets/evidence/thumb/34.jpg": [
    "34062",
    1,
    [
      8035
    ]
  ],
  "./config/settings": [
    "60305",
    7,
    [
      8442
    ]
  ],
  "./assets/evidence/thumb/18.jpg": [
    "7704",
    1,
    [
      4625
    ]
  ],
  "./api/github.js": [
    "76989",
    9,
    [
      5822
    ]
  ],
  "./assets/evidence/9.jpg": [
    "50743",
    1,
    [
      2956
    ]
  ],
  "./views/vab/qrCode/index.vue": [
    "33168",
    9,
    [
      5582,
      6137
    ]
  ],
  "./api/stock": [
    "27742",
    9,
    [
      6371
    ]
  ],
  "./components/VabPageHeader": [
    "28353",
    9,
    [
      4234
    ]
  ],
  "./views/vab/element/index": [
    "91423",
    9,
    [
      1172
    ]
  ],
  "./router": [
    "22797",
    9,
    []
  ],
  "./assets/evidence/thumb/25.jpg": [
    "7360",
    1,
    [
      2041
    ]
  ],
  "./views/404.vue": [
    "64346",
    9,
    [
      151
    ]
  ],
  "./views/vab/nested/menu1/index.vue": [
    "34203",
    9,
    [
      2424
    ]
  ],
  "./assets/qr_logo/lqr_logo.png": [
    "1621",
    1,
    [
      294
    ]
  ],
  "./views/donate/": [
    "7495",
    9,
    [
      8252
    ]
  ],
  "./views/vab/nested/menu1/menu1-1": [
    "89905",
    9,
    [
      8330
    ]
  ],
  "./layouts/components/VabErrorLog/index.vue": [
    "24860",
    9,
    []
  ],
  "./store/index.js": [
    "15017",
    9,
    []
  ],
  "./views/vab/table": [
    "78763",
    9,
    [
      8184
    ]
  ],
  "./views/vab/more/index": [
    "85087",
    9,
    [
      5252
    ]
  ],
  "./components/VabProfile/": [
    "66289",
    9,
    [
      6858
    ]
  ],
  "./views/login/index": [
    "40044",
    9,
    [
      4413
    ]
  ],
  "./api/router": [
    "8715",
    9,
    []
  ],
  "./api/goodsList": [
    "12022",
    9,
    [
      2427
    ]
  ],
  "./assets/mynb.jpg": [
    "22038",
    1,
    [
      5995
    ]
  ],
  "./plugins/": [
    "16144",
    9,
    []
  ],
  "./styles/vab.scss": [
    "70590",
    9,
    []
  ],
  "./router/index.js": [
    "22797",
    9,
    []
  ],
  "./views/mall/pay/components/Step3.vue": [
    "71238",
    9,
    [
      4283
    ]
  ],
  "./views/vab/lodash": [
    "44199",
    9,
    [
      684
    ]
  ],
  "./assets/evidence/5.jpg": [
    "81811",
    1,
    [
      3072
    ]
  ],
  "./router/index": [
    "22797",
    9,
    []
  ],
  "./views/rights/piracyEvidence/index.vue": [
    "94465",
    9,
    [
      6810
    ]
  ],
  "./api/tree": [
    "23662",
    9,
    [
      8387
    ]
  ],
  "./layouts/components/VabNav": [
    "2966",
    9,
    []
  ],
  "./layouts/components/VabColorfullIcon/index.vue": [
    "29963",
    9,
    []
  ],
  "./views/mall/pay/components/Step1": [
    "64271",
    9,
    [
      5668
    ]
  ],
  "./views/vab/table/index": [
    "78763",
    9,
    [
      8184
    ]
  ],
  "./views/vab/permissions/index": [
    "81566",
    9,
    [
      6275
    ]
  ],
  "./layouts/components/VabTheme/index": [
    "72583",
    9,
    []
  ],
  "./assets/evidence/19.jpg": [
    "842",
    1,
    [
      3287
    ]
  ],
  "./assets/evidence/thumb/10.jpg": [
    "29552",
    1,
    [
      8873
    ]
  ],
  "./plugins/echarts.js": [
    "48162",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      4127
    ]
  ],
  "./store/modules/settings": [
    "16590",
    9,
    []
  ],
  "./views/vab/loading/index.vue": [
    "48025",
    9,
    [
      5394
    ]
  ],
  "./assets/evidence/thumb/32.jpg": [
    "88664",
    1,
    [
      7809
    ]
  ],
  "./utils/pageTitle": [
    "46994",
    9,
    []
  ],
  "./api/remixIcon": [
    "26832",
    9,
    [
      8905
    ]
  ],
  "./config/net.config": [
    "15409",
    7,
    []
  ],
  "./layouts/components/VabFullScreen/index": [
    "70926",
    9,
    []
  ],
  "./views/vab/backToTop/index.vue": [
    "43059",
    9,
    [
      5488
    ]
  ],
  "./utils/clipboard.js": [
    "2383",
    9,
    [
      3322,
      2865,
      1728,
      4375,
      3238,
      6589,
      4684,
      2643,
      8226,
      6185,
      9505,
      9898,
      9367,
      2468
    ]
  ],
  "./views/vab/editor/": [
    "20103",
    9,
    [
      4710,
      8188
    ]
  ],
  "./plugins/vabIcon": [
    "18512",
    9,
    []
  ],
  "./config/permission": [
    "57611",
    9,
    []
  ],
  "./assets/evidence/14.png": [
    "66795",
    1,
    [
      1912
    ]
  ],
  "./api/menuManagement.js": [
    "90794",
    9,
    [
      2855
    ]
  ],
  "./views/personalCenter": [
    "95343",
    9,
    [
      2628
    ]
  ],
  "./views/vab/qrCode/": [
    "33168",
    9,
    [
      5582,
      6137
    ]
  ],
  "./assets/evidence/thumb/12.jpg": [
    "1218",
    1,
    [
      7567
    ]
  ],
  "./api/menuManagement": [
    "90794",
    9,
    [
      2855
    ]
  ],
  "./api/user": [
    "55413",
    9,
    []
  ],
  "./assets/evidence/28.jpg": [
    "10130",
    1,
    [
      3567
    ]
  ],
  "./components/VabPageHeader/index.vue": [
    "28353",
    9,
    [
      4234
    ]
  ],
  "./layouts/components/VabSide/components/VabSideItem": [
    "74739",
    9,
    []
  ],
  "./layouts/components/VabTabs": [
    "54608",
    9,
    []
  ],
  "./store/modules/routes": [
    "59461",
    9,
    []
  ],
  "./router/": [
    "22797",
    9,
    []
  ],
  "./assets/evidence/thumb/9.jpg": [
    "89034",
    1,
    [
      6663
    ]
  ],
  "./views/vab/editor/index": [
    "20103",
    9,
    [
      4710,
      8188
    ]
  ],
  "./views/vab/errorLog/components/ErrorTest": [
    "73619",
    9,
    [
      5968
    ]
  ],
  "./layouts/components/VabNav/": [
    "2966",
    9,
    []
  ]
};
function __rspack_async_context(req) {
  if(!__webpack_require__.o(map, req)) {
    return Promise.resolve().then(function() {
var e = new Error("Cannot find module '" + req + "'");
e.code = 'MODULE_NOT_FOUND';
throw e;
});
  }

  var ids = map[req], id = ids[0];
  return Promise.all(ids[2].map(function(chunkId) { return __webpack_require__.e(chunkId); })).then(function() { return __webpack_require__.t(id, ids[1] | 16); });
}

__rspack_async_context.keys = function() { return Object.keys(map); };
__rspack_async_context.id = 15192;
module.exports = __rspack_async_context;


}),
59376: (function (module) {
"use strict";
module.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAMCAIAAADZF8uwAAAAGUlEQVQYV2M4gwH+YwCGIasIUwhT25BVBADtzYNYrHvv4gAAAABJRU5ErkJggg==";

}),
36001: (function () {
"use strict";
/* (ignored) */

}),

});
// The module cache
var __webpack_module_cache__ = {};

// The require function
function __webpack_require__(moduleId) {

// Check if module is in cache
var cachedModule = __webpack_module_cache__[moduleId];
if (cachedModule !== undefined) {
return cachedModule.exports;
}
// Create a new module (and put it into the cache)
var module = (__webpack_module_cache__[moduleId] = {
id: moduleId,
exports: {}
});
// Execute the module function
__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);

// Return the exports of the module
return module.exports;

}

// expose the modules object (__webpack_modules__)
__webpack_require__.m = __webpack_modules__;

// webpack/runtime/compat_get_default_export
!function() {
// getDefaultExport function for compatibility with non-ESM modules
__webpack_require__.n = function(module) {
	var getter = module && module.__esModule ?
		function() { return module['default']; } :
		function() { return module; };
	__webpack_require__.d(getter, { a: getter });
	return getter;
};

}();
// webpack/runtime/create_fake_namespace_object
!function() {
var getProto = Object.getPrototypeOf;
var leafPrototypes;
// create a fake namespace object
// mode & 1: value is a module id, require it
// mode & 2: merge all properties of value into the ns
// mode & 4: return value when already ns object
// mode & 16: return value when it's Promise-like
// mode & 8|1: behave like require
__webpack_require__.t = function(value, mode) {
	if(mode & 1) value = this(value);
	if(mode & 8) return value;
	if(typeof value === 'object' && value) {
		if((mode & 4) && value.__esModule) return value;
		if((mode & 16) && typeof value.then === 'function') return value;
	}
	var ns = Object.create(null);
  __webpack_require__.r(ns);
	var def = {};
	leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
	for(var current = mode & 2 && value; (typeof current == 'object' || typeof current == 'function') && !~leafPrototypes.indexOf(current); current = getProto(current)) {
		Object.getOwnPropertyNames(current).forEach(function(key) { def[key] = function() { return value[key]; } });
	}
	def['default'] = function() { return value; };
	__webpack_require__.d(ns, def);
	return ns;
};
}();
// webpack/runtime/define_property_getters
!function() {
__webpack_require__.d = function(exports, getters, values) {
	var define = function(defs, kind) {
		for(var key in defs) {
			if(__webpack_require__.o(defs, key) && !__webpack_require__.o(exports, key)) {
				var descriptor = { enumerable: true };
				descriptor[kind] = defs[key];
				Object.defineProperty(exports, key, descriptor);
			}
		}
	};
	define(getters, "get");
	define(values, "value");
};
}();
// webpack/runtime/ensure_chunk
!function() {
__webpack_require__.f = {};
// This file contains only the entry chunk.
// The chunk loading function for additional chunks
__webpack_require__.e = function(chunkId) {
	return Promise.all(
		Object.keys(__webpack_require__.f).reduce(function(promises, key) {
			__webpack_require__.f[key](chunkId, promises);
			return promises;
		}, [])
	);
};
}();
// webpack/runtime/get javascript chunk filename
!function() {
// This function allow to reference chunks
__webpack_require__.u = function(chunkId) { return "js/" + ({1728: "vab-chunk-2",2643: "vab-chunk-7",2865: "vab-chunk-1",3238: "vab-chunk-4",3322: "vab-chunk-0",4375: "vab-chunk-3",4684: "vab-chunk-6",6185: "vab-chunk-9",6589: "vab-chunk-5",8226: "vab-chunk-8",9367: "vab-chunk-12",9505: "vab-chunk-10",9898: "vab-chunk-11",}[chunkId] || chunkId) + "." + {1027: "8381f1b1",1145: "1d952bf8",1172: "f2ef898a",1306: "53935be5",1364: "fe1e35a7",151: "08033e03",1566: "da7d6a82",1622: "9af66a24",1728: "8ad46d25",1730: "680890ad",1752: "339a6ab8",1807: "9279888d",1864: "da3670d1",1912: "963d163f",2041: "26bd4947",2313: "e2b4571b",2362: "7089de9c",2424: "a17d3a91",2427: "a4728359",2468: "10b84f64",2591: "dc1c5b7f",2628: "25f42019",2643: "e6b882fe",266: "3ac6508d",2737: "b44f0b16",2817: "777cec89",2820: "66c3792c",2855: "9f24064a",2865: "317d5560",2933: "08978c71",294: "e9aad703",2956: "1e516918",2963: "f040017a",3007: "ecfe89c7",3072: "f279960c",308: "0e5cffee",3081: "a8595ccd",3126: "8dbe8d2e",3238: "bc7fe119",3287: "3ee6b9ce",3322: "e903bd3c",3389: "73c3d965",3514: "63c58cd9",3541: "15fb8bcf",3549: "d27f1a7b",3567: "4a95567c",3613: "bfa0c3ef",3802: "571d1cae",3834: "1e346377",3861: "5ae45285",4127: "8c1884db",4188: "18183f3a",4234: "034c0b86",4283: "14a3d666",4298: "3b0e345c",4318: "063c5da2",4358: "4ce903fb",4375: "80c3acbf",4413: "bc71c635",4460: "2d802a59",448: "77c87162",4501: "264ec7f9",4625: "2f2dd5d4",4684: "d4ee0ce4",4710: "1b914c3b",477: "e1dc1437",4848: "576f2979",4899: "90d8828d",4949: "19a26579",498: "97425609",5066: "ba625f17",5077: "29ccf46b",5188: "894edc14",5210: "786b8b01",5252: "5882e99f",5277: "a8fa833c",5332: "2ea691f8",5394: "bcd5eec0",5402: "64445546",5488: "b63822da",55: "727f2a5c",5542: "f00ab11c",555: "92077d4c",5582: "a4e61bb1",5599: "bdbdc851",5668: "cba1368b",5742: "39324d55",5755: "8608c30c",5773: "6f010fff",5822: "d32d4634",5928: "998626be",5968: "508d1623",5970: "84ebf7d5",5995: "12c7280b",6009: "58265364",6046: "e0df0401",6137: "ba64822a",6185: "a3609d91",6275: "1f5b6cf3",6287: "64c8e71f",6364: "3ab4831e",6371: "d337342e",6427: "f585e19b",6540: "492ddb07",6551: "683120e5",6587: "ca2f281c",6589: "4be0bc8c",6612: "c5e09f56",6663: "9472796e",6702: "da099963",671: "66f6cc77",6810: "bb4bb8ba",684: "2dbd7698",6858: "1a053b93",690: "b15c0b68",6949: "73371964",7071: "a86ee1ad",7193: "2eafac2f",7371: "3b909289",743: "97d6ba2a",750: "8abd9dc3",7537: "e2c339f8",7559: "58f4a598",7567: "e4809ff4",7570: "78ec096e",7590: "e002dcab",7617: "30c47e3f",7734: "147dbb66",7809: "47412cf5",7841: "ac494855",7991: "86904589",8035: "77fd2671",8052: "628570fe",816: "35f932c1",8175: "52b4294b",8184: "c70a391d",8188: "8dbaf736",8226: "660430f6",8252: "bf6f8977",8253: "a2195d45",8330: "5d530242",8359: "1e43d0f1",8387: "0abe236f",8442: "4fd0505f",8447: "2788b56c",8600: "ab4ab08b",8608: "2914ad7b",8726: "3e219e02",8734: "964e287b",8873: "b6f6e77d",8905: "764a52c9",9000: "35f8fdbe",9059: "4388a8ec",9108: "c7a94fb2",9140: "8d89add8",9204: "5d4ca814",9208: "edb258c7",9281: "8dad59ce",9291: "52f81000",9364: "3ee9bdd8",9367: "420e07a1",9374: "ec43f103",9505: "86601e91",9574: "15f6ce5f",9587: "8c1b378e",96: "e0cba1af",976: "62f7d82d",9898: "7fa2c233",9909: "10ca4b55",9921: "1c7aec08",9947: "6d469573",}[chunkId] + ".js"; }
}();
// webpack/runtime/global
!function() {
__webpack_require__.g = (function() {
	if (typeof globalThis === 'object') return globalThis;
	try {
		return this || new Function('return this')();
	} catch (e) {
		if (typeof window === 'object') return window;
	}
})();
}();
// webpack/runtime/has_own_property
!function() {
__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
}();
// webpack/runtime/load_script
!function() {
var inProgress = {};

var uniqueName = "vue-admin-better:";
// loadScript function to load a script via script tag
__webpack_require__.l = function (url, done, key, chunkId) {
	if (inProgress[url]) {
		inProgress[url].push(done);
		return;
	}
	var script, needAttach;
	if (key !== undefined) {
		var scripts = document.getElementsByTagName("script");
		for (var i = 0; i < scripts.length; i++) {
			var s = scripts[i];
			if (s.getAttribute("src") == url || s.getAttribute("data-rspack") == uniqueName + key) {
				script = s;
				break;
			}
		}
	}
	if (!script) {
		needAttach = true;
		script = document.createElement('script');

script.timeout = 120;
if (__webpack_require__.nc) {
  script.setAttribute("nonce", __webpack_require__.nc);
}

script.setAttribute("data-rspack", uniqueName + key);



script.src = url;



	}
	inProgress[url] = [done];
	var onScriptComplete = function (prev, event) {
		script.onerror = script.onload = null;
		clearTimeout(timeout);
		var doneFns = inProgress[url];
		delete inProgress[url];
		script.parentNode && script.parentNode.removeChild(script);
		doneFns &&
			doneFns.forEach(function (fn) {
				return fn(event);
			});
		if (prev) return prev(event);
	};
	var timeout = setTimeout(
		onScriptComplete.bind(null, undefined, {
			type: 'timeout',
			target: script
		}),
		120000
	);
	script.onerror = onScriptComplete.bind(null, script.onerror);
	script.onload = onScriptComplete.bind(null, script.onload);
	needAttach && document.head.appendChild(script);
};

}();
// webpack/runtime/make_namespace_object
!function() {
// define __esModule on exports
__webpack_require__.r = function(exports) {
	if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
	}
	Object.defineProperty(exports, '__esModule', { value: true });
};
}();
// webpack/runtime/node_module_decorator
!function() {
__webpack_require__.nmd = function(module) {
  module.paths = [];
  if (!module.children) module.children = [];
  return module;
};
}();
// webpack/runtime/nonce
!function() {
__webpack_require__.nc = undefined;
}();
// webpack/runtime/on_chunk_loaded
!function() {
var deferred = [];
__webpack_require__.O = function(result, chunkIds, fn, priority) {
	if (chunkIds) {
		priority = priority || 0;
		for (var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--)
			deferred[i] = deferred[i - 1];
		deferred[i] = [chunkIds, fn, priority];
		return;
	}
	var notFulfilled = Infinity;
	for (var i = 0; i < deferred.length; i++) {
		var chunkIds = deferred[i][0];
var fn = deferred[i][1];
var priority = deferred[i][2];
		var fulfilled = true;
		for (var j = 0; j < chunkIds.length; j++) {
			if (
				((priority & 1) === 0 || notFulfilled >= priority) &&
				Object.keys(__webpack_require__.O).every(function(key) { return __webpack_require__.O[key](chunkIds[j]); })
			) {
				chunkIds.splice(j--, 1);
			} else {
				fulfilled = false;
				if (priority < notFulfilled) notFulfilled = priority;
			}
		}
		if (fulfilled) {
			deferred.splice(i--, 1);
			var r = fn();
			if (r !== undefined) result = r;
		}
	}
	return result;
};

}();
// webpack/runtime/public_path
!function() {
__webpack_require__.p = "";
}();
// webpack/runtime/jsonp_chunk_loading
!function() {
__webpack_require__.b = document.baseURI || self.location.href;

      // object to store loaded and loading chunks
      // undefined = chunk not loaded, null = chunk preloaded/prefetched
      // [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
      var jsonpInstalledChunks = {9509: 0,};
      
        __webpack_require__.f.j = function (chunkId, promises) {
          // JSONP chunk loading for javascript
var installedChunkData = __webpack_require__.o(jsonpInstalledChunks, chunkId)
	? jsonpInstalledChunks[chunkId]
	: undefined;
if (installedChunkData !== 0) {
	// 0 means "already installed".

	// a Promise means "currently loading".
	if (installedChunkData) {
		promises.push(installedChunkData[2]);
	} else {
		if (true) {
			// setup Promise in chunk cache
			var promise = new Promise(function(resolve, reject) { installedChunkData = jsonpInstalledChunks[chunkId] = [resolve, reject]; });
			promises.push((installedChunkData[2] = promise));

			// create error before stack unwound to get useful stacktrace later
			var error = new Error();
			var loadingEnded = function (event) {
				if (__webpack_require__.o(jsonpInstalledChunks, chunkId)) {
					installedChunkData = jsonpInstalledChunks[chunkId];
					if (installedChunkData !== 0) jsonpInstalledChunks[chunkId] = undefined;
					if (installedChunkData) {
						var errorType =
							event && (event.type === 'load' ? 'missing' : event.type);
						var realSrc = event && event.target && event.target.src;
						error.message =
							'Loading chunk ' +
							chunkId +
							' failed.\n(' +
							errorType +
							': ' +
							realSrc +
							')';
						error.name = 'ChunkLoadError';
						error.type = errorType;
						error.request = realSrc;
						installedChunkData[1](error);
					}
				}
			};
			__webpack_require__.l(__webpack_require__.p + __webpack_require__.u(chunkId), loadingEnded, "chunk-" + chunkId, chunkId);
		} 
	}
}

        }
        __webpack_require__.O.j = function(chunkId) { return jsonpInstalledChunks[chunkId] === 0; };
// install a JSONP callback for chunk loading
var __rspack_jsonp = function(parentChunkLoadingFunction, data) {
	var chunkIds = data[0];
var moreModules = data[1];
var runtime = data[2];
	// add "moreModules" to the modules object,
	// then flag all "chunkIds" as loaded and fire callback
	var moduleId, chunkId, i = 0;
	if (chunkIds.some(function(id) { return jsonpInstalledChunks[id] !== 0; })) {
		for (moduleId in moreModules) {
			if (__webpack_require__.o(moreModules, moduleId)) {
				__webpack_require__.m[moduleId] = moreModules[moduleId];
			}
		}
		if (runtime) var result = runtime(__webpack_require__);
	}
	if (parentChunkLoadingFunction) parentChunkLoadingFunction(data);
	for (; i < chunkIds.length; i++) {
		chunkId = chunkIds[i];
		if (
			__webpack_require__.o(jsonpInstalledChunks, chunkId) &&
			jsonpInstalledChunks[chunkId]
		) {
			jsonpInstalledChunks[chunkId][0]();
		}
		jsonpInstalledChunks[chunkId] = 0;
	}
	
	return __webpack_require__.O(result);
	
};

var jsonpChunkLoadingGlobal = self["rspackChunkvue_admin_better"] = self["rspackChunkvue_admin_better"] || [];
jsonpChunkLoadingGlobal.forEach(__rspack_jsonp.bind(null, 0));
jsonpChunkLoadingGlobal.push = __rspack_jsonp.bind(null, jsonpChunkLoadingGlobal.push.bind(jsonpChunkLoadingGlobal));

}();
// module factories are used so entry inlining is disabled
// startup
// Load entry module and return exports
var __webpack_exports__ = __webpack_require__.O(undefined, ["4014", "4569", "1545", "2529", "8306", "21"], function() { return __webpack_require__(97150) });
__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
})()
;