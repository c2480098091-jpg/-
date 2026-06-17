<template>
  <div class="articles-list">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :inline="true" :model="searchForm">
        <el-form-item label="文章标题">
          <el-input v-model="searchForm.keyword" placeholder="请输入标题" clearable />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="searchForm.category" placeholder="请选择分类" clearable>
            <el-option label="生态系统" value="ecosystem" />
            <el-option label="珊瑚白化" value="bleaching" />
            <el-option label="保护措施" value="protection" />
            <el-option label="科研动态" value="research" />
            <el-option label="法规政策" value="policy" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary">搜索</el-button>
          <el-button>重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="toolbar-left">
        <el-button type="primary" icon="el-icon-plus">添加文章</el-button>
      </div>
    </div>

    <!-- 数据表格 -->
    <el-card>
      <el-table :data="articleList" v-loading="loading">
        <el-table-column prop="title" label="文章标题" />
        <el-table-column label="分类" width="120">
          <template slot-scope="scope">
            <el-tag size="small">{{ getCategoryName(scope.row.category) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="view_count" label="浏览量" width="100" align="center" />
        <el-table-column prop="like_count" label="点赞数" width="100" align="center" />
        <el-table-column prop="created_at" label="创建时间" width="180" />
        <el-table-column label="状态" width="80" align="center">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status ? 'success' : 'info'" size="small">
              {{ scope.row.status ? '已发布' : '草稿' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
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
  name: 'ArticlesList',
  data() {
    return {
      loading: false,
      searchForm: {
        keyword: '',
        category: ''
      },
      articleList: [
        {
          id: 1,
          title: '珊瑚礁生态系统概述',
          category: 'ecosystem',
          view_count: 1234,
          like_count: 56,
          created_at: '2024-03-11 10:00:00',
          status: 1
        },
        {
          id: 2,
          title: '珊瑚白化现象解析',
          category: 'bleaching',
          view_count: 856,
          like_count: 42,
          created_at: '2024-03-10 15:30:00',
          status: 1
        },
        {
          id: 3,
          title: '如何保护珊瑚礁',
          category: 'protection',
          view_count: 678,
          like_count: 38,
          created_at: '2024-03-09 09:15:00',
          status: 1
        }
      ]
    }
  },
  methods: {
    getCategoryName(category) {
      const map = {
        'ecosystem': '生态系统',
        'bleaching': '珊瑚白化',
        'protection': '保护措施',
        'research': '科研动态',
        'policy': '法规政策'
      }
      return map[category] || category
    }
  }
}
</script>

<style lang="scss" scoped>
.articles-list {
  ::v-deep .el-card {
    min-height: 400px;
  }
}
</style>
