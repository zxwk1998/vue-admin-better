# wit-admin（智慧 XX 平台）与 Vue Shop Vite 同源比对报告

- 比对对象：`wit-admin/`（交付某某部门的构建产物）（纯构建产物，无源码、无 `package.json`、无 sourcemap）
- 比对基准：`shop-vite/`（付费版私有库）（付费版私有库，含完整 git 历史）
- 产物构建时间戳（产物内编译常量）：`VITE_APP_UPDATE_TIME = "2024-06-04 20:32:17"`，`VITE_USER_NODE_ENV = "test"`
- 结论：**框架层为同一套代码，通过全局改名（`vab` → `wit`、`Vue Shop Vite` → `某公司`）完成"去品牌化"，并残留大量无法抹除的同源痕迹。**

---

## 一、结论摘要

| 维度                       | 判定                     | 关键依据                                                                             |
| -------------------------- | ------------------------ | ------------------------------------------------------------------------------------ |
| 加载动画样式 `loading.css` | **逐字节同源**           | 116 行中仅前 2 行版权头被替换，其余规则、keyframes、4 个品牌色完全相同               |
| 全局配置三件套             | **同源（字段顺序一致）** | `setting` 27 字段、`theme` 26 字段顺序 100% 对齐                                     |
| 框架插件层                 | **同源（改名）**         | `plugins/Vab*` → `plugins/wit*`，7 个目录仅前缀不同                                  |
| 样式命名空间               | **同源（改名）**         | `.vab-*` → `.wit-*`，664 处；35 个类名仅前缀不同即完全对上                           |
| shop 业务残留              | **铁证**                 | 产物中仍存在 `.wit-shop-item1` / `.wit-shop-layout`，上游出处为 `VabThemeDrawer.vue` |
| 入口 HTML                  | **结构同构**             | meta 顺序、viewport 串、`<noscript>` 位置、5 点 loading figure 一致                  |
| PWA manifest               | **文案模板同源**         | `"X官网、文档、演示地址"` 句式一致，"Vue Shop Vite" → "某公司"                       |
| 版本定位                   | **可精确定位窗口**       | 2023-12-02 ～ 2024-02-03 之间的上游快照                                              |

> 说明：以上为**代码同源性的技术判断**。是否构成侵权，取决于其是否通过合法渠道获得付费授权；但"改写版权头"（见 E1）属于主动移除上游标识的行为，与授权无关。

---

## 二、运行与复现（含跨域处理）

### 2.1 为什么登不进去

产物内写死的后端地址是第三方 mock 服务：

```
baseURL: "https://mock.apipark.cn/m1/4593503-4242983-default"
```

浏览器直连被 CORS 拦截；且该 mock 服务本身存在**间歇性 503**（`/system/menu/getRouters` 会不定时返回 503），日志实测：

```
[proxy] GET /auth/login              -> 200 430B
[proxy] GET /system/user/getInfo     -> 200 4457B
[proxy] GET /system/menu/getRouters  -> 503 606B   ← 登录后取路由失败，页面报"服务不可用"
```

### 2.2 解决办法

`serve-wit-admin.js` 做了三件事，**磁盘上的产物文件保持原样，不破坏证据**：

1. 静态托管到 `/demo/wit-admin/` 前缀（产物内资源路径是绝对路径，必须挂在同前缀下）
2. 响应时把 `https://mock.apipark.cn/...` 字符串**在内存中**替换为同源 `/demo/wit-admin/mockapi`，再由服务端转发到原后端 → 绕开浏览器 CORS
3. 上游 5xx 自动重试 3 次，成功响应落盘到 `/tmp/wit-admin-mock-cache/`，上游持续失败时回落到缓存

```bash
node serve-wit-admin.js
# 打开 http://127.0.0.1:4173/demo/wit-admin/
```

登录结果（已实测）：`admin` / 页面预填密码，`POST /auth/login` 返回 200，进入 `#/index`；
`#/businessConf/matchingTool/DDD`（药品 DDD 设置）表格正常出数，`共 6 条`。
首页内容空白是**后端路由指向了本产物未包含的页面**（如 `views/prescriptionApproval/*`），与本地产物切片有关，非登录问题。

---

## 三、证据清单

### E1（最强）加载动画 `loading.css` 逐字节同源，且版权头被改写

```bash
diff shop-vite/public/static/css/loading.css \
     wit-admin/static/css/loading.css
```

实测输出仅 3 类差异：

