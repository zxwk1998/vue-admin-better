<template>
  <div :class="['piracy-evidence-container', { 'is-standalone': isStandalone }]">
    <nav ref="sectionNav" :class="['section-nav', { 'is-stuck': navStuck }]">
      <a
        v-for="item in sectionNav"
        :key="item.id"
        :class="['nav-link', { 'is-active': activeSection === item.id }]"
        @click.prevent="goSection(item.id)"
      >
        {{ item.label }}
      </a>
      <span class="nav-label">直达</span>
    </nav>

    <el-card class="detail-card clarification-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">澄清说明</span>
      </div>
      <div class="article-body">
        <p class="article-paragraph clarification-lead">就“付费前端底层框架”相关争议，我司与某公司已达成和解，现就相关情况澄清如下：</p>
        <p class="article-paragraph">
          经核查，相关破解、传播、销售、AI 洗稿文档、AI
          洗稿代码、冒充自研、冒用公司名义等行为系某公司员工杨某个人未经授权所为，且部分相关行为发生在杨某未入职及在职期间，横跨多家公司。某公司事先不知情、未予授权，亦未参与。该行为系杨某个人行为，双方均系受害者。
        </p>
        <p class="article-paragraph">
          <!-- 某公司已承诺依法解除与杨某的劳动关系，并已就历史使用及销售情况向我司完成正版授权采购及一次性赔偿安排，亦同意如此后继续使用我方产品销售至第三方公司时同步进行授权采购。某公司处理态度积极、措施务实，尊重和支持我司知识产权，我司对此表示认可。
        </p>
        <p class="article-paragraph">
          我司尊重某公司在其业务领域独立完成的成果。双方确认：此前部分项目虽基于我司底层框架开发，但相关业务逻辑、行业能力积累均由某公司团队耗费大量精力和时间独立完成，我司尊重某公司对其业务代码依法享有的权益。
        </p> -->
        </p>

        <p class="article-paragraph">应某公司请求，我方作出以上澄清。</p>
        <!-- <p class="article-paragraph">
          双方均保留依法向杨某追究全部法律责任的权利，包括但不限于赔偿损失、追偿，以及视情况向司法机关举报、报案。
        </p>
        <p class="article-paragraph">
          请任何个人或第三方立即停止获取、使用、传播未经授权的涉案代码。
        </p> -->
      </div>
    </el-card>

    <header class="case-hero">
      <div class="hero-main">
        <div class="hero-kicker">
          <span class="hero-dot"></span>
          维权取证 · 公开档案
        </div>
        <h1 class="hero-title">盗版取证</h1>
        <p class="hero-desc">
          付费版本被破解、改名、冒充自研，再随项目卖给某某部门。这里是我们公开的全部证据——包括对方官网自己写下的那句话。
        </p>
        <div class="hero-meta">
          <span>涉事产品：Vue Shop Vite / Vue Admin Plus</span>
          <span>涉事产品：wit-ui</span>
          <span>责任主体：杨某（原某某公司员工）</span>
          <span>最近更新：2026-12-17</span>
        </div>
      </div>
      <div class="hero-facts">
        <!-- <div class="hero-fact">
          <b>xx元</b>
          <span>某某部门项目采购金额</span>
        </div>
        <div class="hero-fact">
          <b>XX家</b>
          <span>对方官网自称服务机构数</span>
        </div> -->
        <div class="hero-fact">
          <b>xx 家</b>
          <span>我方逐条核实到出处的</span>
        </div>
        <div class="hero-fact">
          <b>{{ evidenceList.length }} 张</b>
          <span>已固定取证截图</span>
        </div>
      </div>
    </header>

    <div class="refresh-hint">
      <vab-icon :icon="['fas', 'sync-alt']" class="refresh-hint-icon" />
      <span>
        本页内容持续更新。若看到的不是最新版本，请按
        <span class="kbd-combo">
          <kbd>Ctrl</kbd>
          +
          <kbd>Shift</kbd>
          +
          <kbd>R</kbd>
        </span>
        强制刷新（macOS 为
        <span class="kbd-combo">
          <kbd>Cmd</kbd>
          +
          <kbd>Shift</kbd>
          +
          <kbd>R</kbd>
        </span>
        ）。
      </span>
    </div>

    <el-alert
      class="key-alert"
      :closable="false"
      description="公开就公开吧，就算这套代码我们不卖了，这一口气也要争。"
      show-icon
      title="杨某未经我方任何同意，为“证明”卖给某某部门的代码不是我们的代码，直接混淆视听，私自在网站公开破解教程与授权接口，随后又关闭网站注销社交账号。"
      type="error"
    />

    <el-card id="sec-process" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">事发经过（原文）</span>
        <button v-if="speechSupported" class="speech-btn" type="button" @click="toggleSpeech">
          <vab-icon :icon="['fas', speechIcon]" />
          {{ speechLabel }}
        </button>
      </div>
      <div class="article-body">
        <h2 class="article-title">关于付费版本的盗版、抄袭，与一次不得不说的维权</h2>
        <p v-for="(item, index) in articleParagraphs" :key="index" class="article-paragraph" v-html="item"></p>
      </div>
    </el-card>

    <el-card id="sec-subject" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">侵权主体</span>
        <el-tag size="small" type="danger">已完成取证</el-tag>
      </div>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="产品所属企业">某某公司（已与我方达成和解）</el-descriptions-item>
        <el-descriptions-item label="涉事产品">wit-ui（我方产品经 AI 改造后更名）</el-descriptions-item>
        <el-descriptions-item label="演示地址">wit-ui.com（举报时截图留证，现已删除）</el-descriptions-item>
        <el-descriptions-item label="采购金额">xx元</el-descriptions-item>
        <el-descriptions-item label="公告日期">2025-12-23（中国政府采购网）</el-descriptions-item>
        <el-descriptions-item label="涉事项目">某项目</el-descriptions-item>
        <el-descriptions-item label="软件著作权">杨某以公司名义使用我方代码申请并获通过</el-descriptions-item>
        <el-descriptions-item label="沟通结果">经核查系员工个人行为，公司已与我方达成和解；仅某眼科公司作出回复</el-descriptions-item>
        <el-descriptions-item label="后续行为">杨某未经同意，在网站公开破解教程与授权接口</el-descriptions-item>
        <el-descriptions-item label="骚扰行为">杨某以不明来源电话骚扰本人领导与家人</el-descriptions-item>
        <el-descriptions-item label="文章处置">相关宣传文章已删除，我方逐篇截图留存</el-descriptions-item>
        <el-descriptions-item label="盗版使用方">
          杨某未向我方付过任何费用，为向某某部门自圆其说，以上家公司的购买记录主张"已购买"，并反过来指控我方造谣
        </el-descriptions-item>
        <el-descriptions-item label="证据留存">已保留大量未公开证据，防止不实指控</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card id="sec-units" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">已发现的采购单位</span>
        <span class="card-subtitle">共 {{ unitTotal }} 家，来源见备注</span>
      </div>
      <el-table :data="unitList" stripe>
        <el-table-column label="序号" type="index" width="70" />
        <el-table-column label="单位名称" prop="name" show-overflow-tooltip />
        <el-table-column label="线索来源" prop="source" show-overflow-tooltip width="320" />
      </el-table>
      <p class="unit-note">
        wit-ui 官网对外声称，这套系统
        <b>「已被XX个某某部门选择」</b>
        。我方能逐条核实到出处、可对外举证的，是目前上表中的 {{ unitTotal }} 家——两者的差距有多大，交给看到这页的人自己判断。
      </p>
    </el-card>

    <el-alert
      class="key-alert"
      :closable="false"
      description="事件曝光后，相关演示站、公众号文章与 gitee 仓库已陆续删除，本页截图多为删除前抢存。建议立即保存、截图或转发本页；页面链接随时可能失效，我方仅对已固证部分负责。"
      show-icon
      title="以下证据随时可能被删除 —— 如需吃瓜，请尽快保存"
      type="warning"
    />

    <el-card id="sec-source" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">技术同源判断</span>
        <el-tag size="small" type="danger">一眼可辨</el-tag>
      </div>
      <div class="article-body">
        <p class="article-paragraph">
          图 16—28 的共同点只有一句话：
          <strong class="tech-strong">所谓 wit-ui，全部代码都基于我方付费版项目开发，再叠加 AI 做改名与改写</strong>
          ——把 vab 前缀换成 wit、打乱文档顺序、重写一部分注释。
        </p>
        <p class="article-paragraph">
          任何有经验的程序员把两个项目并排打开，一眼就能看出同源：目录结构、配置文件字段、组件实现思路、注释语气，甚至命名习惯和错别字都对得上。
        </p>
        <p class="article-paragraph">
          更直接的是一条完整的依赖链：图 17 他抄走的《安装说明》要求安装 element-plus-helper（输入
          <code>vab-</code>
          生成语法糖模板）；图 24 这个插件是我方发布、22,266
          次安装、页面写着付费版演示地址，插件内还内置了版权信息。文档可以照抄，插件里的版权声明抄不走——他把这条链整体搬走的时候，并不知道自己每天都在用我们的东西。
        </p>
        <p class="article-paragraph tech-quote">AI 能改掉变量名，改不掉工程的骨相。</p>
        <p class="article-paragraph report-intro">
          这不是「看着像」的主观判断，而是做过逐项比对的技术结论：把交付某某部门的那套构建产物与我方付费版并排跑，
          <code>loading.css</code>
          116 行里除了被改写过的两行版权头，其余逐字节相同；编译产物还泄漏着 197 条未混淆的原始模块路径，其中一条写着
          <code>vabAutoComponents</code>
          ；全局配置 27 个字段、主题配置 26 个字段，连顺序都一模一样；样式里 664 处
          <code>.wit-*</code>
          是把
          <code>.vab-*</code>
          批量改名的结果，连商城模板留下的
          <code>.wit-shop-item1</code>
          都忘了删。
        </p>
      </div>
    </el-card>

    <el-card id="sec-report" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">wit-admin 与 Vue Shop Vite 同源比对报告</span>
        <el-tag size="small" type="danger">产物级取证</el-tag>
      </div>
      <div class="article-body report-body">
        <p class="report-meta">
          比对对象：交付某某部门的
          <code>wit-admin</code>
          构建产物（无源码、无 package.json、无 sourcemap）　·　比对基准：我方付费版
          <code>shop-vite</code>
          私有库（含完整 git 历史）　·　产物编译常量显示构建于
          <b>2024-06-04 20:32:17</b>
        </p>
        <div class="report-notice">
          本页给出的是
          <b>代码同源性的技术判断</b>
          ；「改写版权头」（见 E1）属于主动移除上游权利人标识的行为，与是否持有授权无关。所有命令均可复现，比对过程未修改任何原始文件。
        </div>

        <h3 class="report-h3">一、结论摘要</h3>
        <div class="report-scroll">
          <table class="report-table">
            <thead>
              <tr>
                <th>维度</th>
                <th>判定</th>
                <th>关键依据</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  加载动画样式
                  <code>loading.css</code>
                </td>
                <td class="verdict">逐字节同源</td>
                <td>116 行中仅前 2 行版权头被替换，其余规则、keyframes、4 个品牌色完全相同</td>
              </tr>
              <tr>
                <td>全局配置三件套</td>
                <td class="verdict">同源（字段顺序一致）</td>
                <td>
                  <code>setting</code>
                  27 字段、
                  <code>theme</code>
                  26 字段顺序 100% 对齐
                </td>
              </tr>
              <tr>
                <td>框架插件层</td>
                <td class="verdict">同源（改名）</td>
                <td>
                  <code>plugins/Vab*</code>
                  →
                  <code>plugins/wit*</code>
                  ，7 个目录仅前缀不同
                </td>
              </tr>
              <tr>
                <td>样式命名空间</td>
                <td class="verdict">同源（改名）</td>
                <td>
                  <code>.vab-*</code>
                  →
                  <code>.wit-*</code>
                  ，664 处；35 个类名仅前缀不同即完全对上
                </td>
              </tr>
              <tr>
                <td>shop 业务残留</td>
                <td class="verdict">铁证</td>
                <td>
                  产物中仍存在
                  <code>.wit-shop-item1</code>
                  /
                  <code>.wit-shop-layout</code>
                  ，上游出处为
                  <code>VabThemeDrawer.vue</code>
                </td>
              </tr>
              <tr>
                <td>入口 HTML</td>
                <td class="verdict">结构同构</td>
                <td>
                  meta 顺序、viewport 串、
                  <code>&lt;noscript&gt;</code>
                  位置、5 点 loading figure 一致
                </td>
              </tr>
              <tr>
                <td>PWA manifest</td>
                <td class="verdict">文案模板同源</td>
                <td>「X官网、文档、演示地址」句式一致，「Vue Shop Vite」→「某公司」</td>
              </tr>
              <tr>
                <td>版本定位</td>
                <td class="verdict">可精确定位窗口</td>
                <td>2023-12-02 ～ 2024-02-03 之间的上游快照</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 class="report-h3">二、运行与复现（含跨域处理）</h3>
        <p class="report-p">产物内写死的后端地址是第三方 mock 服务：</p>
        <pre class="report-pre"><code>baseURL: "https://mock.apipark.cn/m1/4593503-4242983-default"</code></pre>
        <p class="report-p">
          浏览器直连被 CORS 拦截；且该 mock 服务本身存在间歇性 503（
          <code>/system/menu/getRouters</code>
          会不定时返回 503），日志实测：
        </p>
        <pre class="report-pre"><code>[proxy] GET /auth/login              -&gt; 200 430B
