<template>
  <div class="piracy-evidence-container">
    <vab-page-header
      description="关于付费版本被盗版、被抄袭，以及一次不得不公开的维权"
      :icon="['fas', 'shield-alt']"
      title="盗版取证"
    />

    <el-row :gutter="20">
      <el-col v-for="(item, index) in statList" :key="index" :lg="6" :md="12" :sm="12" :xl="6" :xs="12">
        <el-card class="stat-card" shadow="never">
          <div class="stat-inner">
            <div class="stat-icon" :style="{ backgroundColor: item.color }">
              <vab-icon :icon="['fas', item.icon]" />
            </div>
            <div class="stat-text">
              <div class="stat-value">{{ item.value }}</div>
              <div class="stat-label">{{ item.label }}</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">事发经过（原文）</span>
        <el-tag size="small" type="info">未删改</el-tag>
      </div>
      <div class="article-body">
        <h2 class="article-title">关于付费版本的盗版、抄袭，与一次不得不说的维权</h2>
        <p v-for="(item, index) in articleParagraphs" :key="index" class="article-paragraph" v-html="item"></p>
      </div>
    </el-card>

    <el-card class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">侵权主体</span>
        <el-tag size="small" type="danger">已完成取证</el-tag>
      </div>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="涉事企业">湖南三某信息技术有限公司</el-descriptions-item>
        <el-descriptions-item label="企业地址">长沙高新开发区麓龙路</el-descriptions-item>
        <el-descriptions-item label="侵权产品">wit-ui（我方产品经 AI 改造后更名）</el-descriptions-item>
        <el-descriptions-item label="演示地址">wit-ui.com（举报时截图留证，现已删除）</el-descriptions-item>
        <el-descriptions-item label="中标金额">140.0000000 万元</el-descriptions-item>
        <el-descriptions-item label="公告日期">2025-12-23（中国政府采购网）</el-descriptions-item>
        <el-descriptions-item label="涉事项目">中山大学附属第一医院智慧药学服务平台—抗肿瘤药物专项智能管理系统项目</el-descriptions-item>
        <el-descriptions-item label="项目编号">M4400000707532728</el-descriptions-item>
        <el-descriptions-item label="软件著作权">已使用我方代码申请并获通过</el-descriptions-item>
        <el-descriptions-item label="沟通结果">知情但拒不承认；仅爱尔眼科作出回复</el-descriptions-item>
        <el-descriptions-item label="证据留存">已保留大量未公开证据，防止对方反诉诬陷</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <el-card class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">已发现的采购单位</span>
        <span class="card-subtitle">共 {{ unitList.length }} 家，来源见备注</span>
      </div>
      <el-table :data="unitList" stripe>
        <el-table-column label="序号" type="index" width="70" />
        <el-table-column label="单位名称" prop="name" show-overflow-tooltip />
        <el-table-column label="线索来源" prop="source" show-overflow-tooltip width="320" />
      </el-table>
    </el-card>

    <el-card class="detail-card" shadow="never">
      <div slot="header" class="card-header">
        <span class="card-title">证据截图</span>
        <span class="card-subtitle">共 {{ evidenceList.length }} 张，点击可查看原图</span>
      </div>
      <el-row :gutter="20">
        <el-col v-for="item in evidenceList" :key="item.id" :lg="8" :md="12" :sm="24" :xl="8" :xs="24">
          <div class="evidence-item">
            <el-image :preview-src-list="[item.src]" :src="item.src" class="evidence-image" fit="contain" />
            <div class="evidence-title">{{ item.title }}</div>
            <div class="evidence-desc">{{ item.desc }}</div>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <el-card class="detail-card" shadow="never">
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
    data() {
      return {
        statList: [
          { label: '中标金额', value: '140 万元', icon: 'money-bill-wave', color: '#d93025' },
          { label: '已发现采购单位', value: '12 家', icon: 'hospital', color: '#1a73e8' },
          { label: '取证截图', value: '7 张', icon: 'images', color: '#188038' },
          { label: '正版授权售价', value: '¥1399', icon: 'tag', color: '#f9ab00' },
        ],
        articleParagraphs: [
          '这么多年来，为了让付费产品能卖出去，面对盗版软件，我们不得不睁一只眼闭一只眼，甚至给很多盗版商家付费让他们下架。从付费软件诞生的那一天起，我们累计发现至少上百次盗版、破解软件在第三方平台销售的问题，多发生在闲鱼、小红书、掘金、CSDN、Dcloud。其中 CSDN 、Dcloud 处理得比较快，提交证据就可以下架盗版；闲鱼和小红书就没有那么友好了，经常提示"证据不足"。',
          '在我们的不懈努力之下，在第三方平台终于下架了大量的盗版软件，但同时也得到了这些盗版商家的报复——他们眼看自己的盗版卖不出去，就开始免费分享出去，夹带自己的私货，加上自己的"授权服务"重新收费，对我们造成了更大的损失。于是为了产品继续卖得出去，我们只能忍气吞声，被迫加入一些防盗版措施。但这些代码会影响阅读，违背我们的初心，但为了活下去，我们只能如此。',
          '在我们维权的同时，我们发现不止我们一家的软件深受盗版的影响：帆软、JNPF、layuiadmin 等等各种付费软件，都在闲鱼上以 3-5 元的价格对外销售，要知道他们可是售价几千几万付出了巨大人力维护的项目。我发现这些比我们更知名的产品，面对盗版依旧无能为力。',
          `直到 2026 年，我们收到一封来自湖南的匿名举报信：${highlight(
            '我们 1399 元的产品，被人用 AI 修改后改名叫 wit-ui，被一家名为三某信息技术有限公司的企业卖给医院，卖了 140 多万。'
          )}`,
          '我们尝试与他们交涉。我以为公司不知情，没想到他们知情且拒不承认，并删除演示地址和相关服务。还好举报者给我们附上了地址，我们截图了一部分。一开始我们是不信的，打开一看，发现竟然是真的。',
          `我们继续深入了解后发现，${highlight(
            '这个盗版项目的发布者，竟然是我们长久以来免费帮助的一名网友。很多年前，他以一个求学者的姿态，天天向我们的开发人员免费提问问题，我们对他毫无保留，结果在他学成之后，背后插刀。'
          )}更可笑的是，这个产品不止卖给了一家医院。我们已发现的医院和公司有：中山大学附属第一医院、爱尔眼科、中南大学湘雅医院、恒昌医药集团、益丰大药房、桃源县人民医院、暨南大学附属顺德医院（顺德第二人民医院）、广东医科大学附属医院、长沙市第四医院（长沙市中西医结合医院）、祈福医院、广东省第一荣军优抚医院、湛江中心人民医院（广东医科大学附属湛江中心医院），等等。`,
          '在我们尝试沟通后，只获得了爱尔眼科的回复，他们起码关注了这件事情，其余的我只能呵呵了。三某公司用我们的代码申请了软件著作权，并且获得了通过，卖给了这么多家医院，其实挺佩服的，正版软件好几年的总收入都没盗版一个项目赚的多，为了防止他们反咬一口说我们诬陷他们，我们特意保留了很多未公开的证据。',
          '直到今天才敢公开这些事情，是因为 AI 的发展一日千里，盗版和复刻别人的产品就显得更为简单和容易。我们今天已经不怕受到盗版的影响了，也不会再对盗版忍气吞声了，因为我们已经活不下去了。',
          '哈哈哈，但走之前，有些话不吐不快，江湖路远，各位珍重。',
        ],
        unitList: [
          { name: '中山大学附属第一医院', source: '中国政府采购网中标公告（140 万元）' },
          { name: '爱尔眼科', source: '沟通回复（唯一作出回复的机构）' },
          { name: '中南大学湘雅医院', source: 'wit-ui 官网客户墙' },
          { name: '恒昌医药集团', source: 'wit-ui 官网客户墙' },
          { name: '益丰大药房', source: 'wit-ui 官网客户墙' },
          { name: '桃源县人民医院', source: 'wit-ui 官网客户墙' },
          { name: '暨南大学附属顺德医院（顺德第二人民医院）', source: 'wit-ui 官网客户墙' },
          { name: '广东医科大学附属医院', source: 'wit-ui 官网客户墙' },
          { name: '长沙市第四医院（长沙市中西医结合医院）', source: 'wit-ui 官网客户墙' },
          { name: '祈福医院', source: 'wit-ui 官网客户墙' },
          { name: '广东省第一荣军优抚医院', source: 'wit-ui 官网客户墙' },
          { name: '湛江中心人民医院（广东医科大学附属湛江中心医院）', source: 'wit-ui 官网客户墙' },
        ],
        evidenceList: [
          {
            id: 1,
            title: '图 1 · 中标公告',
            desc: '中国政府采购网公示，供应商为湖南三某信息技术有限公司，中标金额 140.0000000 万元',
            src: require('@/assets/evidence/1.jpg'),
          },
          {
            id: 2,
            title: '图 2 · 官网客户墙',
            desc: 'wit-ui.com/introduction.html 展示的"客户"logo 墙，与本页采购单位名单一致',
            src: require('@/assets/evidence/2.jpg'),
          },
          {
            id: 3,
            title: '图 3 · 盗版系统后台',
            desc: '登录身份显示为"三某管理员"，功能模块与我方产品一一对应',
            src: require('@/assets/evidence/3.jpg'),
          },
          {
            id: 4,
            title: '图 4 · 盗版系统后台',
            desc: '同一套系统的另一页面，页面结构与我方产品一致',
            src: require('@/assets/evidence/4.jpg'),
          },
          {
            id: 5,
            title: '图 5 · 当事人聊天记录',
            desc: '"他们的代码我从头到尾改了一遍""90% 都是自己改过的"',
            src: require('@/assets/evidence/5.jpg'),
          },
          {
            id: 6,
            title: '图 6 · 破解讨论记录',
            desc: '"注释掉这个插件就可以打包了""它的防盗确实简单了点"',
            src: require('@/assets/evidence/6.jpg'),
          },
          {
            id: 7,
            title: '图 7 · 公开发布的长文',
            desc: '当事人公开发布的事件经过，附正版与盗版系统的对比截图',
            src: require('@/assets/evidence/7.jpg'),
          },
        ],
        timelineList: [
          {
            timestamp: '2018 年前后',
            title: '产品对外授权',
            desc: '前端框架对外售价 799–1399 元，涉事方从未购买过任何授权。',
          },
          {
            timestamp: '2025-12-23',
            title: '中山一院项目中标',
            desc: '中国政府采购网公示：湖南三某信息技术有限公司以 140 万元中标中山大学附属第一医院智慧药学服务平台项目。',
          },
          {
            timestamp: '2026-10-05',
            title: '完成系统比对取证',
            desc: '对盗版系统与正版系统逐模块比对并截图留证，盗版系统登录身份显示为"三某管理员"。',
          },
          {
            timestamp: '2026',
            title: '涉事方公开承认改动代码',
            desc: '当事人公开发文称"他们的代码我从头到尾改了一遍""90% 都是自己改过的"，并承认以 999 元继续转售。',
          },
          {
            timestamp: '至今',
            title: '交涉无果',
            desc: '涉事企业知情但拒不承认，删除演示地址与相关服务；仅爱尔眼科作出回复。',
          },
        ],
      }
    },
  }
</script>

<style lang="scss" scoped>
  .piracy-evidence-container {
    .stat-card {
      margin-bottom: 20px;

      .stat-inner {
        display: flex;
        align-items: center;
      }

      .stat-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        margin-right: 16px;
        font-size: 20px;
        color: #fff;
        border-radius: 10px;
      }

      .stat-value {
        font-size: 22px;
        font-weight: 700;
        line-height: 1.2;
        color: #303133;
      }

      .stat-label {
        margin-top: 4px;
        font-size: 13px;
        color: #909399;
      }
    }

    .detail-card {
      margin-bottom: 20px;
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

    .evidence-item {
      margin-bottom: 20px;
    }

    .evidence-image {
      display: block;
      width: 100%;
      height: 220px;
      cursor: zoom-in;
      background-color: #f5f7fa;
      border-radius: 6px;
    }

    .evidence-title {
      margin-top: 10px;
      font-size: 14px;
      font-weight: 600;
      color: #303133;
    }

    .evidence-desc {
      margin-top: 4px;
      font-size: 12px;
      line-height: 1.6;
      color: #909399;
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