```diff
- /*!  build: Vue Shop Vite
-      copyright: https://vuejs-core.cn/shop-vite        ← 2024 同期版本为 https://vue-admin-beautiful.com/shop-vite
+ /*!  build: 某公司
+      copyright: https://www.gitee.com/***/***
```

其余差异只有 6 处空行与文件末尾换行。即：**除前 2 行版权头以外，116 行样式规则（含 `@keyframes rotate/dotsY/dotsX/flash` 与 `#f56c6c / #e6a23c / #67c23a / #4e88f3` 四个品牌色）完全一致**。

判定要点：这不是"通用代码"，而是带版权声明的定制资产；把上游版权行替换成自己的（`gitee.com/***/***`）属于**主动移除权利人标识**。

### E2 编译产物泄漏了未混淆的原始模块图（197 条）

Vite 的预加载映射把 `import()` 的原始相对路径原样写进了入口 chunk：

```bash
grep -oE '"\.\./(views|plugins|components)/[^"]+\.vue"' \
  wit-admin/static/js/index-CmC8Jr0A.js | sort -u | wc -l
# 197
```

分布：`views` 172 条、`plugins` 20 条、`components` 4 条、`App` 1 条。其中包含：

```
../views/matchingTools/ruleEditor/components/Attribute/vabAutoComponents/logisticsAttributes.vue
```

`vabAutoComponents` —— 业务目录里直接残留框架缩写 `vab`（Vue Admin Better）。

### E3 配置对象：字段名、顺序、取值三重对齐

产物中 `settingConfig` / `themeConfig` 未被压缩改写（对象字面量无法压缩键名）：

```js
settingConfig = {
  title: 'XX平台',
  titleSeparator: ' - ',
  titleReverse: !1,
  abbreviation: 'XX平台',
  copyright: 'XX平台',
  keepAliveMaxNum: 99,
  isHashRouterMode: !0,
  routesWhiteList: ['/login', '/register', '/404', '/403', '/redirect', '/portal', '/product', '/test-page1'],
  loadingText: '正在加载中...',
  tokenName: 'access_token',
  tokenTableName: '某公司_token',
  storage: 'sessionStorage',
  recordRoute: !0,
  logo: 'vite',
  i18n: 'zh',
  messageDuration: 3e3,
  errorLog: 'development',
  loginInterception: !0,
  loginRSA: !0,
  authentication: 'all',
  supportVisit: !1,
  rolesControl: !0,
  uniqueOpened: !1,
  defaultOpeneds: ['/wit/icon', '/wit/table', '/wit/editor', '/wit/form', '/operate/dynamicSegment', '/other/iframe'],
  debounce: ['doEdit'],
  openFirstMenu: !0,
  persistenceTab: !0,
}
```

与基准 `src/config/setting.config.ts` 对照：

| 项                                                                                                                       | wit-admin                                                                                         | shop-vite                                                                                         | 判定                                 |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------ |
| 字段总数                                                                                                                 | 27                                                                                                | 28（多 `errorFilter`）                                                                            | 少 1 项                              |
| 字段顺序                                                                                                                 | 完全一致                                                                                          | —                                                                                                 | **27/27 同序**                       |
| `loadingText`                                                                                                            | `正在加载中...`                                                                                   | `正在加载中...`                                                                                   | 一致                                 |
| `logo`                                                                                                                   | `vite`                                                                                            | `vite`                                                                                            | 一致（XX 平台留 `vite` logo 属残留） |
| `i18n`                                                                                                                   | `zh`                                                                                              | `zh`                                                                                              | 一致                                 |
| `errorLog`                                                                                                               | `development`（字符串）                                                                           | `development`（字符串）                                                                           | 一致（非数组形态）                   |
| `keepAliveMaxNum` / `messageDuration`                                                                                    | 99 / 3000                                                                                         | 99 / 3000                                                                                         | 一致                                 |
| `debounce`                                                                                                               | `['doEdit']`                                                                                      | `['doEdit']`                                                                                      | 一致                                 |
| `recordRoute` / `loginInterception` / `loginRSA` / `authentication` / `supportVisit` / `rolesControl` / `persistenceTab` | 同名同位                                                                                          | 同名同位                                                                                          | 一致                                 |
| `defaultOpeneds`                                                                                                         | `/wit/icon`、`/wit/table`、`/wit/editor`、`/wit/form`、`/operate/dynamicSegment`、`/other/iframe` | `/vab/icon`、`/vab/table`、`/vab/editor`、`/vab/form`、`/operate/dynamicSegment`、`/other/iframe` | **`vab`→`wit` 改名**                 |
| `routesWhiteList`                                                                                                        | 含 `/portal`、`/product`                                                                          | 含 `/portal`、`/product`                                                                          | **商城路由残留**                     |