[proxy] GET /system/user/getInfo     -&gt; 200 4457B
[proxy] GET /system/menu/getRouters  -&gt; 503 606B   <span class="pre-cmt">← 登录后取路由失败，页面报「服务不可用」</span></code></pre>
        <p class="report-p">
          复现用的本地服务做了三件事，
          <b>磁盘上的产物文件保持原样，不破坏证据</b>
          ：①静态托管到
          <code>/demo/wit-admin/</code>
          前缀（产物内资源路径是绝对路径，必须挂在同前缀下）；②响应时把
          <code>https://mock.apipark.cn/...</code>
          字符串在内存中替换为同源
          <code>/demo/wit-admin/mockapi</code>
          再转发到原后端，绕开浏览器 CORS；③上游 5xx 自动重试 3 次，成功响应落盘缓存，上游持续失败时回落到缓存。
        </p>
        <p class="report-p">
          登录结果（已实测）：
          <code>admin</code>
          / 页面预填密码，
          <code>POST /auth/login</code>
          返回 200，进入
          <code>#/index</code>
          ；
          <code>#/businessConf/matchingTool/DDD</code>
          （药品 DDD 设置）表格正常出数，共 6 条。
        </p>

        <h3 class="report-h3">三、证据清单</h3>

        <h4 class="report-h4">E1（最强）加载动画 loading.css 逐字节同源，且版权头被改写</h4>
        <pre class="report-pre"><code>diff shop-vite/public/static/css/loading.css \
     wit-admin/static/css/loading.css</code></pre>
        <pre class="report-pre"><code><span class="pre-del">- /*!  build: Vue Shop Vite
-      copyright: https://vuejs-core.cn/shop-vite</span>
<span class="pre-add">+ /*!  build: 某公司
+      copyright: https://www.gitee.com/***/***</span></code></pre>
        <p class="report-p">
          其余差异只有 6 处空行与文件末尾换行。即：
          <b>
            除前 2 行版权头以外，116 行样式规则（含
            <code>@keyframes rotate/dotsY/dotsX/flash</code>
            与
            <code>#f56c6c</code>
            /
            <code>#e6a23c</code>
            /
            <code>#67c23a</code>
            /
            <code>#4e88f3</code>
            四个品牌色）完全一致
          </b>
          。这不是「通用代码」，而是带版权声明的定制资产；把上游版权行替换成自己的（
          <code>gitee.com/***/***</code>
          ）属于主动移除权利人标识。
        </p>

        <h4 class="report-h4">E2 编译产物泄漏了未混淆的原始模块图（197 条）</h4>
        <pre class="report-pre"><code>grep -oE '"\.\./(views|plugins|components)/[^"]+\.vue"' \
  wit-admin/static/js/index-CmC8Jr0A.js | sort -u | wc -l
<span class="pre-cmt"># 197</span></code></pre>
        <p class="report-p">
          分布：
          <code>views</code>
          172 条、
          <code>plugins</code>
          20 条、
          <code>components</code>
          4 条、
          <code>App</code>
          1 条。其中一条是
          <code>../views/matchingTools/ruleEditor/components/Attribute/vabAutoComponents/logisticsAttributes.vue</code>
          ——业务目录里直接残留框架缩写
          <code>vab</code>
          （Vue Admin Better）。
        </p>

        <h4 class="report-h4">E3 配置对象：字段名、顺序、取值三重对齐</h4>
        <p class="report-p">
          产物中
          <code>settingConfig</code>
          /
          <code>themeConfig</code>
          未被压缩改写（对象字面量无法压缩键名）：
        </p>
        <pre class="report-pre"><code>settingConfig={title:"XX平台",titleSeparator:" - ",titleReverse:!1,
abbreviation:"XX平台",copyright:"XX平台",keepAliveMaxNum:99,
isHashRouterMode:!0,routesWhiteList:["/login","/register","/404","/403","/redirect","/portal","/product","/test-page1"],
loadingText:"正在加载中...",tokenName:"access_token",tokenTableName:"某公司_token",
storage:"sessionStorage",recordRoute:!0,logo:"vite",i18n:"zh",messageDuration:3e3,
errorLog:"development",loginInterception:!0,loginRSA:!0,authentication:"all",
supportVisit:!1,rolesControl:!0,uniqueOpened:!1,
defaultOpeneds:["/wit/icon","/wit/table","/wit/editor","/wit/form","/operate/dynamicSegment","/other/iframe"],
debounce:["doEdit"],openFirstMenu:!0,persistenceTab:!0}</code></pre>
        <div class="report-scroll">
          <table class="report-table">
            <thead>
              <tr>
                <th>项</th>
                <th>wit-admin</th>
                <th>shop-vite</th>
                <th>判定</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>字段总数</td>
                <td>27</td>
                <td>
                  28（多
                  <code>errorFilter</code>
                  ）
                </td>
                <td>少 1 项</td>
              </tr>
              <tr>
                <td>字段顺序</td>
                <td>完全一致</td>
                <td>—</td>
                <td class="verdict">27/27 同序</td>
              </tr>
              <tr>
                <td><code>loadingText</code></td>
                <td><code>正在加载中...</code></td>
                <td><code>正在加载中...</code></td>
                <td>一致</td>
              </tr>
              <tr>
                <td>
                  <code>logo</code>
                  /
                  <code>i18n</code>
                </td>
                <td>
                  <code>vite</code>
                  /
                  <code>zh</code>
                </td>
                <td>
                  <code>vite</code>
                  /
                  <code>zh</code>
                </td>
                <td>
                  一致（XX平台留
                  <code>vite</code>
                  logo 属残留）
                </td>
              </tr>
              <tr>
                <td>
                  <code>keepAliveMaxNum</code>
                  /
                  <code>messageDuration</code>
                  /
                  <code>debounce</code>
                </td>
                <td>
                  99 / 3000 /
                  <code>['doEdit']</code>
                </td>
                <td>
                  99 / 3000 /
                  <code>['doEdit']</code>
                </td>
                <td>一致</td>
              </tr>
              <tr>
                <td><code>defaultOpeneds</code></td>
                <td>
                  <code>/wit/icon</code>
                  、
                  <code>/wit/table</code>
                  、
                  <code>/wit/editor</code>
                  、
                  <code>/wit/form</code>
                  …
                </td>
                <td>
                  <code>/vab/icon</code>
                  、
                  <code>/vab/table</code>
                  、
                  <code>/vab/editor</code>
                  、
                  <code>/vab/form</code>
                  …
                </td>
                <td class="verdict">
                  <code>vab</code>
                  →
                  <code>wit</code>
                  改名
                </td>
              </tr>
              <tr>
                <td><code>routesWhiteList</code></td>
                <td>
                  含
                  <code>/portal</code>
                  、
                  <code>/product</code>
                </td>
                <td>
                  含
                  <code>/portal</code>
                  、
                  <code>/product</code>
                </td>
                <td class="verdict">商城路由残留</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="report-p">
          <code>themeConfig</code>
          26 字段顺序同样完全对齐，其中
          <code>menuWidth:"266px"</code>
          、
          <code>columnStyle:"card"</code>
          保持原值；被改动的只有
          <code>color</code>
          （#2D60DD）、
          <code>radius</code>
          （4）、
          <code>tabsBarStyle</code>
          （smooth）三项：
        </p>
        <pre class="report-pre"><code>layout, themeName, menuWidth, columnStyle, color, isFollow, fixedHeader, showProgressBar,
showFooter, showTabs, tabsBarStyle, showTabsIcon, showLanguage, showRefresh, showSearch,
showTheme, showNotice, showFullScreen, showThemeSetting, showDark, foldSidebar,
pageTransition, radius, showLock, showColorPicker, colorWeakness</code></pre>
        <p class="report-p">28 个自定义字段名、26 个主题字段名，顺序不约而同完全一致的概率可以忽略——这是复制后编辑，不是独立实现。</p>

        <h4 class="report-h4">E4 框架插件层：目录命名 1:1</h4>
        <p class="report-p">
          <code>witChart</code>
          /
          <code>witCity</code>
          /
          <code>witCount</code>
          /
          <code>witIconSelector</code>
          /
          <code>witMagnifier</code>
          /
          <code>witPaneSplit</code>
          /
          <code>witUpdate</code>
          共 7 个目录，与上游
          <code>VabChart</code>
          /
          <code>VabCity</code>
          /
          <code>VabCount</code>
          /
          <code>VabIconSelector</code>
          /
          <code>VabMagnifier</code>
          /
          <code>VabPaneSplit</code>
          /
          <code>VabUpdate</code>
          仅前缀不同；其余
          <code>witConfirm</code>
          、
          <code>witDataSelector</code>
          、
          <code>witResultNotify</code>
          、
          <code>witSearch</code>
          、
          <code>witSplit</code>
          、
          <code>witSteps</code>
          、
          <code>witTable</code>
          、
          <code>witTooltip</code>
          、
          <code>witTree</code>
          沿用同一套
          <code>plugins/XxxXxx/index</code>
          目录规范与注册范式。
        </p>

        <h4 class="report-h4">
          E5 样式命名空间：
          <code>.vab-*</code>
          →
          <code>.wit-*</code>
          批量改名
        </h4>
        <p class="report-p">
          产物
          <code>style-HNlw9bW8.css</code>
          中
          <code>wit-</code>
          出现
          <b>664 处</b>
          ，共 59 个不同的
          <code>.wit-*</code>
          类名，其中
          <b>
            35 个把前缀换回
            <code>vab-</code>
            即与上游完全一致
          </b>
          （59.3%）：
          <code>wit-auto-box</code>
          、
          <code>wit-column-grid</code>
          、
          <code>wit-dark</code>
          、
          <code>wit-data-empty</code>
          、
          <code>wit-data-fullscreen</code>
          、
          <code>wit-dot</code>
          、
          <code>wit-drawer</code>
          、
          <code>wit-fieldset</code>
          、
          <code>wit-hey-message-*</code>
          、
          <code>wit-icon</code>
          、
          <code>wit-layout-column</code>
          、
          <code>wit-layout-header</code>
          、
          <code>wit-main</code>
          、
          <code>wit-main-semicircle</code>
          、
          <code>wit-query-form</code>
          、
          <code>wit-screen-lock*</code>
          等；剩余 24 个多为 SCSS
          <code>&amp;</code>
          拼接产物（源码中不存在字面量），实际同源率高于 59.3%。上游对照量级：
          <code>vab-</code>
          出现 1742 处、235 个不同类名。
        </p>

        <h4 class="report-h4">
          E6（铁证）商城类名没改干净：
          <code>.wit-shop-item1</code>
          /
          <code>.wit-shop-layout</code>
        </h4>
        <pre class="report-pre"><code>.wit-drawer .el-drawer__body .el-scrollbar__wrap .el-form-item.wit-shop-item1{display:block!important}
