<template>
  <div class="categories">
    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="toolbar-left">
        <el-button type="primary" icon="el-icon-plus">添加分类</el-button>
      </div>
    </div>

    <!-- 分类树 -->
    <el-card>
      <el-table :data="categoryList" row-key="id" :tree-props="{children: 'children'}">
        <el-table-column prop="name" label="分类名称" width="200" />
        <el-table-column prop="name_en" label="英文名称" width="200" />
        <el-table-column prop="level" label="级别" width="100" align="center">
          <template slot-scope="scope">
            {{ '第' + scope.row.level + '级' }}
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" />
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
  name: 'Categories',
  data() {
    return {
      categoryList: [
        {
          id: 1,
          name: '刺胞动物门',
          name_en: 'Cnidaria',
          level: 1,
          description: '包括珊瑚、海葵等',
          children: [
            {
              id: 2,
              name: '珊瑚纲',
              name_en: 'Anthozoa',
              level: 2,
              description: '珊瑚类生物',
              children: [
                {
                  id: 3,
                  name: '石珊瑚目',
                  name_en: 'Scleractinia',
                  level: 3,
                  description: '造礁珊瑚'
                },
                {
                  id: 4,
                  name: '软珊瑚目',
                  name_en: 'Alcyonacea',
                  level: 3,
                  description: '软珊瑚'
                }
              ]
            }
          ]
        },
        {
          id: 6,
          name: '脊索动物门',
          name_en: 'Chordata',
          level: 1,
          description: '包括鱼类等',
          children: [
            {
              id: 7,
              name: '辐鳍鱼纲',
              name_en: 'Actinopterygii',
              level: 2,
              description: '硬骨鱼类'
            }
          ]
        }
      ]
    }
  }
}
</script>
