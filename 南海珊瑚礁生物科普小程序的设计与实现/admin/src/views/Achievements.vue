<template>
  <div class="achievements">
    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="toolbar-left">
        <el-button type="primary" icon="el-icon-plus">添加成就</el-button>
      </div>
    </div>

    <!-- 成就列表 -->
    <el-card>
      <el-table :data="achievementList">
        <el-table-column label="图标" width="100" align="center">
          <template slot-scope="scope">
            <i :class="scope.row.icon" style="font-size: 40px; color: #1890ff"></i>
          </template>
        </el-table-column>
        <el-table-column prop="name" label="成就名称" width="200" />
        <el-table-column prop="description" label="成就描述" />
        <el-table-column label="类型" width="120">
          <template slot-scope="scope">
            <el-tag size="small">{{ getTypeName(scope.row.type) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="target" label="目标" width="100" align="center" />
        <el-table-column prop="points" label="奖励积分" width="120" align="center" />
        <el-table-column label="操作" width="150" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small">编辑</el-button>
            <el-button type="text" size="small" style="color: #f56c6c">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Achievements',
  data() {
    return {
      achievementList: [
        {
          id: 1,
          name: '初探珊瑚礁',
          description: '浏览10种生物',
          type: 'browse',
          target: 10,
          points: 10,
          icon: 'el-icon-trophy'
        },
        {
          id: 2,
          name: '海洋探索者',
          description: '浏览50种生物',
          type: 'browse',
          target: 50,
          points: 20,
          icon: 'el-icon-medal'
        },
        {
          id: 3,
          name: '珊瑚礁专家',
          description: '浏览100种生物',
          type: 'browse',
          target: 100,
          points: 50,
          icon: 'el-icon-star-on'
        },
        {
          id: 4,
          name: '知识达人',
          description: '阅读10篇科普文章',
          type: 'learn',
          target: 10,
          points: 10,
          icon: 'el-icon-reading'
        },
        {
          id: 5,
          name: '环保卫士',
          description: '收藏5种保护物种',
          type: 'collect',
          target: 5,
          points: 20,
          icon: 'el-icon-s-flag'
        }
      ]
    }
  },
  methods: {
    getTypeName(type) {
      const map = {
        'browse': '浏览类',
        'learn': '学习类',
        'collect': '收集类',
        'share': '分享类'
      }
      return map[type] || type
    }
  }
}
</script>