... .wit-shop-item1 .el-form-item__content .wit-shop-layout .el-radio-button{
  position:relative;display:block;float:left;width:50px;height:50px;...}</code></pre>
        <p class="report-p">
          出现次数：
          <code>.wit-shop-item1</code>
          9 次、
          <code>.wit-shop-layout</code>
          8 次。上游出处
          <code>git show a6540ea7:library/components/vabTheme/components/VabThemeDrawer.vue</code>
          中为
          <code>&lt;el-form-item class="vab-shop-item1"&gt;</code>
          。一个XX平台的主题配置抽屉里保留
          <code>shop</code>
          字样，只能来自商城模板；且该字样在上游已于
          <code>13b65c5b (2024-02-03)</code>
          删除——对方拿到的是该时间点之前的快照。
        </p>

        <h4 class="report-h4">E7 路由白名单与 logo 残留</h4>
        <p class="report-p">
          <code>routesWhiteList</code>
          保留
          <code>/portal</code>
          、
          <code>/product</code>
          （商城门户／商品页），而该产物内并不存在这两个页面；
          <code>logo: "vite"</code>
          、
          <code>tokenTableName: "某公司_token"</code>
          、
          <code>storage: "sessionStorage"</code>
          ——模板默认值只做了字符串替换，未做语义清理。
        </p>

        <h4 class="report-h4">E8 入口 HTML 结构同构</h4>
        <p class="report-p">
          meta 顺序（charset → X-UA-Compatible → renderer → viewport → Cache-Control）、viewport 串
          <code>width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no</code>
          、favicon／apple-touch-icon 三连、
          <code>loading.css</code>
          位置、
          <code>&lt;noscript&gt;</code>
          位置、
          <code>#app</code>
          内 5 点
          <code>figure</code>
          结构全部一致；差异仅为资源前缀、标题描述改为「XX平台」、入口脚本换成
          <code>type="module" crossorigin</code>
          + 微前端
          <code>__POWERED_BY_WUJIE__</code>
          判断。
        </p>

        <h4 class="report-h4">E9 PWA manifest 文案模板同源</h4>
        <p class="report-p">
          <code>name</code>
          /
          <code>short_name</code>
          为
          <code>某公司</code>
          ，
          <code>description</code>
          为
          <code>某公司官网、文档、演示地址</code>
          ——与上游
          <code>Vue Shop Vite官网、文档、演示地址</code>
          同一句式；icons 四项顺序一致，
          <code>start_url:"./"</code>
          、
          <code>display:"standalone"</code>
          、
          <code>lang:"zh"</code>
          、
          <code>#ffffff</code>
          全部相同，仅图标内容被换成自家 logo。
        </p>

        <h3 class="report-h3">四、版本定位（时间窗口推导）</h3>
        <div class="report-scroll">
          <table class="report-table">
            <thead>
              <tr>
                <th>线索</th>
                <th>上游变更</th>
                <th>结论</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  产物含
                  <code>persistenceTab</code>
                </td>
                <td>
                  <code>de80c02a 2023-12-02</code>
                  引入
                </td>
                <td>快照晚于 2023-12-02</td>
              </tr>
              <tr>
                <td>
                  产物仍含
                  <code>wit-shop-item1</code>
                  /
                  <code>wit-shop-layout</code>
                </td>
                <td>
                  <code>13b65c5b 2024-02-03</code>
                  删除
                </td>
                <td>快照早于 2024-02-03</td>
              </tr>
              <tr>
                <td>
                  主题配置止于
                  <code>colorWeakness</code>
                </td>
                <td>
                  <code>4539e5a4 2024-07-24</code>
                  才加
                  <code>showFontSize</code>
                </td>
                <td>与窗口一致</td>
              </tr>
              <tr>
                <td><code>cliConfig.noDebugger</code></td>
                <td>
                  后续改名
                  <code>disableDebugger</code>
                </td>
                <td>与窗口一致</td>
              </tr>
              <tr>
                <td>
                  产物
                  <code>VITE_APP_UPDATE_TIME</code>
                </td>
                <td>—</td>
                <td>构建于 2024-06-04 20:32</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="report-p"><b>即：2023-12-02 ～ 2024-02-03 之间取的上游快照，改到 2024-06-04 出包。</b></p>

        <h3 class="report-h3">五、可以补强的方向</h3>
        <p class="report-p">
          ①
          <b>源码级比对</b>
          ：现有对象只有构建产物，若能取得对方源码仓或服务器上的
          <code>src/</code>
          、
          <code>vite.config.ts</code>
          、
          <code>pnpm-lock.yaml</code>
          ，可做编译前逐文件 diff，证据强度最高；②
          <b>编译指纹</b>
          ：
          <code>pnpm-lock.yaml</code>
          与上游依赖版本树对比，可进一步锁定快照时点；③
          <b>函数体级比对</b>
          ：产物虽经 terser 压缩，但字符串常量、模板结构、正则、枚举值仍保留，可做 N-gram 指纹比对给出量化相似度；。
        </p>

        <p>后续双方公司已达成和解，为了给杨某一个改过自新的机会，我们决定下架以下镜像地址。</p>

        <a class="report-link mirror-link" href="https://wit-ui-fanzuizhengjuliucun.vuejs-core.cn/">
          <span class="report-link-head">
            <i class="el-icon-link" />
            <span class="report-link-title">
              wit-ui 镜像站快照备份（基于已偷偷关闭的公开站点抓取的镜像，不涉及源码和反编译，因为即使反编译了底层代码也全都是我们的）
            </span>
            <span class="report-link-arrow">打开快照 →</span>
          </span>
          <span class="report-link-meta">
            登录页机构下拉默认「某某部门」· 页脚「某某公司」· 当前版本
            1.0.0，由于杨某销毁证据的速度太快，我们只能提供他众多犯罪证据的一小部分，欢迎查阅，不行了，页面做的太烂了，一想到这是个xxx万的项目我就想笑。
          </span>
        </a>

        <a class="report-link mirror-link" href="https://wit-book-dbfzzjlc.vuejs-core.cn/">
          <span class="report-link-head">
            <i class="el-icon-document" />
            <span class="report-link-title">
              wit-ui 所谓「官方文档」照抄 shop-vite 官方文档的证据留存（117 篇组件文档逐篇改名，作者却宣称微前端架构「由作者 Wit
              独自完成」）
            </span>
            <span class="report-link-arrow">打开快照 →</span>
          </span>
          <span class="report-link-meta">
            由于他已经偷偷关站，我们贴心的通过 baidu 快照为您呈现：介绍、快速开始、core-concepts 下 117 篇组件文档全部在列，组件名一律由 vab
            换成 wit，目录结构、章节顺序与示例代码原样保留。
          </span>
        </a>
        <!-- <a class="report-link" href="wit-admin-report/">
          <span class="report-link-head">
            <i class="el-icon-document" />
            <span class="report-link-title">本报告的独立页面版（便于引用与搜索引擎收录）</span>
            <span class="report-link-arrow">打开独立页 →</span>
          </span>
          <span class="report-link-meta">vuejs-core.cn/vue-admin-better/wit-admin-report/</span>
        </a> -->
      </div>
    </el-card>

    <el-card id="sec-thanks" class="detail-card thanks-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">平台处置与致谢</span>
        <el-tag size="small" type="success">已处置</el-tag>
      </div>
      <div class="article-body">
        <p class="article-paragraph">
          这件事能推进到今天，必须感谢三家平台的工作人员。他们在收到举报后没有推诿、没有拖流程，而是第一时间查明事实、处置盗版。
        </p>
        <div class="info-list">
          <div class="info-item">
            <span class="info-name">DCloud 插件市场</span>
            <span class="info-text">
              2024-09-23 收到举报当日即响应，两日内下架涉事插件（图 26），并指出其「引导用户到站外交易」本身已足以直接下架。
            </span>
          </div>
          <div class="info-item">
            <span class="info-name">CSDN</span>
            <span class="info-text">我方举报后，其在主站、「AI 编程社区」与「开发者社区」铺开的 wit 系列宣传文被大面积清理。</span>
          </div>
          <div class="info-item">
            <span class="info-name">码云 Gitee</span>
            <span class="info-text">逐条出具「用户举报处理结果」「仓库举报处理结果」书面回执（图 27），盗版仓库被清理。</span>
          </div>
        </div>
        <p class="article-paragraph thanks-quote">
          平台能封仓库、能下架插件、能删文章，唯独封不住一个人继续嘴硬。这也是本页存在的理由——证据由我们自己留。
        </p>
      </div>
    </el-card>

    <el-card id="sec-xianyu" class="detail-card xianyu-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">闲鱼：比 wit-ui 更长的另一条战线</span>
        <el-tag size="small" type="warning">持续多年</el-tag>
      </div>
      <div class="article-body">
        <p class="article-paragraph">
          这件事不止一个人干过。这些年我们一直在闲鱼上追另一批人——他们店里的货架上摆的不是我们的产品，就是同行的产品，一套源码两块钱、五块钱地卖，包更新、24
          小时自动发货。
        </p>
        <div class="info-list">
          <div class="info-item">
            <span class="info-name">图 29</span>
            <span class="info-text">
              鱼小铺 L2，在售 53 件、评价 52 条；货架上同时挂着 .NET JNPF v5.2.7 低代码平台、挂号系统（SpringBoot + Vue + MySQL）、Java
              图书管理系统，标价 2.58－5.58 元。
            </span>
          </div>
          <div class="info-item">
            <span class="info-name">图 30</span>
            <span class="info-text">
              鱼小铺 L4、242 粉丝，自称「7 年 web 前端开发工程师」；在售 53 件、累计评价 1231 条，Java 版 ERP 系统与工程项目管理系统标价
              25.80 元、48.80 元。
            </span>
          </div>
          <div class="info-item">
            <span class="info-name">图 31</span>
            <span class="info-text">
              IP 重庆，在售 58 件、累计评价 741 条；JNPF v5.2.7 .NET 版标着「热销第 2 名」，12.80 元一套，另有 39.90 元的 Java 版 ERP。
            </span>
          </div>
        </div>
        <p class="article-paragraph">
          这些店卖的不止我们一家的东西：JNPF 低代码平台、Java 版
          ERP、挂号系统、工程项目管理系统，同行的产品被一起打包叫卖。有的店累计销量到几千份、评价XX条。我们为此付出的代价是：逐店截图、逐件商品比对本方代码特征、逐单向平台提交侵权投诉、逐条跟进处理回执，必要时再发律师函——全部做完，往往要好几个月。
        </p>
        <p class="article-paragraph xianyu-quote">
          而最后的结果高度一致：宝贝清空、商品下架、账号注销。今天再点开，页面干干净净，像什么事情都没有发生过一样——就和这位杨某一模一样。
        </p>
        <p class="article-paragraph tech-quote">
          商品可以下架，账号可以注销，但侵权在「自动秒发」的那一刻就已经完成。我们的截图、时间戳与平台回执，不会跟着一起消失。
        </p>
      </div>
    </el-card>

    <el-card id="sec-evidence" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">证据截图</span>
        <span class="card-subtitle">共 {{ evidenceList.length }} 张，点击可查看原图</span>
      </div>
      <!-- 用 CSS Grid 代替 el-row/el-col：卡片高度不一致时也不会出现留白或错位 -->
      <div class="evidence-grid">
        <div v-for="item in evidenceList" :key="item.id" :class="['evidence-item', { 'is-wide': item.wide, 'is-text': item.text }]">
          <div class="evidence-title">{{ item.title }}</div>
          <div :class="['evidence-thumb', { 'is-tall': item.tall, 'is-error': imageErrors[item.id] }]">
            <el-image
              v-if="!imageErrors[item.id]"
              :key="`${item.id}-${imageRetryCount[item.id] || 0}`"
              :fit="item.tall ? 'cover' : 'contain'"
              :lazy="!item.text"
              :preview-src-list="evidencePreviewList"
              :initial-index="previewIndexOf(item)"
              :src="evidenceImageSrc(item)"
              class="evidence-image"
              @load="handleEvidenceImageLoad(item.id)"
              @error="handleEvidenceImageError(item.id)"
            >
              <div
                slot="placeholder"
                class="evidence-image-placeholder"
                style="
                  position: absolute;
                  top: 0;
                  right: 0;
                  bottom: 0;
                  left: 0;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: #c0c4cc;
                  font-size: 12px;
                  letter-spacing: 1px;
                  background-color: #f5f7fa;
                "
              >
                加载中…
              </div>
            </el-image>
            <!-- 失败占位由本组件直接渲染：不走 el-image 的 error 插槽（插槽内容在子组件内部，
                 scoped 样式定位不可靠），也不用绝对定位（高度自适应的卡片里会塌陷） -->
            <div v-if="imageErrors[item.id]" class="evidence-image-error" @click.stop="reloadEvidenceImage(item.id)">
              <i class="el-icon-refresh" />
              <span class="evidence-image-error-text">图片加载失败</span>
              <span class="evidence-image-error-action">点击重新加载</span>
            </div>
          </div>
          <div class="evidence-desc">
            <span>{{ item.desc }}</span>
            <a v-if="item.link" class="evidence-link" :href="item.link.href">{{ item.link.text }}</a>
            <span v-if="item.link && item.link.suffix">{{ item.link.suffix }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <el-card id="sec-legal" class="detail-card legal-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">私自公开破解他人授权接口，要承担什么</span>
        <el-tag size="small" type="danger">已固证</el-tag>
      </div>
      <div class="legal-lead">
        卖一份破解版，影响的是卖出去的那几份；
        <strong class="legal-strong">把破解教程和授权接口公开到自家网站上，等于向不特定公众永久开放一道后门</strong>
        ，损害后果按“全部潜在授权流失”计算。同一行为会同时落进著作权、商业秘密、计算机信息系统三条追责路径，民事、行政、刑事可以并行。
      </div>
      <div class="legal-list">
        <div v-for="(item, index) in legalList" :key="index" class="legal-row">
          <div class="legal-type">{{ item.type }}</div>
          <div class="legal-content">
            <div class="legal-act">{{ item.act }}</div>
            <div class="legal-basis">{{ item.basis }}</div>
            <div class="legal-result">{{ item.result }}</div>
          </div>
        </div>
      </div>
      <div class="legal-notes">
        <div v-for="(item, index) in legalNotes" :key="index" class="legal-note">
          <span class="legal-note-index">{{ index + 1 }}</span>
          <div class="legal-note-text" v-html="item"></div>
        </div>
      </div>
      <div class="legal-footer">{{ legalFooter }}</div>
    </el-card>

    <el-card id="sec-timeline" class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">事件时间线</span>
      </div>
      <el-timeline>
        <el-timeline-item v-for="(item, index) in timelineList" :key="index" :timestamp="item.timestamp" placement="top">
          <div class="timeline-title">{{ item.title }}</div>
          <div class="timeline-desc">{{ item.desc }}</div>
        </el-timeline-item>
      </el-timeline>
    </el-card>

    <el-alert
      :closable="false"
      description="本页内容仅用于维权举证与内部留档，涉及自然人信息的部分已做遮挡处理。"
      show-icon
      title="使用说明"
      type="warning"
    />
  </div>
</template>

<script>
  import VabPageHeader from '@/components/VabPageHeader'

  const highlight = (text) => `<strong style="color:#d32f2f">${text}</strong>`

  export default {
    name: 'PiracyEvidence',
    components: {
      VabPageHeader,
    },
    computed: {
      // 对外公开地址（/piracy-evidence）不带后台布局，需要自己补齐页边距与背景
      isStandalone() {
        return this.$route.name === 'PiracyEvidencePublic'
      },
      speechLabel() {
        if (this.speechState === 'speaking') return '暂停播报'
        if (this.speechState === 'paused') return '继续播报'
        return '语音播报'
      },
      speechIcon() {
        if (this.speechState === 'speaking') return 'pause'
        if (this.speechState === 'paused') return 'play'
        return 'volume-up'
      },
      // 大图预览使用同一份图集：点开任意一张后可用左右箭头／键盘在证据间切换
      evidencePreviewList() {
        return this.evidenceList.map((item) => item.full || item.src)
      },
    },
    mounted() {
      this.applySeoMeta()
      // 捕获阶段监听：无论页面自身滚动还是被后台布局的容器滚动，都能收到事件
      document.addEventListener('scroll', this.handlePageScroll, { passive: true, capture: true })
      window.addEventListener('resize', this.measureNavGutter)
      this.$nextTick(() => {
        this.measureNavGutter()
        this.handlePageScroll()
      })
    },
    beforeDestroy() {
      this.stopSpeech()
      document.removeEventListener('scroll', this.handlePageScroll, { capture: true })
      if (this.scrollRaf) cancelAnimationFrame(this.scrollRaf)
      window.removeEventListener('resize', this.measureNavGutter)
    },
    methods: {
      // 量出锚点条左侧到视口左缘的距离（容器居中留白），供吸顶全屏时做像素补偿。
      // 不用 100vw：它包含纵向滚动条宽度，Windows 上会撑出横向滚动条。
      measureNavGutter() {
        const nav = this.$refs.sectionNav
        if (!nav || !nav.parentElement) return
        const parent = nav.parentElement
        const parentRect = parent.getBoundingClientRect()
        const paddingLeft = parseFloat(getComputedStyle(parent).paddingLeft) || 0
        // bleed：容器内边距宽度。吸顶时用它做负外边距，把锚点条推出父容器的左右留白，
        //        宽度随之补 2×bleed，正好铺满视口（用 clientWidth 口径，不含滚动条）
        const bleed = Math.max(parentRect.left + paddingLeft, 0)
        // gutter：正文内容列的左缘。吸顶后用它作左内边距，让 tab 与下方卡片起点对齐。
        //         取同级 .detail-card 作基准：它与锚点条共用同一套「宽度 + 居中」规则，
        //         且不受锚点条吸顶后的负外边距影响
        const anchorEl = parent.querySelector('.detail-card') || nav
        const gutter = Math.max(anchorEl.getBoundingClientRect().left, 0)
        nav.style.setProperty('--nav-bleed', `${bleed}px`)
        nav.style.setProperty('--nav-gutter', `${gutter}px`)
      },
      // 滚动回调：合并进一次 rAF，避免每帧重复读写布局
      handlePageScroll() {
        if (this.scrollRaf) return
        this.scrollRaf = requestAnimationFrame(() => {
          this.scrollRaf = 0
          this.updateNavStuck()
          this.updateActiveSection()
        })
      },
      // 锚点条吸顶判定：sticky 生效后其顶边与视口顶边重合
      updateNavStuck() {
        const nav = this.$refs.sectionNav
        if (!nav) return
        const stuck = nav.getBoundingClientRect().top <= 0 && window.scrollY > 0
        if (stuck !== this.navStuck) this.navStuck = stuck
      },
      // 锚点在哪，就高亮哪个 tab：取「顶部已越过吸顶条」的最后一个章节
      updateActiveSection() {
        const threshold = 80 // 吸顶条高度 + 余量
        let current = this.sectionNav[0].id
        for (let i = 0; i < this.sectionNav.length; i += 1) {
          const el = document.getElementById(this.sectionNav[i].id)
          if (!el) continue
          if (el.getBoundingClientRect().top - threshold <= 0) {
            current = this.sectionNav[i].id
          } else {
            break
          }
        }
        // 滚到底部时最后一节往往顶不到阈值，直接高亮最后一节
        const doc = document.documentElement
        if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
          current = this.sectionNav[this.sectionNav.length - 1].id
        }
        if (current !== this.activeSection) this.activeSection = current
      },
      // 语音播报：用浏览器内置的语音合成读正文，不想看的人可以听
      buildSpeechText() {
        const plain = this.articleParagraphs.map((item) => item.replace(/<[^>]+>/g, '')).join('\n')
        return '关于付费版本的盗版、抄袭，与一次不得不说的维权。' + plain
      },
      toggleSpeech() {
        if (!this.speechSupported) return
        const synth = window.speechSynthesis
        if (this.speechState === 'speaking') {
          synth.pause()
          this.speechState = 'paused'
          return
        }
        if (this.speechState === 'paused') {
          synth.resume()
          this.speechState = 'speaking'
          return
        }
        synth.cancel()
        const utterance = new SpeechSynthesisUtterance(this.buildSpeechText())
        utterance.lang = 'zh-CN'
        utterance.rate = 1
        utterance.onend = () => {
          this.speechState = 'idle'
        }
        utterance.onerror = () => {
          this.speechState = 'idle'
        }
        synth.speak(utterance)
        this.speechState = 'speaking'
      },
      stopSpeech() {
        if (this.speechSupported) window.speechSynthesis.cancel()
        this.speechState = 'idle'
      },

      // 锚点直达：不写 href="#xxx"，避免与 hash 路由冲突；
      // 统一走 scrollIntoView，容器的滚动行为由浏览器处理
      goSection(id) {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      },
      // 当前证据在预览图集中的位置，保证点开的是这一张而不是第一张
      previewIndexOf(item) {
        const index = this.evidenceList.findIndex((i) => i.id === item.id)
        return index < 0 ? 0 : index
      },
      // 证据图加载失败时可在原位点击重试：重试次数递增会同时改 key 与 URL 参数，
      // 既强制重建 el-image，也绕开浏览器对失败响应的缓存
      evidenceImageSrc(item) {
        const retry = this.imageRetryCount[item.id] || 0
        if (!retry) return item.src
        const url = typeof item.src === 'string' ? item.src : ''
        const sep = url.includes('?') ? '&' : '?'
        return `${url}${sep}retry=${retry}`
      },
      handleEvidenceImageLoad(id) {
        if (this.imageErrors[id]) this.$set(this.imageErrors, id, false)
      },
      handleEvidenceImageError(id) {
        // 首次失败自动重载一次（换 key 与 URL 参数，绕开浏览器对失败响应的缓存）；
        // 再失败才显示「点击重新加载」，避免网络抖动时让用户看到破损占位
        if (!this.imageAutoRetried[id]) {
          this.$set(this.imageAutoRetried, id, true)
          this.$set(this.imageRetryCount, id, (this.imageRetryCount[id] || 0) + 1)
          return
        }
        this.$set(this.imageErrors, id, true)
      },
      reloadEvidenceImage(id) {
        this.$set(this.imageErrors, id, false)
        this.$set(this.imageRetryCount, id, (this.imageRetryCount[id] || 0) + 1)
      },
      // SPA 默认沿用站点标题，这里按页面改写 title/description/keywords，
      // 便于分享卡片与支持 JS 渲染的搜索引擎（Google/Bing）识别本页主题
      applySeoMeta() {
        const seo = {
          title: 'wit-ui 抄袭维权取证｜某某公司 xxx 万中标某项目',
          description:
            'wit-ui（运营方：某某公司）被指将我司付费软件 Vue Shop Vite 破解、把 vab 前缀换成 wit 后冒充自研，并以 xx元中标某项目。本页汇总 41 组取证截图、平台处置结果与法律依据。',
          keywords: 'wit-ui,某某公司,某项目,wit-ui 抄袭,wit-ui 盗版,vue shop vite 破解,软件著作权侵权',
        }
        const upsert = (selector, create) => {
          let el = document.head.querySelector(selector)
          if (!el) {
            el = create()
            document.head.appendChild(el)
          }
          return el
        }
        document.title = seo.title
        upsert('meta[name="description"]', () => {
          const el = document.createElement('meta')
          el.setAttribute('name', 'description')
          return el
        }).setAttribute('content', seo.description)
        upsert('meta[name="keywords"]', () => {
          const el = document.createElement('meta')
          el.setAttribute('name', 'keywords')
          return el
        }).setAttribute('content', seo.keywords)
        upsert('meta[property="og:title"]', () => {
          const el = document.createElement('meta')
          el.setAttribute('property', 'og:title')
          return el
        }).setAttribute('content', seo.title)
      },
    },
    data() {
      return {
        speechSupported: typeof window !== 'undefined' && 'speechSynthesis' in window,
        speechState: 'idle', // idle | speaking | paused
        imageErrors: {}, // 证据图加载失败标记，按 id 记录
        imageAutoRetried: {}, // 已自动重载过的证据图，保证每张只自动重试一次
        imageRetryCount: {}, // 证据图重试次数，按 id 记录
        navStuck: false, // 锚点条是否已吸顶：吸顶后铺满视口宽度、去掉圆角
        activeSection: 'sec-process', // 当前所在章节：锚点在哪就高亮哪个 tab
        scrollRaf: 0, // 滚动回调的 rAF 句柄
        sectionNav: [
          { id: 'sec-process', label: '事发经过' },
          { id: 'sec-subject', label: '侵权主体' },
          { id: 'sec-units', label: '采购单位' },
          { id: 'sec-source', label: '技术同源' },
          { id: 'sec-report', label: '比对报告' },
          { id: 'sec-thanks', label: '平台处置' },
          { id: 'sec-xianyu', label: '闲鱼战线' },
          { id: 'sec-evidence', label: '证据截图' },
          { id: 'sec-legal', label: '法律责任' },
          { id: 'sec-timeline', label: '时间线' },
        ],
        articleParagraphs: [
          '这么多年来，为了让付费产品能卖出去，面对盗版软件，我们不得不睁一只眼闭一只眼，甚至给很多盗版商家付费让他们下架。从付费软件诞生的那一天起，我们累计发现至少上百次盗版、破解软件在第三方平台销售的问题，多发生在闲鱼、小红书、掘金、CSDN、Dcloud。其中 CSDN 、Dcloud 处理得比较快，提交证据就可以下架盗版；闲鱼和小红书就没有那么友好了，经常提示"证据不足"。',
          '在我们的不懈努力之下，在第三方平台终于下架了大量的盗版软件，但同时也受到了这些盗版商家的报复——他们眼看自己的盗版卖不出去，就开始免费分享出去，夹带自己的私货，加上自己的"授权服务"重新收费，更有甚者冒充我们的名义故意与其他开源作者制造对立，拉高踩低，对我们造成了更大的损失。于是为了产品继续卖得出去，我们只能忍气吞声，被迫加入一些防盗版措施，一切的一切都是拜两个杨某、谢某、徐某所赐。但这些代码会影响阅读，违背我们的初心，但为了活下去，我们只能如此。',
          '在我们维权的同时，我们发现不止我们一家的软件深受盗版的影响：帆软、JNPF、layuiadmin 等等各种付费软件，都在闲鱼上以 3-5 元的价格对外销售，要知道他们可是售价几千几万付出了巨大人力维护的项目。我发现这些比我们更知名的产品，面对盗版依旧无能为力。',
          `直到 2026 年，我们收到一封来自湖南的匿名举报信：${highlight(
            '我们 1399 元的产品，被人用 AI 修改后改名叫 wit-ui，听起来很熟悉，这个框架很多年前就因为盗版被我们警告了，我们也以为他知道错了，结果他所谓的wit-ui被以某某公司名义卖给某某部门，卖了 xxx 万。'
          )}`,
          '我们尝试与他们交涉。<s style="opacity:.55">我以为公司不知情，没想到他们知情且拒不承认</s><span style="font-size:12px;color:#909399">［备注：经核查系杨某个人行为，某某公司已与我方达成和解，故此条划线］</span>（一开始我们误认为这位杨某是公司负责人——不然他不敢以公司名义、如此大张旗鼓地在公开平台销售；后来才得知他只是一名普通员工，就特别离谱），杨某偷偷删掉了演示地址和相关服务以及推广文章，下架了购买页面。还好举报者给我们附上了地址，我们截图了一部分。一开始我们是不信的，打开一看，发现竟然是真的。',
          `我们继续深入了解后发现，${highlight(
            '这个盗版项目的发布者，竟然是我们长久以来免费帮助的一名网友。他在很多年前就已经在恒某昌信息技术有限公司入职时，就开始破解盗版我们的项目。很多年前，他以一个求学者的姿态，天天向我们的开发人员免费提问问题，QQ 问完微信问，我们对他毫无保留，结果在他学成之后，背后插刀。'
          )}更可笑的是，这个产品不止卖给了一个某某部门。我们已发现的机构有十几家。`,
          '在我们尝试沟通后，只获得了某眼科公司的回复，他们起码关注了这件事情，其余的我只能呵呵了。杨某以某某公司名义用我们的代码申请了软件著作权，并且获得了通过，卖给了这么多个某某部门，其实挺佩服的，正版软件好几年的总收入都没盗版一个项目赚的多。为防止不实指控，我们特意保留了很多未公开的证据。',
          `${highlight(
            '杨某未经我方任何同意，为“证明”卖给某某部门的代码不是我们的代码，直接混淆视听，私自在网站公开破解教程与授权接口，随后又关闭网站注销社交账号。'
          )}面对这么多证据仍然嘴硬不敢承认，${highlight(
            '不知道哪里找来的电话骚扰本人领导家人'
          )}，这件事继续扩大，其想坐牢的心也变得非常急切，其之前对外发布的文档、宣传全部照抄我公司付费项目，事情败露后，已删除了大多数文章，但我非常贴心的为他截图了，${highlight(
            '这些截图不足他罪证的万分之一'
          )}，本来拿着别人东西破解了，自己偷偷骗公司说是自己的，危害也不至于那么大，${highlight(
            '可他不，他想着把破解的产品瞒着公司卖给所有人'
          )}`,
          '他还不只是私下卖：在各种平台公开发文，把用我们代码改出来的项目当成自研成果展示，改得面目全非。我们的项目本身不算好看，但也没必要拿着别人的代码改成这样再拿去卖。他准备绕开我们公司、也绕开他自己所在的公司出售——我甚至怀疑，某某公司也被这名员工骗得不轻。',
          `${highlight(
            '更荒唐的是杨某：他并没有向我们付过任何费用，为了跟某某部门自圆其说，却拿着上家公司的购买记录来证明自己"买过"，其实费用他早就从上家公司报销出来了，如今还要反过来告我们造谣。他在网站上以某某公司名义发布作品，并以某某公司口吻，说要对我们发律师函，连夜把wit-ui.com服务器迁到香港，解除网址实名，我能看出来三年前那个无所畏惧的盗版犯罪分子，他这次真的知道怕了，可惜害怕的让他去销毁各种证据，而不是有勇气承认。'
          )}`,
          `直到今天才敢公开这些事情，是因为 AI 的发展一日千里，盗版和复刻别人的产品就显得更为简单和容易。${highlight(
            '我们今天已经不怕受到盗版的影响了，也不会再对盗版忍气吞声了，因为我们已经活不下去了。'
          )}`,
          '而在这之前，其罪证被揭穿后，杨某已经立即下架了所有演示地址和代码（截至发稿，wit-ui 官网 wit-ui.com 打开只剩「系统维护中」），并连夜覆盖仓库代码、连续几天提交，把提交历史洗成「正常迭代」的样子，同时抓紧时间开通 AI 编程会员，重写演示项目。',
          `${highlight(
            '被揭穿后，他一大早起床就删除微信号、删除收费页面——被揭穿的那一天，他可实在是太忙碌了，恐怕上班从来没有这么积极过。'
          )}`,
          `${highlight(
            '删库也不是从今天才开始。'
          )}Gitee 组织 wit-ui 的动态页显示：2025-04-14 一天之内，wit-pharm-app、qukansha、dhtml、ld、imgleduozy、hc-vue-element-plus-admin、docs 等仓库被成批删除；2026-12-07 再删 wit-ui/docs，同一天该组织动态出现「离开了（已删除仓库）」——连他自己的项目合作者也退出了。所谓「自研框架」的仓库一个接一个消失，人也在一个接一个地走；删库、关站、注销账号都改变不了已经发生的事，每一次删除的时间点我们都留了截图与时间戳（见图 40）。被揭穿后我们回访此前的仓库与文档地址，多个标签页统一变成「你所访问的页面不存在 (404)」（见图 41）——他删得很快，但我们截得更早。`,
          `${highlight(
            '他还连夜删掉了「本框架所集成的全部插件与依赖，均已获得正版授权／或来源于开源项目，许可合规、来源可溯，可放心用于商业项目」这类话术——他自己恐怕都不知道自己要写什么了。更离谱的是，他气急败坏地在自己 GitHub 上公开了破解、关闭付费软件授权接口的全过程，等于亲手自爆自己确实破解过别人的产品。'
          )}`,
          `${highlight(
            '他不去破解，怎么会知道别人有授权保护机制？他显然不知道，私自破解并公开别人的授权接口，已经涉嫌犯罪。他更不知道，之所以会加上这些授权代码，正是因为这些不法分子开源分享、二次售卖别人的劳动成果，不得已而为之。他在网上所谓的「重构」，其实就是删掉授权包、用 AI 改个 js 文件名和封装名，就成了自己的东西——边写这个维权网站，边想笑。'
          )}`,
          `${highlight(
            '他还私自把付费版本的授权密钥公开出来——把「vab 付费版资料填写」的授权邮件截图（含用户名与 VUE_APP_SECRET_KEY）原样放进公开仓库，等于把钥匙发给所有人，企图让别人公司一分钱都赚不到。'
          )}`,
          `${highlight(
            '其实我已经想好了接下来的剧本：过段时间风头过去，他会立刻上线一个 AI 写的新版本，证明自己从来没抄袭、破解、售卖过别人的代码，顺手覆盖掉所有提交记录与部署记录；涉事公司已与该员工的行为明确切割，并已与我方达成和解。'
          )}当然也可能无所谓，装都不装，反正钱已经到手了。我真觉得杨某的工资赚得太容易了——假装用别人的底层框架忽悠公司说是自研，然后可以拿出更多的工作时间干与工作无关的事情；后来又有了 AI，破解别人的项目也不需要亲自研究了。好事儿都让他占上了。`,
          `由于杨某加班熬夜销毁了证据，打死不认，我们为他贴心准备了镜像站快照备份，以及代码检测比对报告。${highlight(
            '杨某真是太节省了，卖个盗版都不舍得买个实名服务器'
          )}。${highlight('希望杨某今晚再加加班，全都用 AI 改完，继续销毁证据')}。改完以后，我再给你提供点新证据。`,
          '哈哈哈，走之前，有些话不吐不快，江湖路远，各位开源用户和付费用户珍重。',
          '都离职了，还要回来为杨某写这么个网站，真的挺累的。奉劝杨某：尽快坦白实情，不要嘴硬——破解了就说破解了，改了变量名拿给公司用了就用了，做个男人，不要连累公司，不要连累公司的客户；把这些年所有的违法所得，全部捐给红十字会。',
          '如果你继续死鸭子嘴硬、打击报复、开盒他人，以你的技术水平，很难知道我们手上还掌握了你多少犯罪证据。最后的最后，希望你提升一下技术水平——你改的盗版给人家某某部门写的那些项目，兼容性实在是太差，真的没眼看；以后真要抄，就抄得好一点，太丑了，我都替你臊得慌。',
        ],
        unitTotal: 12,
        unitList: [
          { name: '某某部门（共 11 家）', source: '某某采购网中标公告（xx元）／wit-ui 官网客户墙' },
          { name: '某眼科公司', source: '沟通回复（唯一作出回复的机构）' },
        ],
        evidenceList: [
          {
            id: 5,
            title: '图 5 · 盗版破解者小号自述改动代码',
            desc: '"没有关系，他们的代码我从头到尾改了一遍""90% 都是自己改过的"。',
            src: require('@/assets/evidence/5.jpg'),
          },
          {
            id: 6,
            tall: true,
            title: '图 6 · 盗版破解者小号对源码来源的答复',
            desc: '先称"我也是别人发给我的"，被追问后改口"破解版 到处都有""咸鱼买的""网友发的"——即承认并非自正规渠道购买。',
            src: require('@/assets/evidence/thumb/6.jpg'),
            full: require('@/assets/evidence/6.jpg'),
          },
          {
            id: 7,
            tall: true,
            title: '图 7 · 破解手法',
            desc: '"打包，注释掉这个插件就可以打包了""它的防盗确实简单了点"；并称破解点"大大小小 10 几个地方"。',
            src: require('@/assets/evidence/7.jpg'),
          },
          {
            id: 8,
            tall: true,
            title: '图 8 · 破解讨论记录（与图 7 同源的另一份截图）',
            desc: '同一段对话另行留存的一份记录，内容与图 7 一致，用于固定取证时间与发送方。',
            src: require('@/assets/evidence/8.jpg'),
          },
          {
            id: 9,
            tall: true,
            title: '图 9 · 群内传播破解版',
            desc: '直接给出 gitee.com/wit-ui 仓库地址并称"破解好了"，同时在掘金以"免费开源"名义发布并导流至 wit-ui（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/9.jpg'),
            full: require('@/assets/evidence/9.jpg'),
          },
          {
            id: 10,
            tall: true,
            title: '图 10 · 我方在群内的交涉与劝阻',
            desc: '2024-09-27，我们在对方所建的 wit-ui 群内明确劝阻：两三年间每个问题都无偿解答、还远程帮忙修复 electron 打包，对方"一早自己破解了自己用"我们并未追究，但建群分享付费版破解"真的影响到我们了"。',
            src: require('@/assets/evidence/thumb/10.jpg'),
            full: require('@/assets/evidence/10.jpg'),
          },
          {
            id: 12,
            tall: true,
            title: '图 12 · 购买协议中的授权与禁止条款',
            desc: '协议明确：可开发商业项目、不限域名与项目数量，但不得将源码或代码片段分享第三方、不得二次销售、不得二次转售或倒卖、不得开源，尤其不得"对授权的产品进行简单包装后声称为自己的产品"，否则收回授权并追究法律责任（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/12.jpg'),
            full: require('@/assets/evidence/12.jpg'),
          },
          {
            id: 13,
            tall: true,
            title: '图 13 · 长期答疑与 799 元购买记录',
            desc: '2022—2023 年间持续向我们的开发人员免费提问；期间以 799 元购买 PRO 版，并要求发票开给"恒昌（上海）信息技术有限公司"（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/13.jpg'),
            full: require('@/assets/evidence/13.jpg'),
          },
          {
            id: 14,
            title: '图 14 · wit-ui 声明（2026-12-08 节选）',
            desc: '将我方指控定性为"造谣"，称已完成证据保全、保留追究法律责任的权利，全文未回应代码来源。',
            src: require('@/assets/evidence/14.png'),
          },
          {
            id: 16,
            tall: true,
            title: '图 16 · 照抄付费版启动流程图',
            desc: 'wit_ui 公众号《启动流程》一文的流程图与我方开源仓库「功能地图」逐节点对应：routesWhiteList、hasToken、是否拥有权限（admin/roles/ability）、loginInterceptors、user/getUserInfo、user/setVirtualRoles、acl.setFull／setRole／setAbility、routes.setRoutes——节点文案、判断顺序、分支与回到「访问页面」的闭环全部一致，仅换了水印，被发现后立马在github用ai重新生成了一张，可累坏了。',
            src: require('@/assets/evidence/thumb/16.jpg'),
            full: require('@/assets/evidence/16.jpg'),
          },
          {
            id: 17,
            tall: true,
            title: '图 17 · 照搬付费版代码生成器的配套文档',
            desc: '《安装说明》逐条照搬我方付费版文档的开发环境清单：node 版本、Chinese 语言包、element-plus-helper（快速生成语法糖模板）、ESLint、stylelint、Vue - Official、Auto Import、Auto Close Tag、Auto Rename Tag、Import Cost、Git History，顺序与「必须／推荐／可不安装」标注全部对应，并直接贴出 gitee.com/wit-ui 仓库地址。',
            src: require('@/assets/evidence/thumb/17.jpg'),
            full: require('@/assets/evidence/17.jpg'),
          },
          {
            id: 18,
            tall: true,
            title: '图 18 · 换前缀冒充自有项目',
            desc: 'witPlayer（对应我方基于 xgplayer 的视频播放器组件）、witDeepseek（对应我方 DeepSeek AI 对话弹框组件）、witEditor（AI 富文本组件）、微前端架构与大屏设计器，连「P2P 加速、AI 去水印、AI 画面搜索、打字机效果、双向数据绑定」的能力描述都照搬，只把 vab 前缀改成 wit 前缀（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/18.jpg'),
            full: require('@/assets/evidence/18.jpg'),
          },
          {
            id: 19,
            tall: true,
            title: '图 19 · 目录结构、配置项与文档整体照抄',
            desc: 'wit-ui 官网公开文档《Wit-ui大型系统微前端架构-多端 Vue3+Pinia+Vite+TS+Element-plus》的代码目录与我方付费版逐行一致：src/api、src/config（cli.config／net.config／setting.config／theme.config 同名同位）、src/components（原「所有 vab 组件」写作「所有 wit 组件」）、src/layouts、src/store、src/utils、public/static、mock；配置字段与注释同样对应，连「启动流程」「常用正则校验（validate.ts）」两章一并照搬（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/19.jpg'),
            full: require('@/assets/evidence/19.jpg'),
          },
          {
            id: 20,
            tall: true,
            title: '图 20 · 在 CSDN 以「原创」身份发布（2025-09-23）',
            desc: '《Wit-ui 大型系统多端 模块化微前端架构 完全解耦、独立部署、不受前端技术框架限制》，署名「wit-ui」（码龄 18 年），阅读 1.2k、收藏 25、10 赞，标签 wit-ui架构／javascript／vscode。',
            src: require('@/assets/evidence/thumb/20.jpg'),
            full: require('@/assets/evidence/20.jpg'),
          },
          {
            id: 21,
            tall: true,
            title: '图 21 · CSDN 博客主页：12 篇「原创」全是 wit 前缀组件',
            desc: '1306243098的博客，IP 属地湖南省、等级 Lv2、访问 5474；文章列表含 witPlayer 播放器、witBarChart／witBallSuspension／witBall／witAreaChart 大屏组件、witContextMenu 右键菜单、wTable 虚拟滚动 30w 行、《智能AI聊天组件——witAiChat详解 仿狼deepseek对话效果》，与我方付费版组件逐一对应，只换前缀（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/21.jpg'),
            full: require('@/assets/evidence/21.jpg'),
          },
          {
            id: 22,
            tall: true,
            title: '图 22 · 同一篇文章搬进 CSDN「AI 编程社区」',
            desc: 'aicoding.csdn.net《智能AI聊天组件——witAiChat详解 仿照deepseek 对话效果》，作者 i306243089，2026-01-05 15:11:40，290 浏览；页面正中挂着「欢迎商务合作咨询」的招揽牌，对外公开接商用项目。',
            src: require('@/assets/evidence/thumb/22.jpg'),
            full: require('@/assets/evidence/22.jpg'),
          },
          {
            id: 23,
            tall: true,
            title: '图 23 · CSDN「开发者社区」同步铺文',
            desc: 'devpress.csdn.net 文章列表：witTable 后台管理系统表格组件、witAiChat AI 对话框组件，标签 #javascript #vscode #前端框架 #ui——同一套代码换皮后在 CSDN 系三个入口反复发布。',
            src: require('@/assets/evidence/thumb/23.jpg'),
            full: require('@/assets/evidence/23.jpg'),
          },
          {
            id: 24,
            title: '图 24 · 它的「代码生成器」依赖的是我方的插件',
            desc: 'VS Code 扩展市场的 Element Plus Helper，发布者 vabjs，安装量 22,266（搜索列表显示 22K，全国累计使用已超两万），五星评价；说明页写明「适用于 Vue Admin Plus、Vue Shop Vite 等基于 element-plus 开发的项目」，用法是「在 vue 文件中输入 vab- 快速生成模板」。它照着文档把这个插件装进开发环境、当成自己的配套工具，却不知道插件本身就是我方资产，插件里也内置了版权信息。',
            src: require('@/assets/evidence/thumb/24.jpg'),
            full: require('@/assets/evidence/24.png'),
          },
          {
            id: 25,
            tall: true,
            title: '图 25 · 在知乎发布盗版内容被平台封号',
            desc: '账号「知乎用户FTkr9C」（IP 湖南）发布《【Wit-ui 微前端架构】AI播放器组件：witPlayer，支持 P2P 加速；支持 AI 动态去……》，主页被平台挂出「由于违反知乎用户信息管理规范，该用户暂时处于改名状态」；所发内容仍是我方组件的宣传文案（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/25.jpg'),
            full: require('@/assets/evidence/25.jpg'),
          },
          {
            id: 26,
            tall: true,
            title: '图 26 · DCloud 插件市场：举报后两日内下架',
            desc: '2024-09-23 提交举报，09-25 17:48 工作人员回复「我同事说下架处理了」「有引导用户到站外交易，这一条直接就可以下架了。侵权还得认定流程慢」；19:31 我方致谢。涉事插件页 ext.dcloud.net.cn/plugin?id=20344 已不可用（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/26.jpg'),
            full: require('@/assets/evidence/26.jpg'),
          },
          {
            id: 27,
            title: '图 27 · 码云（Gitee）：每次举报都有书面回执',
            desc: '邮箱里成排的「Gitee | 用户举报处理结果」「Gitee | 仓库举报处理结果」，逐封对应我方提交的侵权举报（含 2022-12-12 集中处理的一批），另有 2023-01-10「Gitee | 帐号异常登录告警」；平台受理、核查、处置，盗版仓库随之清理。',
            src: require('@/assets/evidence/thumb/27.jpg'),
            full: require('@/assets/evidence/27.png'),
          },
          {
            id: 28,
            tall: true,
            title: '图 28 · 举报信原文（2024-09-23）',
            desc: 'wit-ui 将我公司付费软件 Vue Shop Vite 破解、替换 class 类名后直接宣称是自己公司的产品，并修改付款码、假借开源 uniapp 名义收费；盗版地址 demo.wit-ui.com/wit-admin/#/partner——「证据非常明显，他甚至连购买链接都没改全，最后还是跳转到了我们产品的购买页」；手法隐蔽：不在插件市场直接上传插件，而是通过 README 外链把流量引到盗版项目（长图，点击查看完整内容）',
            src: require('@/assets/evidence/thumb/28.jpg'),
            full: require('@/assets/evidence/28.jpg'),
          },
          {
            id: 29,
            title: '图 29 · 闲鱼店铺一：在售 53 件、评价 52 条',
            desc: '鱼小铺 L2，货架上同时挂着 .NET JNPF v5.2.7 低代码平台、挂号系统（SpringBoot + Vue + MySQL）、Java 图书管理系统，标价 2.58－5.58 元——不止倒卖我们一家的产品。',
            src: require('@/assets/evidence/thumb/29.jpg'),
            full: require('@/assets/evidence/29.jpg'),
          },
          {
            id: 30,
            title: '图 30 · 闲鱼店铺二：累计评价 1231 条',
            desc: '鱼小铺 L4、242 粉丝，自称「7 年 web 前端开发工程师」；在售 53 件，Java 版 ERP 系统与工程项目管理系统标价 25.80 元、48.80 元。',
            src: require('@/assets/evidence/thumb/30.jpg'),
            full: require('@/assets/evidence/30.jpg'),
          },
          {
            id: 31,
            title: '图 31 · 闲鱼店铺三：在售 58 件、评价 741 条',
            desc: 'IP 重庆，JNPF v5.2.7 .NET 版标着「热销第 2 名」12.80 元一套，另有 39.90 元的 Java 版 ERP；这些账号最终多为注销或清空商品。',
            src: require('@/assets/evidence/thumb/31.jpg'),
            full: require('@/assets/evidence/31.jpg'),
          },
          {
            id: 32,
            wide: true,
            title: '图 32 · 演示站已下架：wit-ui.com 只剩「系统维护中」',
            desc: '罪证被揭穿后，杨某立即下架全部演示地址与代码。2026-12-09 访问 wit-ui.com，页面仅剩「系统维护中」四字，原有产品演示、客户墙、购买入口、授权接口页面全部消失。不过没关系，我们贴心地为他准备了快照镜像站，原站删了、服务器迁了，快照还在：',
            link: {
              href: 'https://wit-ui-fanzuizhengjuliucun.vuejs-core.cn/',
              text: 'wit-ui-fanzuizhengjuliucun.vuejs-core.cn',
              suffix: '（宽幅截图，点击查看原图）',
            },
            src: require('@/assets/evidence/thumb/32.jpg'),
            full: require('@/assets/evidence/32.png'),
          },
          {
            id: 33,
            title: '图 33 · 51CTO 博客：把改丑后的后台模板宣传成自研框架',
            desc: 'blog.51cto.com/u_92655/14501498《Wit-ui大型系统微前端架构-多端》，标题下标注 Vue3+Pinia+Vite+TS+Element-plus 与官网／文档／演示站入口；正文 witTable 组件说明写「减少 90% 的重复工作」，配图为红框标出的左侧菜单与列表页，与我方后台模板的目录结构和交互一一对应（点击查看原图）',
            src: require('@/assets/evidence/thumb/33.jpg'),
            full: require('@/assets/evidence/33.jpg'),
          },
          {
            id: 34,
            title: '图 34 · 被揭穿后连夜覆盖仓库：连续几天提交「更新站点文档与首页内容」',
            desc: '仓库 Commits 页面（分支 main）：2026-12-07 前后连续提交，作者 yangpu，提交信息「docs: 更新站点文档与首页内容」，构建 6/6 通过——杨某被揭穿后连夜覆盖仓库代码、连续几天刷提交，试图把历史洗成正常迭代（屏幕翻拍，点击查看原图）',
            src: require('@/assets/evidence/thumb/34.jpg'),
            full: require('@/assets/evidence/34.jpg'),
          },
          {
            id: 35,
            title: '图 35 · 被揭穿后删除收费页面与作者微信号',
            desc: '仓库 commit 0fb1cdb（提交信息「feat: homepage statement modal with evidence」，23 files changed）：AsideSponsors.vue 中红框标出的两行被删除——第 4 行 href="https://www.wit-ui.com/pricing.html"（收费页入口）与第 9 行「作者微信：wit-ui」。罪证被揭穿后，他一大早起床的第一件事就是删微信号、删收费页面（点击查看原图）',
            src: require('@/assets/evidence/thumb/35.jpg'),
            full: require('@/assets/evidence/35.png'),
          },
          {
            id: 36,
            title: '图 36 · 连夜删除「可放心用于商业项目」的授权声明',
            desc: 'HomeSponsors.vue 中被整块删除的 license-statement：原第 3–27 行「<span class="license-text">本框架所集成的全部插件与依赖，均已获得正版授权，或来源于开源项目，许可合规、来源可溯，可放心用于商业项目。</span>」。一边号称全部正版授权、可放心商用，一边连夜把这套说辞删干净——他自己恐怕都不知道自己要写什么了（点击查看原图）',
            src: require('@/assets/evidence/thumb/36.jpg'),
            full: require('@/assets/evidence/36.png'),
            text: true,
          },
          {
            id: 37,
            title: '图 37 · 在自家 GitHub 公开破解关闭付费软件授权接口的全过程',
            desc: '涉事员工仓库 docs 页面新增 evidence 目录的 diff：自行写入「证据8：卖方源码 vab.ts 实拍——通过 Unicode 转义隐藏环境变量与密钥字段名（\\u0064\\u0065… 写法），密钥长度不足 50 位即每 50 毫秒清空缓存并强制刷新页面，并植入 blockFn 反调试函数（无限 debugger）阻止购买者审查代码」「证据9：vue-shop-vite-icon.es.js 内部同样使用 Unicode 转义隐藏环境变量与密钥字段名，并植入密钥校验与 location.reload() 强制刷新逻辑」「证据10：代码中存在的远程校验逻辑——打包过程向其云端服务器上传密钥、用户名、域名、项目名等信息并接受远程校验，离开其服务器授权项目即无法构建」。为取消举报，杨某把自己如何破解、关闭付费软件授权接口的全过程原样公开在自己的 GitHub 上，等于亲手自爆确实破解过别人的产品（点击查看原图）',
            src: require('@/assets/evidence/thumb/37.jpg'),
            full: require('@/assets/evidence/37.jpg'),
            text: true,
          },
          {
            id: 38,
            title: '图 38 · 私自公开付费版授权密钥，企图让厂商一分钱都赚不到',
            desc: '涉事员工仓库 public/evidence/secret-key-email.png：一封「回复：回复：vab 付费版资料填写」的授权邮件截图——发件人 fanhuihu1998@126.com，收件人 1260121619@qq.com，正文列出「用户名：i240121619」与「plus 密钥：VUE_APP_SECRET_KEY=Xz0RykQCAI74JBIY…」。他把自己付费版的授权密钥原样公开在仓库里，等于给所有人配了一把免费钥匙，企图让别人公司一分钱都赚不到（点击查看原图）',
            src: require('@/assets/evidence/thumb/38.jpg'),
            full: require('@/assets/evidence/38.png'),
            text: true,
          },
          {
            id: 39,
            title: '图 39 · 官网自称「10w 级企业内部系统前端架构，几十个知名企业中后台实践」',
            desc: 'wit-ui 官网首页红框原话：「10w 级企业内部系统前端架构，几十个知名企业中后台实践，2026 年最新前端架构让开发效率提升 8~10 倍。」而同一页底部的黄色声明写的是「本项目仅提供架构思路参考与学习交流，不提供任何源码分享、下载或商用授权」——一边宣称几十个知名企业都在用，一边声明不提供任何源码与商用授权，那卖进某某部门的那几十套系统，究竟是从哪里来的（点击查看原图）',
            src: require('@/assets/evidence/thumb/39.jpg'),
            full: require('@/assets/evidence/39.png'),
            text: true,
          },
          {
            id: 40,
            title: '图 40 · 持续删库跑路：一天删掉 7 个仓库，合作者退出组织',
            desc: 'Gitee 组织 wit-ui 的动态页：2025-04-14 一天之内批量删除 wit-pharm-app、qukansha、dhtml、ld、imgleduozy、hc-vue-element-plus-admin、docs 等仓库（同日还新建了 wit-pharm-app 并推送 master，建完即删）；2026-06-21 新建 wit-app-flutter；2026-12-07 再次删除 wit-ui/docs，同页出现「离开了（已删除仓库）」——组织成员退出。删一个仓库只要点一次按钮，把我方代码从他自己的历史里删掉却做不到：每一次删除的时间点、操作记录与合作者退出的痕迹，我方均已存证（点击查看原图）',
            src: require('@/assets/evidence/thumb/40.jpg'),
            full: require('@/assets/evidence/40.png'),
          },
          {
            id: 41,
            title: '图 41 · 被揭穿后连仓库带文档一起删：多个 Gitee 地址统一变成 404',
            desc: '同一时间逐一打开此前可正常访问的多个 Gitee 仓库与文档地址：标签页标题全部变成「你所访问的页面不存在 (404)」，页面正文统一显示「你所访问的页面不存在！资源不存在或者没有访问权限，点击这里返回首页」，另一个标签页直接报「隐私错误」。宣传文章可以下架、仓库可以删除、站点可以关停，但「删除」这个动作本身发生在被揭穿之后——连同前面图 34、图 40，构成「连夜覆盖提交 → 批量删库 → 关站删号」的完整链条：他删得很快，我们截得更早（点击查看原图）',
            src: require('@/assets/evidence/thumb/41.jpg'),
            full: require('@/assets/evidence/41.png'),
          },
        ],
        legalList: [
          {
            type: '民事赔偿',
            act: '未经许可故意避开或者破坏技术措施，公开破解方法与可用授权接口',
            basis:
              '《著作权法》第 53 条第（六）项、第 54 条；《反不正当竞争法》关于商业秘密与网络不正当竞争的规定；《民法典》第 1165 条、第 1169 条',
            result:
              '停止侵害、删除教程与接口页面、消除影响、赔礼道歉；赔偿按权利人实际损失或侵权获利计算，故意且情节严重的可判 1—5 倍惩罚性赔偿，法定赔偿上限 500 万元；提供破解工具与方法的，与直接实施者承担连带责任',
          },
          {
            type: '行政处罚',
            act: '公开传播破解教程、提供绕过授权的接口与工具',
            basis: '《著作权法》第 53 条；《计算机软件保护条例》第 24 条',
            result:
              '责令停止侵权、予以警告；没收违法所得，没收并销毁侵权复制品及主要用于制作侵权复制品的材料、工具、设备；违法经营额 5 万元以上的，可并处 1—5 倍罚款；无经营额或难以计算的，可并处 25 万元以下罚款',
          },
          {
            type: '刑事追责',
            act: '以营利为目的复制发行并破坏技术措施；披露授权接口、密钥等商业秘密；提供破解程序与工具',
            basis: '《刑法》第 217 条（侵犯著作权罪）、第 219 条（侵犯商业秘密罪）、第 285 条第 2 款与第 3 款、第 286 条',
            result:
              '侵犯著作权罪、侵犯商业秘密罪：情节严重处 3 年以下有期徒刑或拘役并处罚金，情节特别严重处 3—10 年并处罚金；提供侵入、非法控制计算机信息系统程序、工具罪：情节严重处 3 年以下——该罪不以营利为目的为前提',
          },
          {
            type: '采购使用方',
            act: '明知是侵权复制品仍采购、部署、使用',
            basis: '《计算机软件保护条例》第 30 条；《著作权法》第 53 条',
            result:
              '不知道且无合理理由知道的，不承担赔偿责任，但应当停止使用并销毁该复制品；明知或应知仍使用的，承担停止使用、销毁复制品并赔偿损失的责任。公立机构还将同时面临采购合规与审计层面的追责',
          },
        ],
        legalNotes: [
          `${highlight(
            '“免费公开”不是免责理由。'
          )}《刑法》第 285 条第 2 款、第 3 款并不以营利为目的作为前提，公开破解教程、提供破解工具本身即可入罪；以“开源”“技术分享”的名义发布，只影响量刑情节，不改变行为的违法性。`,
          `${highlight(
            '“只写教程、只给链接”同样要担责。'
          )}提供破解步骤、绕过授权的具体方法、可直接使用的接口地址，属于帮助侵权，可判令与直接实施者承担连带责任。`,
          `${highlight(
            '公开授权接口的后果比售卖破解版更重。'
          )}售卖是复制发行，公开接口是向不特定公众永久开放鉴权后门；若接口签名规则、密钥、白名单机制构成商业秘密，公开行为本身即构成披露，无需证明对方获利。`,
          `${highlight(
            '删除不等于免责。'
          )}侵权行为在公开的那一刻即已完成，事后删除只影响赔偿数额的认定，不影响责任成立；网页快照、搜索引擎缓存、第三方转载与访问日志，均可作为持续侵权的证据。`,
        ],
        legalFooter:
          '上述教程页面、接口文档与访问记录，我方在发现当日已通过网页快照、时间戳与第三方存证方式固定。双方已就相关争议达成和解，本页仅作事实留档与技术比对记录。',
        timelineList: [
          {
            timestamp: '2018 年前后',
            title: '产品对外授权',
            desc: '前端框架对外售价 799–1399 元，杨某从未购买任何授权，源码渠道大概率是从上家入职公司 恒某昌信息技术有限公司 偷盗所得 或按他聊天截图所说为咸鱼购得。',
          },
          {
            timestamp: '2023-2024',
            title: '杨某在群内公开破解与传播',
            desc: '盗版破解者小号直接给出 gitee.com/wit-ui 仓库并称"破解好了"；讨论中称"注释掉这个插件就可以打包了""它的防盗确实简单了点"，破解点"大大小小 10 几个地方"；同期在掘金以"免费开源"名义发布并导流至 wit-ui。',
          },
          {
            timestamp: '2025-12-23',
            title: '某某部门项目中标',
            desc: '中国政府采购网公示：某某公司以 xx元中标某项目。',
          },
          {
            timestamp: '2026-10-05',
            title: '完成系统比对取证',
            desc: '对盗版系统与正版系统逐模块比对并截图留证，盗版系统登录身份显示为"某某公司管理员"。',
          },
          {
            timestamp: '2026-12-08',
            title: 'wit-ui 发布声明',
            desc: 'wit-ui 发布声明，将我方指控定性为"造谣"，称已完成证据保全并保留追究法律责任的权利，全文未回应代码来源；同期未经我方同意，在自有网站公开破解教程与授权接口。',
          },
          {
            timestamp: '2026-12-09',
            title: '交涉无果',
            desc: '经核查系杨某个人行为，其删除演示地址与相关服务，并以不明来源电话骚扰我方人员的领导与家人；涉事公司已与我方达成和解；仅某眼科公司作出回复。',
          },
          {
            timestamp: '2026-12-12',
            title: '涉事企业初步查实',
            desc: '涉事企业完成初步核查：该员工确实存在未经公司同意、以公司名义对外销售的实际行为——所售标的既包括使用破解版产品对外销售的 Vue Shop Vite 基础框架，也包括公司业务本身；相关行为系其个人越权实施，与本文披露的破解、改名与对外售卖事实相互印证。',
          },
          {
            timestamp: '2026-12-17',
            title: '两家公司达成和解，向乙方合作伙伴澄清',
            desc: '两家公司已就相关争议达成和解，并证实问题出在杨某个人：未经公司同意、以公司名义对外销售及破解改名等行为均系其个人越权实施，与公司无关。我方将据此向乙方合作伙伴作出澄清，避免事实被误读或扩大化。',
          },
        ],
      }
    },
  }