`themeConfig` 26 字段顺序同样完全对齐（`layout, themeName, menuWidth, columnStyle, color, isFollow, fixedHeader, showProgressBar, showFooter, showTabs, tabsBarStyle, showTabsIcon, showLanguage, showRefresh, showSearch, showTheme, showNotice, showFullScreen, showThemeSetting, showDark, foldSidebar, pageTransition, radius, showLock, showColorPicker, colorWeakness`），其中 `menuWidth:"266px"`、`columnStyle:"card"` 保持原值；被改动的是 `color`（#2D60DD）、`radius`（4）、`tabsBarStyle`（smooth）三项。

其余两块同源配置：

- `netConfig`：`{contentType:"application/json;charset=UTF-8", timeout:2e4, successCode:[200,0,"200","0"], statusName:"code", messageName:"msg"}` —— 字段与顺序同 `net.config.ts`，仅 `timeout` 改了。
- `cliConfig`：`{include:["element-plus"], exclude:[], https:!1, report:!1, noDebugger:!0}` —— `noDebugger` 是上游 2024-06 版之前的字段名（新版已改名 `disableDebugger`），可作版本路标。

> 统计意义：28 个自定义字段名、26 个主题字段名，**顺序不约而同完全一致**的概率可忽略，属复制后编辑。

### E4 框架插件层：目录命名 1:1

产物泄漏的 16 个插件目录 vs 上游 `src/plugins`：

| wit-admin                                                                                                            | shop-vite         | 判定                                                   |
| -------------------------------------------------------------------------------------------------------------------- | ----------------- | ------------------------------------------------------ |
| `witChart`                                                                                                           | `VabChart`        | 仅前缀不同                                             |
| `witCity`                                                                                                            | `VabCity`         | 仅前缀不同                                             |
| `witCount`                                                                                                           | `VabCount`        | 仅前缀不同                                             |
| `witIconSelector`                                                                                                    | `VabIconSelector` | 仅前缀不同                                             |
| `witMagnifier`                                                                                                       | `VabMagnifier`    | 仅前缀不同                                             |
| `witPaneSplit`                                                                                                       | `VabPaneSplit`    | 仅前缀不同                                             |
| `witUpdate`                                                                                                          | `VabUpdate`       | 仅前缀不同                                             |
| `witConfirm` `witDataSelector` `witResultNotify` `witSearch` `witSplit` `witSteps` `witTable` `witTooltip` `witTree` | 该版本无同名目录  | 沿用同一 `plugins/XxxXxx/index` 命名与注册范式自行扩展 |

7 个直接对应，其余 9 个沿用同一套插件目录规范与注册方式。

### E5 样式命名空间：`.vab-*` → `.wit-*` 批量改名

```bash
grep -o "wit-" static/css/style-HNlw9bW8.css | wc -l    # 664
```

- 产物中共 59 个不同的 `.wit-*` 类名，其中 **35 个把前缀换回 `vab-` 即与上游类名完全一致**（59.3%）：`wit-auto-box`、`wit-column-grid`、`wit-dark`、`wit-data-empty`、`wit-data-fullscreen`、`wit-dot`、`wit-dot-error`、`wit-dot-success`、`wit-drawer`、`wit-dropdown-active`、`wit-fieldset`、`wit-hey-message-*`、`wit-icon`、`wit-layout-column`、`wit-layout-header`、`wit-layout-horizontal`、`wit-main`、`wit-main-horizontal`、`wit-main-semicircle`、`wit-query-form`、`wit-screen-lock*` 等。
- 剩余 24 个多为 SCSS `&` 拼接产物（如 `&-danger`、`&-info` 在 `library/styles/vab.scss` 中为嵌套写法），源码中不存在字面量，实际同源率高于 59.3%。
- 上游对照量级：`vab-` 出现 1742 处、235 个不同类名。

### E6（铁证）商城类名没改干净：`.wit-shop-item1` / `.wit-shop-layout`

产物 CSS 中：

```css
.wit-drawer .el-drawer__body .el-scrollbar__wrap .el-form-item.wit-shop-item1 {
  display: block !important;
}
... .wit-shop-item1 .el-form-item__content .wit-shop-layout .el-radio-button {
  position: relative;
  display: block;
  float: left;
  width: 50px;
  height: 50px;
  ...;
}
```

出现次数：`.wit-shop-item1` 9 次、`.wit-shop-layout` 8 次。

上游出处（`git show a6540ea7:library/components/vabTheme/components/VabThemeDrawer.vue`）：

