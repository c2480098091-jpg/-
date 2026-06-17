<template>
  <div class="users-list">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :inline="true">
        <el-form-item label="用户昵称">
          <el-input v-model="searchForm.keyword" placeholder="请输入昵称" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据表格 -->
    <el-card>
      <el-table :data="userList" v-loading="loading">
        <el-table-column label="头像" width="100">
          <template slot-scope="scope">
            <el-avatar :size="50" :src="scope.row.avatar" />
          </template>
        </el-table-column>
        <el-table-column prop="nickname" label="昵称" width="150" />
        <el-table-column prop="points" label="积分" width="100" align="center" />
        <el-table-column prop="collected_species" label="收集物种" width="120" align="center" />
        <el-table-column prop="created_at" label="注册时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template slot-scope="scope">
            <el-button type="text" size="small">查看详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'UsersList',
  data() {
    return {
      loading: false,
      searchForm: {
        keyword: ''
      },
      userList: [
        {
          id: 1,
          nickname: '海洋爱好者',
          avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
          points: 150,
          collected_species: 15,
          created_at: '2024-03-01 10:00:00'
        },
        {
          id: 2,
          nickname: '潜水员小王',
          avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
          points: 320,
          collected_species: 35,
          created_at: '2024-02-28 14:30:00'
        }
      ]
    }
  }
}
</script>