</script>

<style lang="scss" scoped>
  .piracy-evidence-container {
    /* 顶部标题卡与下方统计卡之间收一点，页面首屏更紧凑 */
    ::v-deep .page-header {
      margin-bottom: 14px;
    }

    &.is-standalone {
      min-height: 100vh;
      padding: 20px;
      background-color: #f5f7fa;

      /* 对外公开页没有侧边栏，宽屏下限制内容宽度并居中，避免卡片被拉伸 */
      > * {
        max-width: 1200px;
        margin-right: auto;
        margin-left: auto;
      }

      /* 锚点条吸顶后横贯视口、去掉圆角；左右内边距按 --nav-gutter 补偿居中留白，
         使 tab 的水平位置与吸顶前逐像素一致（不跟着左移到屏幕边缘） */
      > .section-nav.is-stuck {
        max-width: none;
        width: calc(100% + var(--nav-bleed, 0px) * 2);
        margin-right: calc(var(--nav-bleed, 0px) * -1);
        margin-left: calc(var(--nav-bleed, 0px) * -1);
        padding-right: calc(var(--nav-gutter, 0px) + var(--nav-pad-x, 14px));
        padding-left: calc(var(--nav-gutter, 0px) + var(--nav-pad-x, 14px));
        border-right: 0;
        border-left: 0;
        border-radius: 0;
      }
    }

    /* 顶部头图、锚点条与下方卡片统一几何：同样的宽度、同样的左右居中，避免出现「顶部窄一截」 */
    > .case-hero,
    > .section-nav,
    > .refresh-hint,
    > .key-alert,
    > .detail-card {
      box-sizing: border-box;
      width: 100%;
      max-width: 1200px;
      margin-right: auto;
      margin-left: auto;
    }

    > .detail-card {
      /* 吸顶导航高度约 48px，跳转后给标题留出空隙 */
      scroll-margin-top: 68px;
    }

    .case-hero {
      position: relative;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-end;
      justify-content: space-between;
      box-sizing: border-box;
      width: 100%;
      gap: 14px 28px;
      padding: 18px 22px;
      margin-bottom: 14px;
      overflow: hidden;
      color: #fff;
      background: linear-gradient(135deg, #0f172a 0%, #1b2437 52%, #232f45 100%);
      border-radius: 12px;

      /* 左侧红色警示条：一眼看出这是维权页而不是产品宣传页 */
      &::before {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 4px;
        content: '';
        background: linear-gradient(180deg, #f04438 0%, #b42318 100%);
      }

      /* 右上角一层极淡的红色光晕，压住深色的沉闷，但不抢正文 */
      &::after {
        position: absolute;
        top: -70%;
        right: -8%;
        width: 480px;
        height: 300px;
        pointer-events: none;
        content: '';
        background: radial-gradient(closest-side, rgba(240, 68, 56, 0.2), transparent 100%);
      }
    }

    .hero-main {
      position: relative;
      z-index: 1;
      flex: 1 1 340px;
      min-width: 0;
    }

    .hero-kicker {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 600;
      color: #94a3b8;
      letter-spacing: 0.1em;
    }

    .hero-dot {
      width: 6px;
      height: 6px;
      background-color: #f04438;
      border-radius: 50%;
      box-shadow: 0 0 0 3px rgba(240, 68, 56, 0.18);
    }

    .hero-title {
      margin: 8px 0 6px;
      font-size: 22px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: 0.02em;
    }

    .hero-desc {
      max-width: 560px;
      margin: 0;
      font-size: 13px;
      line-height: 1.65;
      color: #cbd5e1;
    }

    .hero-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 16px;
      margin-top: 10px;
      font-size: 12px;
      color: #8b9bb4;
    }

    .hero-facts {
      position: relative;
      z-index: 1;
      display: grid;
      flex: 0 0 auto;
      grid-template-columns: repeat(2, minmax(0, auto));
      gap: 10px 28px;
      align-content: center;
    }

    .hero-fact {
      min-width: 86px;

      b {
        display: block;
        font-size: 17px;
        font-weight: 700;
        line-height: 1.3;
        color: #fff;
      }

      span {
        font-size: 11px;
        color: #93a4bd;
      }
    }

    /* 锚点条固定在顶部：滚动到任何位置都能直达各章节 */
    .section-nav {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      box-sizing: border-box;
      width: 100%;
      --nav-pad-x: 14px;
      padding: 12px var(--nav-pad-x);
      margin-bottom: 12px;
      background-color: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid #ebeef5;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.06);

      /* 电脑端：左右内边距归零，tab 的左缘与下方卡片（同为 1200 宽居中）的起点逐像素对齐 */
      @media (min-width: 768px) {
        --nav-pad-x: 0px;
      }
    }

    .speech-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      font-size: 12px;
      color: #475669;
      cursor: pointer;
      background-color: #f4f6f9;
      border: 1px solid #e4e7ed;
      border-radius: 20px;
      transition: all 0.15s;

      &:hover {
        color: #fff;
        background-color: #1b2437;
        border-color: #1b2437;
      }
    }

    .nav-label {
      /* 放在 tab 行末：既不占据 tab 行首、让 tab 左缘与正文左缘对齐，
         又天然与前一个 tab 拉开一段间距 */
      margin-left: auto;
      font-size: 13px;
      color: #909399;
      letter-spacing: 0.06em;
    }

    .nav-link {
      padding: 6px 14px;
      font-size: 13px;
      color: #475669;
      cursor: pointer;
      user-select: none;
      background-color: #f4f6f9;
      border-radius: 20px;
      transition: all 0.15s;

      &:hover {
        color: #fff;
        background-color: #1b2437;
      }

      /* 当前所在章节 */
      &.is-active {
        color: #fff;
        background-color: #1b2437;
        box-shadow: 0 2px 6px rgba(27, 36, 55, 0.24);
      }
    }

    .unit-note {
      padding: 12px 14px;
      margin: 14px 0 0;
      font-size: 13px;
      line-height: 1.8;
      color: #303133;
      text-align: justify;
      background-color: #fef4f3;
      border-left: 3px solid #d93025;
      border-radius: 4px;

      b {
        color: #d93025;
      }
    }

    /* 置顶澄清说明：双方已和解，采用中性冷静的绿色调，与下方取证内容区隔 */
    .clarification-card {
      border-left: 4px solid #67c23a;

      .card-title {
        color: #2e7d32;
      }

      .clarification-lead {
        font-weight: 600;
        color: #2e7d32;
      }
    }

    .detail-card {
      margin-bottom: 14px;
      overflow: hidden;
    }

    /* 强制刷新提示：页面禁缓存，但用户浏览器/ServiceWorker 仍可能给旧副本 */
    .refresh-hint {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      padding: 9px 14px;
      margin-bottom: 14px;
      font-size: 13px;
      line-height: 1.6;
      color: #7a5b00;
      background-color: #fdf6e3;
      border: 1px solid #f2e2b5;
      border-radius: 6px;

      kbd {
        display: inline-block;
        padding: 0 5px;
        margin: 0 1px;
        font-family: inherit;
        font-size: 12px;
        line-height: 18px;
        color: #5c4600;
        background-color: #fff;
        border: 1px solid #e0cf9e;
        border-bottom-width: 2px;
        border-radius: 4px;
      }

      /* 组合键整体不折行，避免「Ctrl + Shift」与「+ R」被拆到两行 */
      .kbd-combo {
        display: inline-block;
        white-space: nowrap;
      }
    }

    .refresh-hint-icon {
      flex: none;
      margin-top: 3px;
      font-size: 13px;
      color: #b58b00;
    }

    .key-alert {
      margin-bottom: 14px;

      ::v-deep .el-alert__title {
        line-height: 1.6;
      }
    }

    @media (max-width: 767px) {
      .case-hero {
        padding: 16px 16px 16px 18px;
      }

      .hero-title {
        font-size: 20px;
      }

      .hero-facts {
        gap: 10px 18px;
      }
    }

    ::v-deep .el-descriptions-item__label {
      white-space: nowrap;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .card-title {
      font-size: 15px;
      font-weight: 600;
      color: #303133;
    }

    .card-subtitle {
      font-size: 12px;
      color: #909399;
    }

    .article-body {
      max-width: 980px;
    }

    .article-title {
      margin: 0 0 20px;
      font-size: 20px;
      font-weight: 700;
      line-height: 1.4;
      color: #303133;
    }

    .article-paragraph {
      margin: 0 0 16px;
      font-size: 14px;
      line-height: 1.9;
      color: #303133;
      text-align: justify;
    }

    .tech-strong {
      font-weight: 700;
      color: #d32f2f;
    }

    .article-body ::v-deep code {
      padding: 1px 5px;
      font-family: Menlo, Consolas, monospace;
      font-size: 13px;
      color: #d32f2f;
      background-color: #fdecea;
      border-radius: 4px;
    }

    .tech-quote {
      margin-bottom: 0;
      font-size: 16px;
      font-weight: 700;
      color: #d32f2f;
    }

    .report-intro {
      margin-top: 16px;
    }

    .report-body {
      max-width: 100%;
    }

    .report-meta {
      margin: 0 0 14px;
      padding-bottom: 12px;
      border-bottom: 1px solid #ebeef5;
      font-size: 12px;
      line-height: 1.8;
      color: #8a9099;
    }

    .report-notice {
      margin: 0 0 18px;
      padding: 11px 14px;
      border: 1px solid #f3d19e;
      border-left: 4px solid #e6a23c;
      border-radius: 6px;
      background-color: #fdf6ec;
      font-size: 13px;
      line-height: 1.8;
      color: #8a5a00;
    }

    .report-notice b {
      color: #d32f2f;
    }

    .report-h3 {
      margin: 26px 0 10px;
      padding-left: 9px;
      border-left: 3px solid #d32f2f;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.5;
      color: #303133;
    }

    .report-h4 {
      margin: 20px 0 8px;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.7;
      color: #303133;
    }

    .report-p {
      margin: 0 0 12px;
      font-size: 13px;
      line-height: 1.9;
      color: #303133;
      text-align: left;
    }

    .report-p b {
      color: #d32f2f;
    }

    .report-scroll {
      margin: 0 0 16px;
      overflow-x: auto;
      border: 1px solid #ebeef5;
      border-radius: 8px;
    }

    .report-table {
      width: 100%;
      min-width: 680px;
      border-collapse: collapse;
      font-size: 13px;
      line-height: 1.7;
    }

    .report-table th,
    .report-table td {
      padding: 8px 11px;
      border-bottom: 1px solid #ebeef5;
      text-align: left;
      vertical-align: top;
    }

    .report-table th:first-child,
    .report-table td:first-child {
      min-width: 168px;
    }

    .report-table th {
      background-color: #f7f8fa;
      font-weight: 600;
      white-space: nowrap;
    }

    .report-table tr:last-child td {
      border-bottom: none;
    }

    .report-table .verdict {
      font-weight: 600;
      color: #c45656;
      white-space: nowrap;
    }

    .report-pre {
      margin: 0 0 14px;
      padding: 11px 13px;
      overflow-x: auto;
      background-color: #f6f8fa;
      border: 1px solid #e6e8eb;
      border-radius: 8px;
      font-size: 12px;
      line-height: 1.7;
    }

    .report-pre code {
      padding: 0;
      font-family: Menlo, Consolas, monospace;
      font-size: 12px;
      color: #24292f;
      background: none;
      border-radius: 0;
      white-space: pre;
    }

    .report-pre .pre-del {
      color: #b42318;
    }

    .report-pre .pre-add {
      color: #1a7f37;
    }

    .report-pre .pre-cmt {
      color: #8a9099;
    }

    .report-link {
      display: block;
      margin-top: 4px;
      padding: 14px 16px;
      border: 1px solid #f0d0d0;
      border-left: 3px solid #d32f2f;
      border-radius: 8px;
      background-color: #fef7f7;
      text-decoration: none;
      transition: background-color 0.2s;
    }

    .report-link:hover {
      background-color: #fdeeee;
    }

    .report-link + .report-link {
      margin-top: 10px;
    }

    .mirror-link {
      border-color: #d8e0ec;
      border-left-color: #2d60dd;
      background-color: #f6f9ff;
    }

    .mirror-link:hover {
      background-color: #edf3ff;
    }

    .mirror-link .report-link-head i,
    .mirror-link .report-link-title,
    .mirror-link .report-link-arrow {
      color: #2d60dd;
    }

    .report-link-head {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .report-link-head i {
      color: #d32f2f;
      font-size: 16px;
    }

    .report-link-title {
      flex: 1 1 auto;
      font-size: 15px;
      font-weight: 700;
      color: #d32f2f;
    }

    .report-link-meta {
      display: block;
      margin-top: 2px;
      font-size: 12px;
      line-height: 1.6;
      color: #8a6a6a;
    }

    .report-link-arrow {
      font-size: 13px;
      color: #d32f2f;
      white-space: nowrap;
    }

    @media (max-width: 767px) {
      .report-link-head {
        align-items: flex-start;
      }

      .report-link-head i {
        margin-top: 3px;
      }
    }

    .thanks-card {
      border-left: 3px solid #67c23a;
    }

    .info-list {
      margin: 0 0 16px;
    }

    .info-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 10px 12px;
      margin-bottom: 8px;
      border-radius: 6px;
      font-size: 14px;
      line-height: 1.8;
    }

    .info-name {
      flex: none;
      min-width: 116px;
      font-weight: 700;
    }

    .info-text {
      color: #303133;
      text-align: justify;
    }

    .thanks-card {
      .info-item {
        background-color: #f0f9eb;
      }

      .info-name {
        color: #529b2e;
      }
    }

    .xianyu-card {
      .info-item {
        background-color: #fdf6ec;
      }

      .info-name {
        color: #b88230;
      }
    }

    .thanks-quote {
      margin-bottom: 0;
      font-weight: 700;
      color: #529b2e;
    }

    .xianyu-quote {
      margin-bottom: 12px;
      font-weight: 700;
      color: #b88230;
    }

    .evidence-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
      gap: 20px;
      align-items: start;
    }

    .evidence-item {
      display: flex;
      flex-direction: column;

      /* 宽幅证据（如整窗截图）跨两列，避免窄卡片里被压成一条缝 */
      &.is-wide {
        grid-column: span 2;

        @media (max-width: 767px) {
          grid-column: span 1;
        }
      }

      /* 文本类证据（近方形的代码/diff 截图）：跨两列、高度随宽度，
         否则按 260px 高度等比缩放后字迹会小到无法辨认 */
      &.is-text {
        grid-column: span 2;

        @media (max-width: 767px) {
          grid-column: span 1;
        }

        .evidence-thumb {
          width: 100%;
          height: auto;
          min-height: 220px;
          max-width: 660px;
          margin: 0 auto;
        }

        ::v-deep .el-image,
        ::v-deep .el-image__inner {
          height: auto;
        }
      }
    }

    .evidence-thumb {
      position: relative;
      /* 所有缩略图统一高度，标题与说明在每一行都能对齐，不再出现高低错位 */
      height: 260px;
      overflow: hidden;
      cursor: zoom-in;
      background-color: #f5f7fa;
      border: 1px solid #ebeef5;
      border-radius: 6px;

      ::v-deep .el-image {
        display: block;
        width: 100%;
        height: 100%;
      }

      ::v-deep .el-image__inner {
        display: block;
        width: 100%;
        height: 100%;
      }

      &.is-tall {
        ::v-deep .el-image__inner {
          object-position: top center;
        }
      }
    }

    /* 懒加载占位绝对定位铺满缩略图区域；加载失败占位走文档流，
       用 height:100% 撑满固定高度卡片、用 min-height 兜底高度自适应的卡片 */
    .evidence-image-placeholder {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #c0c4cc;
      font-size: 12px;
      letter-spacing: 1px;
      background-color: #f5f7fa;
    }

    .evidence-image-error {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      height: 100%;
      min-height: 220px;
      padding: 12px;
      box-sizing: border-box;
      text-align: center;
      color: #909399;
      background-color: #f5f7fa;
      cursor: pointer;
      transition: color 0.2s, background-color 0.2s;

      i {
        display: block;
        font-size: 26px;
        line-height: 1;
      }

      &:hover {
        color: #409eff;
        background-color: #eef5fe;
      }
    }

    .evidence-image-error-text {
      font-size: 13px;
      line-height: 1.4;
    }

    .evidence-image-error-action {
      font-size: 12px;
      color: #409eff;
    }

    .evidence-image {
      display: block;
      width: 100%;
      height: 100%;
    }

    .evidence-title {
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 600;
      line-height: 20px;
      color: #303133;
    }

    @media (min-width: 992px) {
      .evidence-title {
        display: flex;
        align-items: flex-end;
        min-height: 40px;
      }
    }

    .evidence-desc {
      margin-top: 8px;
      font-size: 12px;
      line-height: 1.6;
      color: #909399;
    }

    .evidence-link {
      color: #2d60dd;
      text-decoration: underline;
      word-break: break-all;
    }

    .evidence-link:hover {
      color: #1c46b4;
    }

    .legal-card {
      ::v-deep .el-card__body {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
    }

    .legal-lead {
      font-size: 14px;
      line-height: 1.9;
      color: #303133;
      text-align: justify;
    }

    .legal-strong {
      font-weight: 700;
      color: #d32f2f;
    }

    .legal-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .legal-row {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 14px 16px;
      background-color: #fafbfc;
      border: 1px solid #ebeef5;
      border-radius: 5px;

      @media (max-width: 767px) {
        flex-direction: column;
        gap: 8px;
      }
    }

    .legal-type {
      flex: none;
      width: 84px;
      padding: 2px 0;
      font-size: 13px;
      font-weight: 600;
      line-height: 20px;
      color: #d32f2f;
      text-align: center;
      background-color: #fdecea;
      border-radius: 5px;
    }

    .legal-content {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .legal-act {
      font-size: 13px;
      font-weight: 600;
      line-height: 1.7;
      color: #303133;
    }

    .legal-basis {
      font-size: 12px;
      line-height: 1.6;
      color: #909399;
    }

    .legal-result {
      font-size: 13px;
      line-height: 1.8;
      color: #606266;
      text-align: justify;
    }

    .legal-notes {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .legal-note {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 12px 14px;
      background-color: #fef6f6;
      border-left: 3px solid #d32f2f;
      border-radius: 5px;
    }

    .legal-note-index {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      font-size: 12px;
      font-weight: 600;
      color: #fff;
      background-color: #d32f2f;
      border-radius: 5px;
    }

    .legal-note-text {
      font-size: 13px;
      line-height: 1.8;
      color: #303133;
      text-align: justify;
    }

    .legal-footer {
      font-size: 13px;
      font-weight: 600;
      line-height: 1.8;
      color: #d32f2f;
    }

    .timeline-title {
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }

    .timeline-desc {
      margin-top: 4px;
      font-size: 13px;
      line-height: 1.6;
      color: #606266;
    }
  }
</style>