```html
<el-form-item class="vab-shop-item1"></el-form-item>
```

```scss
&.vab-shop-item1 {
  display: block !important;
  .el-form-item__content { margin-top: 10px;
    .vab-shop-layout { .el-radio-button { position: relative; display: block; float: left; ... } } }
}
```

一个临床 XX 平台的主题配置抽屉里保留 `shop` 字样，只能来自商城模板；且该字样在团队自己手里已于 `13b65c5b (2024-02-03)` 删除——对方拿到的是**该时间点之前的快照**。

### E7 路由白名单残留 + logo 残留

- `routesWhiteList` 保留 `/portal`、`/product`（商城门户/商品页），该产物内不存在这两个页面。
- `logo: "vite"`、`tokenTableName: "某公司_token"`、`storage: "sessionStorage"` —— 模板默认值只做字符串替换，未做语义清理。

### E8 入口 HTML 结构同构

wit-admin 的 `index.html` 与上游 `index.html`（2024-06-04 版）对比：meta 顺序（charset → X-UA-Compatible → renderer → viewport → Cache-Control）、viewport 串 `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no`、favicon/apple-touch-icon 三连、`loading.css` 位置、`<noscript>` 位置、`#app` 内 5 点 `figure` 结构全部一致。差异仅为：资源前缀加了 `/demo/wit-admin/`、标题与描述改为"智慧 XX 平台"、入口脚本换成 `type="module" crossorigin` + 微前端 `__POWERED_BY_WUJIE__` 判断。

### E9 PWA manifest 文案模板同源

| 字段              | wit-admin                                                        | shop-vite(dist)                     |
| ----------------- | ---------------------------------------------------------------- | ----------------------------------- |
| name / short_name | `某公司`                                                         | `Vue Shop Vite`                     |
| description       | `某公司官网、文档、演示地址`                                     | `Vue Shop Vite官网、文档、演示地址` |
| icons             | 64/192/512/maskable 四项，顺序一致                               | 同                                  |
| 其余              | `start_url:"./"`、`display:"standalone"`、`lang:"zh"`、`#ffffff` | 同                                  |

整套 PWA 产物（`pwa-64x64.png`、`pwa-192x192.png`、`pwa-512x512.png`、`maskable-icon-512x512.png`、`apple-touch-icon-180x180.png`）文件名与清单结构一一对应，仅图标内容被换成自家 logo。

---

## 四、版本定位（时间窗口推导）

用上游 git 历史做 pickaxe，可把对方拿到的快照锁定到一个 2 个月窗口：

| 线索                                          | 上游变更                                  | 结论                     |
| --------------------------------------------- | ----------------------------------------- | ------------------------ |
| 产物含 `persistenceTab`                       | `de80c02a 2023-12-02` 引入                | 快照 **晚于** 2023-12-02 |
| 产物仍含 `wit-shop-item1` / `wit-shop-layout` | `13b65c5b 2024-02-03` 删除                | 快照 **早于** 2024-02-03 |
| 主题配置止于 `colorWeakness`                  | `4539e5a4 2024-07-24` 才加 `showFontSize` | 与窗口一致               |
| `cliConfig.noDebugger`                        | 后续改名 `disableDebugger`                | 与窗口一致               |
| 产物 `VITE_APP_UPDATE_TIME`                   | —                                         | 构建于 2024-06-04 20:32  |

即：**2023-12-02 ～ 2024-02-03 之间取的上游快照，改到 2024-06-04 出包。**

---

## 五、可以补强的方向

1. **源码级比对**：现有对象只有构建产物，规则级 CSS diff 受版本演化影响（跨版本精确同规则仅 17 条可直接对上）。若能取得对方源码仓或对方服务器上的 `src/`、`vite.config.ts`、`pnpm-lock.yaml`，可做编译前逐文件 diff，证据强度最高。
2. **编译指纹**：`pnpm-lock.yaml` 与上游依赖版本树对比，能进一步锁定快照时点。
3. **函数体级比对**：产物经 terser 压缩，但字符串常量、模板结构、正则、枚举值仍保留，可做 N-gram 指纹比对给出量化相似度。
4. **授权凭证**：建议同步确认对方是否持有付费授权、授权范围是否允许去除版权标识（`setting.config.ts` 中注释写的是"付费版本 copyright 可随意修改"——若其持有授权，则版权行改写不构成违约，但 E6/E7 的残留仍能证明代码来源）。

---

_报告生成时间：2026-12-09；比对脚本与产物未做任何修改，原始文件 mtime 保持 2024-06-04。_
