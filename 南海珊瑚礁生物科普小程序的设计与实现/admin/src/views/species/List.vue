<template>
  <div class="species-list">
    <!-- 搜索栏 -->
    <div class="search-bar">
      <el-form :inline="true" :model="searchForm" @submit.native.prevent="handleSearch">
        <el-form-item label="物种名称">
          <el-input
            v-model="searchForm.keyword"
            placeholder="请输入物种名称"
            clearable
            @keyup.enter.native="handleSearch"
          />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="searchForm.category_id" placeholder="请选择分类" clearable>
            <el-option
              v-for="category in categories"
              :key="category.id"
              :label="category.name"
              :value="category.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="保护级别">
          <el-select v-model="searchForm.protection_level" placeholder="请选择保护级别" clearable>
            <el-option label="无" value="none" />
            <el-option label="三级" value="level3" />
            <el-option label="二级" value="level2" />
            <el-option label="一级" value="level1" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
    
    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="toolbar-left">
        <el-button type="primary" icon="el-icon-plus" @click="handleAdd">添加生物</el-button>
        <el-button
          type="danger"
          icon="el-icon-delete"
          :disabled="!selectedIds.length"
          @click="handleBatchDelete"
        >
          批量删除
        </el-button>
      </div>
      <div class="toolbar-right">
        <el-button icon="el-icon-refresh" @click="loadData">刷新</el-button>
      </div>
    </div>
    
    <!-- 数据表格 -->
    <el-card>
      <el-table
        v-loading="loading"
        :data="tableData"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55" />
        <el-table-column label="图片" width="100">
          <template slot-scope="scope">
            <el-image
              v-if="scope.row.images && scope.row.images.length"
              :src="scope.row.images[0]"
              :preview-src-list="scope.row.images"
              fit="cover"
              style="width: 80px; height: 60px; border-radius: 4px"
            />
          </template>
        </el-table-column>
        <el-table-column prop="name_cn" label="中文名称" width="150" />
        <el-table-column prop="name_en" label="英文名称" width="150" />
        <el-table-column prop="name_latin" label="学名" width="180" />
        <el-table-column prop="category_name" label="分类" width="120" />
        <el-table-column label="保护级别" width="100" align="center">
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.protection_level === 'none'"
              type="info"
              size="small"
            >
              无
            </el-tag>
            <el-tag
              v-else-if="scope.row.protection_level === 'level1'"
              type="danger"
              size="small"
            >
              一级
            </el-tag>
            <el-tag
              v-else-if="scope.row.protection_level === 'level2'"
              type="warning"
              size="small"
            >
              二级
            </el-tag>
            <el-tag
              v-else-if="scope.row.protection_level === 'level3'"
              size="small"
            >
              三级
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="view_count" label="浏览量" width="100" align="center" />
        <el-table-column prop="created_at" label="创建时间" width="160" />
        <el-table-column label="状态" width="80" align="center">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status ? 'success' : 'info'" size="small">
              {{ scope.row.status ? '显示' : '隐藏' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" width="180">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="handleEdit(scope.row)">
              编辑
            </el-button>
            <el-button type="text" size="small" @click="handlePreview(scope.row)">
              预览
            </el-button>
            <el-button type="text" size="small" style="color: #f56c6c" @click="handleDelete(scope.row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          :current-page="pagination.page"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="pagination.limit"
          :total="pagination.total"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
  </div>
</template>

<script>
import request from '@/utils/request'

export default {
  name: 'SpeciesList',
  data() {
    return {
      loading: false,
      searchForm: {
        keyword: '',
        category_id: null,
        protection_level: ''
      },
      categories: [],
      tableData: [],
      selectedIds: [],
      pagination: {
        page: 1,
        limit: 20,
        total: 0
      }
    }
  },
  mounted() {
    this.loadCategories()
    this.loadData()
  },
  methods: {
    async loadCategories() {
      try {
        const res = await this.$http.get('/species/categories')
        if (res.code === 200) {
          this.categories = this.flattenCategories(res.data)
        }
      } catch (error) {
        console.error('加载分类失败:', error)
      }
    },
    flattenCategories(categories) {
      const result = []
      const flatten = (list) => {
        list.forEach(item => {
          result.push(item)
          if (item.children && item.children.length) {
            flatten(item.children)
          }
        })
      }
      flatten(categories)
      return result
    },
    async loadData() {
      this.loading = true
      try {
        const res = await request({
          url: '/species',
          method: 'get',
          params: {
            page: this.pagination.page,
            limit: this.pagination.limit,
            ...this.searchForm
          }
        })
        
        if (res.code === 200) {
          this.tableData = res.data.list
          this.pagination.total = res.data.total
        }
      } catch (error) {
        this.$message.error('加载数据失败')
      } finally {
        this.loading = false
      }
    },
    handleSearch() {
      this.pagination.page = 1
      this.loadData()
    },
    handleReset() {
      this.searchForm = {
        keyword: '',
        category_id: null,
        protection_level: ''
      }
      this.handleSearch()
    },
    handleAdd() {
      this.$router.push('/species/create')
    },
    handleEdit(row) {
      this.$router.push(`/species/edit/${row.id}`)
    },
    handlePreview(row) {
      this.$message.info('预览功能开发中...')
    },
    handleDelete(row) {
      this.$confirm('确认删除该物种吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('删除成功')
        this.loadData()
      }).catch(() => {})
    },
    handleBatchDelete() {
      this.$confirm(`确认删除选中的${this.selectedIds.length}条数据吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('批量删除成功')
        this.loadData()
      }).catch(() => {})
    },
    handleSelectionChange(selection) {
      this.selectedIds = selection.map(item => item.id)
    },
    handleSizeChange(size) {
      this.pagination.limit = size
      this.loadData()
    },
    handleCurrentChange(page) {
      this.pagination.page = page
      this.loadData()
    }
  }
}
</script>

<style lang="scss" scoped>
.species-list {
  ::v-deep .el-card {
    min-height: 600px;
  }
}
</style>
